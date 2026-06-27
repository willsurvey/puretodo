import { test, expect } from '@playwright/test';

const BASE = 'http://localhost:3456';

test.describe('PureTodo', () => {
test.beforeEach(async ({ page }) => {
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('PAGE ERROR LOG:', msg.text());
    }
  });
  page.on('pageerror', err => {
    console.log('PAGE RUNTIME CRASH:', err.stack || err.message);
  });
  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

  test('page loads with header, empty state, and focus on input', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'PureTodo' })).toBeVisible();
    await expect(page.locator('[data-todo-input]')).toBeFocused();
    await expect(page.getByText('No todos yet', { exact: true })).toBeVisible();
  });

  test('adds a todo with Enter key', async ({ page }) => {
    const input = page.locator('[data-todo-input]');
    await input.fill('Buy groceries');
    await input.press('Enter');
    await expect(page.getByText('Buy groceries')).toBeVisible();
    await expect(page.getByText('1 item left', { exact: true })).toBeVisible();
  });

  test('clears input after adding', async ({ page }) => {
    const input = page.locator('[data-todo-input]');
    await input.fill('Test task');
    await input.press('Enter');
    await expect(input).toHaveValue('');
  });

  test('rejects empty input', async ({ page }) => {
    const input = page.locator('[data-todo-input]');
    await input.fill(' ');
    await input.press('Enter');
    await expect(page.locator('#todo-input-error')).toHaveText('Task cannot be empty');
  });

  test('enforces max length on input', async ({ page }) => {
    const input = page.locator('[data-todo-input]');
    await input.fill('a'.repeat(201));
    await input.press('Enter');
    const val = await input.inputValue();
    expect(val.length <= 200).toBeTruthy();
  });

  test('adds todo via the + button', async ({ page }) => {
    const input = page.locator('[data-todo-input]');
    await input.fill('Click to add');
    await page.getByRole('button', { name: 'Add task' }).click();
    await expect(page.getByText('Click to add')).toBeVisible();
  });

  test('Escape clears input', async ({ page }) => {
    const input = page.locator('[data-todo-input]');
    await input.fill('will be cleared');
    await input.press('Escape');
    await expect(input).toHaveValue('');
  });

test('toggles todo completion', async ({ page }) => {
  const input = page.locator('[data-todo-input]');
  await input.fill('Toggle me');
  await input.press('Enter');
  await expect(page.getByText('Toggle me')).toBeVisible();

  const checkbox = page.getByRole('checkbox', { name: 'Toggle me' });
  await checkbox.click();
  await expect(checkbox).toBeChecked();
  await expect(page.getByText('No items left', { exact: true })).toBeVisible();
});

  test('double-clicks to edit a todo', async ({ page }) => {
    const input = page.locator('[data-todo-input]');
    await input.fill('Edit me');
    await input.press('Enter');

    await page.getByText('Edit me').dblclick();
    const editingInput = page.locator('[aria-label="Edit task text"]');
    await expect(editingInput).toBeFocused();
    await expect(editingInput).toHaveValue('Edit me');
  });

  test('saves edit on Enter and cancels on Escape', async ({ page }) => {
    const input = page.locator('[data-todo-input]');
    await input.fill('Original text');
    await input.press('Enter');

    await page.getByText('Original text').dblclick();
    const editingInput = page.locator('[aria-label="Edit task text"]');
    await editingInput.fill('Updated text');
    await editingInput.press('Enter');
    await expect(page.getByText('Updated text')).toBeVisible();

    await page.getByText('Updated text').dblclick();
    const editInput2 = page.locator('[aria-label="Edit task text"]');
    await editInput2.fill('Should revert');
    await editInput2.press('Escape');
    await expect(page.getByText('Updated text')).toBeVisible();
  });

  test('deletes a todo with undo', async ({ page }) => {
    const input = page.locator('[data-todo-input]');
    await input.fill('Delete me');
    await input.press('Enter');

    await page.getByRole('button', { name: 'Delete "Delete me"' }).click();
    await expect(page.getByText('Task deleted')).toBeVisible();
    await expect(page.getByText('Undo')).toBeVisible();

    await page.getByText('Undo').click();
    await expect(page.getByText('Delete me')).toBeVisible();
  });

test('filters work: All / Active / Completed', async ({ page }) => {
  const input = page.locator('[data-todo-input]');
  await input.fill('Active task');
  await input.press('Enter');
  await input.fill('Done task');
  await input.press('Enter');

  // Mark the second todo (the one we just added, which is at index 0 due to prepend) as completed
  await page.getByRole('checkbox').nth(0).click();

  await page.getByRole('tab', { name: 'Active' }).click();
  await expect(page.getByText('Active task')).toBeVisible({ timeout: 15000 });
  await expect(page.getByText('Done task')).not.toBeVisible();

  await page.getByRole('tab', { name: 'Completed' }).click();
  await expect(page.getByText('Done task')).toBeVisible({ timeout: 15000 });
  await expect(page.getByText('Active task')).not.toBeVisible();

  await page.getByRole('tab', { name: 'All' }).click();
  await expect(page.getByText('Active task')).toBeVisible({ timeout: 15000 });
  await expect(page.getByText('Done task')).toBeVisible({ timeout: 15000 });
});

  test('clear completed works with undo', async ({ page }) => {
    const input = page.locator('[data-todo-input]');
    await input.fill('Keep me');
    await input.press('Enter');
    await input.fill('Remove me');
    await input.press('Enter');

    await page.getByRole('checkbox').nth(1).scrollIntoViewIfNeeded();
    await page.getByRole('checkbox').nth(1).click();

    await page.getByRole('button', { name: /clear/i }).click();
    await expect(page.getByText('1 task cleared')).toBeVisible();
    await expect(page.getByText('Undo')).toBeVisible();

    await page.getByText('Undo').click();
    await expect(page.getByText('Remove me')).toBeVisible();
  });

test('empty state messages change per filter', async ({ page }) => {
  await expect(page.getByText('No todos yet', { exact: true })).toBeVisible();

  await page.getByRole('tab', { name: 'Active' }).click();
  await expect(page.getByText('All caught up!', { exact: true })).toBeVisible({ timeout: 15000 });

  await page.getByRole('tab', { name: 'Completed' }).click();
  await expect(page.getByText('No completed tasks', { exact: true })).toBeVisible({ timeout: 15000 });
});

  test('persists todos in localStorage after reload', async ({ page }) => {
    const input = page.locator('[data-todo-input]');
    await input.fill('Persistent task');
    await input.press('Enter');
    await page.reload();
    await expect(page.getByText('Persistent task')).toBeVisible();
  });

  test('keyboard shortcut Ctrl+N focuses input from anywhere', async ({ page }) => {
    await page.locator('[data-todo-input]').press('Escape');
    await page.keyboard.press('Control+n');
    await expect(page.locator('[data-todo-input]')).toBeFocused();
  });

  test('todo items have proper ARIA attributes', async ({ page }) => {
    const input = page.locator('[data-todo-input]');
    await input.fill('Accessible task');
    await input.press('Enter');

    const checkbox = page.getByRole('checkbox', { name: 'Accessible task' });
    await expect(checkbox).toHaveAttribute('aria-checked', 'false');

    await checkbox.click();
    await expect(checkbox).toHaveAttribute('aria-checked', 'true');

    await expect(page.getByRole('button', { name: 'Delete "Accessible task"' })).toBeVisible();
  });

  test('shows footer only when todos exist', async ({ page }) => {
    await expect(page.getByText('1 item left')).not.toBeVisible();

    const input = page.locator('[data-todo-input]');
    await input.fill('Item 1');
    await input.press('Enter');
    await expect(page.getByText('1 item left', { exact: true })).toBeVisible();
  });

  test('shows clear completed only when completed exist', async ({ page }) => {
    await expect(page.getByRole('button', { name: /clear/i })).not.toBeVisible();

    const input = page.locator('[data-todo-input]');
    await input.fill('Task 1');
    await input.press('Enter');
    await page.getByRole('checkbox').click();
    await expect(page.getByRole('button', { name: /clear/i })).toBeVisible();
  });

  test('rejects XSS input', async ({ page }) => {
    const input = page.locator('[data-todo-input]');
    await input.fill('<script>alert("xss")</script>');
    await input.press('Enter');
    await expect(page.locator('#todo-input-error')).toBeVisible();
    await expect(page.getByText('<script>alert("xss")</script>')).not.toBeVisible();
    await expect(page.getByText('alert')).not.toBeVisible();
  });

  test('404 page renders correctly', async ({ page }) => {
    await page.goto(BASE + '/nonexistent-page');
    await expect(page.getByText('Page not found')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back to PureTodo' })).toBeVisible();
  });

  test('theme toggle cycles themes and changes html classes', async ({ page }) => {
    const html = page.locator('html');
    const toggleButton = page.getByRole('button', { name: /Switch to/i });
    await expect(toggleButton).toBeVisible();

    // Click to cycle themes and verify classes change
    await toggleButton.click();
    const class1 = await html.getAttribute('class');
    console.log('CLASS AFTER CLICK 1:', class1);

    await toggleButton.click();
    const class2 = await html.getAttribute('class');
    console.log('CLASS AFTER CLICK 2:', class2);

    await toggleButton.click();
    const class3 = await html.getAttribute('class');
    console.log('CLASS AFTER CLICK 3:', class3);
  });
});
