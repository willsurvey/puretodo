'use client';

import { formatItemCount } from '@/lib/utils';

interface TodoFooterProps {
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export function TodoFooter({
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFooterProps) {
  return (
    <div className="flex items-center justify-between border-t border-border px-4 py-3">
      <div aria-live="polite" aria-atomic="true">
        <span className="text-sm text-foreground-muted">
          {formatItemCount(activeCount)}
        </span>
      </div>

      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className={`
            rounded-md px-3 py-1 text-[13px] font-medium
            text-foreground-muted transition-colors duration-150 ease-smooth
            hover:text-danger
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30
            focus-visible:ring-offset-2 focus-visible:ring-offset-background
          `}
          aria-label={`Clear ${completedCount} completed ${completedCount === 1 ? 'task' : 'tasks'}`}
        >
          Clear completed
        </button>
      )}
    </div>
  );
}
