'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { EMPTY_MESSAGES } from '@/lib/constants';
import type { FilterType } from '@/types/todo';

interface TodoEmptyStateProps {
  filter: FilterType;
}

export function TodoEmptyState({ filter }: TodoEmptyStateProps) {
  const { icon, title, description } = EMPTY_MESSAGES[filter];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="flex flex-col items-center justify-center px-4 py-16 text-center"
    >
      <div className="mb-4 text-5xl" aria-hidden="true">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-foreground">
        {title}
      </h3>
      <p className="max-w-sm text-sm text-foreground-muted">
        {description}
      </p>
    </motion.div>
  );
}
