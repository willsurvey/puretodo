'use client';

import { APP_NAME, APP_TAGLINE } from '@/lib/constants';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export function TodoHeader() {
  return (
    <header className="flex items-center justify-between pb-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          {APP_NAME}
        </h1>
        <p className="mt-1 text-sm text-foreground-muted">{APP_TAGLINE}</p>
      </div>
      <ThemeToggle />
    </header>
  );
}
