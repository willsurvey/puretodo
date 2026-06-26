'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { FilterType } from '@/types/todo';

interface TodoFiltersProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: { all: number; active: number; completed: number };
}

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export function TodoFilters({
  filter,
  onFilterChange,
  counts,
}: TodoFiltersProps) {
  return (
    <div
      className="flex items-center gap-1 rounded-[10px] bg-background-muted p-1"
      role="tablist"
      aria-label="Filter todos"
    >
      {filters.map(({ value, label }) => {
        const isActive = filter === value;

        return (
          <button
            key={value}
            role="tab"
            aria-selected={isActive}
            aria-controls={`todo-panel-${value}`}
            onClick={() => onFilterChange(value)}
            className={cn(
              'relative rounded-lg px-4 py-1.5 text-sm font-medium',
              'transition-colors duration-200 ease-smooth',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30',
              'focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              isActive
                ? 'text-foreground'
                : 'text-foreground-muted hover:text-foreground'
            )}
          >
            {isActive && (
              <motion.div
                layoutId="activeFilter"
                className="absolute inset-0 rounded-lg bg-background shadow-xs"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">
              {label}
              <span
                className={cn(
                  'ml-1.5 tabular-nums',
                  isActive ? 'text-foreground-subtle' : 'text-foreground-subtle/60'
                )}
              >
                {counts[value]}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
