import type { FilterType } from '@/types/todo';

export const APP_NAME = 'PureTodo';
export const APP_TAGLINE = 'Focus on What Matters';
export const MAX_TODO_LENGTH = 200;
export const TOAST_DURATION = 5000;
export const TODO_ITEM_HEIGHT = 52;
export const VIRTUAL_OVERSCAN = 5;

export const EMPTY_MESSAGES: Record<
  FilterType,
  { icon: string; title: string; description: string }
> = {
  all: {
    icon: '📝',
    title: 'No todos yet',
    description: 'Add your first task above to get started',
  },
  active: {
    icon: '🎉',
    title: 'All caught up!',
    description: 'You have no active tasks. Time to relax or add new ones',
  },
  completed: {
    icon: '🚀',
    title: 'No completed tasks',
    description: 'Complete some tasks to see them here',
  },
} as const;
