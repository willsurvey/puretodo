import { chromium } from 'playwright';
import { readFileSync } from 'fs';

const BASE = 'http://localhost:3456';

const results = [];

async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

  // Ensure fresh start
  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  await page.goto(BASE);

  async function check(name, fn) {
    try {
      await fn(page);
      results.push({ name, status: 'PASS' });
    } catch (err) {
      results.push({ name, status: 'FAIL', error: err.message?.slice(0, 200) });
    }
  }

  await check('page loads with header, input focused, empty state', async (p) => {
    await expect(p.locator('h1')).toHaveText('PureTodo');
    await expect(p.locator('[data-todo-input]')).toBeFocused();
    await expect(p.getByText('No todos yet')).toBeVisible();
  });

  await check('adds todo with Enter', async (p) => {
    await p.locator('[data-todo-input]').fill('Buy groceries');
    await p.locator('[data-todo-input]').press('Enter');
    await expect(p.getByText('Buy groceries')).toBeVisible();
    await expect(p.getByText('1 item left')).toBeVisible();
  });

  await check('clears input after add', async (p) => {
    await p.locator('[data-todo-input]').fill('Buy groceries');
    await p.locator('[data-todo-input]').press('Enter');
    await expect(p.locator('[data-todo-input]')).toHaveValue('');
  });

  await check('rejects empty input', async (p) => {
    await p.locator('[data-todo-input]').fill('   ');
    await p.locator('[data-todo-input]').press('Enter');
    await expect(p.getByRole('alert')).toBeVisible();
  });

  await check('rejects input over 200 chars', async (p) => {
    await p.locator('[data-todo-input]').fill('a'.repeat(201));
    await p.locator('[data-todo-input]').press('Enter');
    await expect(p.getByRole('alert')).toContainText('200');
  });

  await check('adds todo via + button', async (p) => {
    await p.locator('[data-todo-input]').fill('Click to add');
    await p.getByRole('button', { name: 'Add task' }).click();
    await expect(p.getByText('Click to add')).toBeVisible();
  });

  await check('Escape clears input', async (p) => {
    await p.locator('[data-todo-input]').fill('will be cleared');
    await p.locator('[data-todo-input]').press('Escape');
    await expect(p.locator('[data-todo-input]')).toHaveValue('');
  });

  await check('toggles completion', async (p) => {
    await p.locator('[data-todo-input]').fill('Toggle me');
    await p.locator('[data-todo-input]').press('Enter');
    await p.getByRole('checkbox', { name: 'Toggle me' }).click();
    await expect(p.getByText('0 items left')).toBeVisible();
  });

  await check('double-click activates inline edit', async (p) => {
    await p.locator('[data-todo-input]').fill('Edit me');
    await p.locator('[data-todo-input]').press('Enter');
    await p.getByText('Edit me').dblclick();
    await expect(p.locator('[aria-label="Edit task text"]')).toBeFocused();
  });

  await check('Enter saves edit, Escape cancels', async (p) => {
    await p.locator('[data-todo-input]').fill('Original');
    await p.locator('[data-todo-input]').press('Enter');
    await p.getByText('Original').dblclick();
    const edit = p.locator('[aria-label="Edit task text"]');
    await edit.fill('Updated');
    await edit.press('Enter');
    await expect(p.getByText('Updated text')).toBeVisible();

    await p.getByText('Updated text').dblclick();
    const edit2 = p.locator('[aria-label="Edit task text"]');
    await edit2.fill('Should revert');
    await edit2.press('Escape');
    await expect(p.getByText('Updated text')).toBeVisible();
  });

  await check('delete with undo', async (p) => {
    await p.locator('[data-todo-input]').fill('Delete me');
    await p.locator('[data-todo-input]').press('Enter');
    await p.getByRole('button', { name: 'Delete "Delete me"' }).click();
    await expect(p.getByText('Task deleted')).toBeVisible();
    await p.getByRole('button', { name: 'Undo' }).click();
    await expect(p.getByText('Delete me')).toBeVisible();
  });

  await check('filters All/Active/Completed', async (p) => {
    await p.locator('[data-todo-input]').fill('Active task');
    await p.locator('[data-todo-input]').press('Enter');
    await p.locator('[data-todo-input]').fill('Done task');
    await p.locator('[data-todo-input]').press('Enter');
    await p.getByRole('checkbox').nth(1).click();

    await p.getByRole('tab', { name: 'Active' }).click();
    await expect(p.getByText('Active task')).toBeVisible();
    await expect(p.getByText('Done task')).notToBeVisible();

    await p.getByRole('tab', { name: 'Completed' }).click();
    await expect(p.getByText('Done task')).toBeVisible();
    await expect(p.getByText('Active task')).notToBeVisible();

    await p.getByRole('tab', { name: 'All' }).click();
    await expect(p.getByText('Active task')).toBeVisible();
    await expect(p.getByText('Done task')).toBeVisible();
  });

  await check('empty state messages per filter', async (p) => {
    await expect(p.getByText('No todos yet')).toBeVisible();
    await p.getByRole('tab', { name: 'Active' }).click();
    await expect(p.getByText('All caught up!')).toBeVisible();
    await p.getByRole('tab', { name: 'Completed' }).click();
    await expect(p.getByText('No completed tasks')).toBeVisible();
  });

  await check('persists in localStorage after reload', async (p) => {
    await p.locator('[data-todo-input]').fill('Persistent task');
    await p.locator('[data-todo-input]').press('Enter');
    await p.reload();
    await expect(p.getByText('Persistent task')).toBeVisible();
  });

  await check('Ctrl+N focuses input', async (p) => {
    await p.locator('[data-todo-input]').press('Escape');
    await p.keyboard.press('Control+n');
    await expect(p.locator('[data-todo-input]')).toBeFocused();
  });

  await check('ARIA attributes on todo item', async (p) => {
    await p.locator('[data-todo-input]').fill('Accessible task');
    await p.locator('[data-todo-input]').press('Enter');
    const cb = p.getByRole('checkbox', { name: 'Accessible task' });
    await expect(cb).toHaveAttribute('aria-checked', 'false');
    await cb.click();
    await expect(cb).toHaveAttribute('aria-checked', 'true');
    await expect(p.getByRole('button', { name: 'Delete "Accessible task"' })).toBeVisible();
  });

  await check('footer visibility rules', async (p) => {
    await expect(p.getByText('1 item left')).notToBeVisible();
    await expect(p.getByRole('button', { name: /clear/i })).notToBeVisible();
    await p.locator('[data-todo-input]').fill('Item 1');
    await p.locator('[data-todo-input]').press('Enter');
    await expect(p.getByText('1 item left')).toBeVisible();
    await p.getByRole('checkbox').click();
    await expect(p.getByRole('button', { name: /clear/i })).toBeVisible();
  });

  await check('XSS input sanitized', async (p) => {
    await p.locator('[data-todo-input]').fill('<script>alert("xss")</script>');
    await p.locator('[data-todo-input]').press('Enter');
    const html = await p.innerHTML('body');
    expect(html).not.toContain('<script>');
  });

  await check('404 page', async (p) => {
    await p.goto(BASE + '/nonexistent-page');
    await expect(p.getByText('Page not found')).toBeVisible();
    await expect(p.getByRole('link', { name: 'Back to PureTodo' })).toBeVisible();
  });

  await browser.close();

  // Print results
  console.log('\n=== PLAYWRIGHT TEST RESULTS ===\n');
  let pass = 0, fail = 0;
  for (const r of results) {
    const icon = r.status === 'PASS' ? '✅' : '❌';
    console.log(`${icon} [${r.status}] ${r.name}`);
    if (r.error) console.log(`   Error: ${r.error}`);
    if (r.status === 'PASS') pass++; else fail++;
  }
  console.log(`\nTotal: ${results.length} | Passed: ${pass} | Failed: ${fail}`);
  process.exit(fail > 0 ? 1 : 0);
}

// Polyfill expect for Node
function expect(actual) {
  return {
    async toHaveText(expected) {
      const text = await actual.textContent();
      if (!text?.includes(expected)) throw new Error(`Expected text "${expected}", got "${text}"`);
    },
    async toBeVisible() {
      const visible = await actual.isVisible().catch(() => false);
      if (!visible) throw new Error('Element not visible');
    },
    async toBeFocused() {
      const focused = await actual.evaluate(el => document.activeElement === el);
      if (!focused) throw new Error('Element not focused');
    },
    async toHaveValue(expected) {
      const val = await actual.inputValue();
      if (val !== expected) throw new Error(`Expected value "${expected}", got "${val}"`);
    },
    async toContainText(expected) {
      const text = await actual.textContent();
      if (!text?.includes(expected)) throw new Error(`Expected to contain "${expected}", got "${text}"`);
    },
    async toHaveAttribute(name, expected) {
      const val = await actual.getAttribute(name);
      if (val !== expected) throw new Error(`Expected attr ${name}="${expected}", got "${val}"`);
    },
    async click() { await actual.click(); },
    async fill(text) { await actual.fill(text); },
    async press(key) { await actual.press(key); },
    async dblclick() { await actual.dblclick(); },
    async reload() { await actual.reload(); },
    async notToBeVisible() {
      const visible = await actual.isVisible().catch(() => false);
      if (visible) throw new Error('Element should not be visible');
    },
    async notToBeFocused() {
      const focused = await actual.evaluate(el => document.activeElement === el);
      if (focused) throw new Error('Element should not be focused');
    },
  };
}

run().catch((e) => { console.error('Fatal:', e); process.exit(1); });
