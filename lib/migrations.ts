import type { Todo } from '@/types/todo';

interface LegacyTodo {
  id?: string;
  text?: string;
  completed?: boolean;
  createdAt?: number;
  updatedAt?: number;
}

interface LegacyState {
  todos?: LegacyTodo[];
  filter?: string;
  [key: string]: unknown;
}

export function migrateData(
  data: LegacyState | null | undefined,
  fromVersion: number
): { todos: Todo[]; filter: 'all' | 'active' | 'completed' } {
  if (!data) {
    return {
      todos: [],
      filter: 'all',
    };
  }

  let todos = data.todos || [];

  if (fromVersion < 1) {
    todos = todos.map((todo: LegacyTodo) => ({
      id: todo.id || crypto.randomUUID(),
      text: String(todo.text || ''),
      completed: Boolean(todo.completed),
      createdAt: todo.createdAt || Date.now(),
      updatedAt: todo.updatedAt || Date.now(),
    }));
  }

  return {
    todos: todos as Todo[],
    filter: (data.filter as 'all' | 'active' | 'completed') || 'all',
  };
}
