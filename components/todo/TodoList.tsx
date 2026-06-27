'use client';

import { AnimatePresence } from 'framer-motion';
import { TodoItem } from './TodoItem';
import { TodoEmptyState } from './TodoEmptyState';
import type { Todo, FilterType } from '@/types/todo';

interface TodoListProps {
  todos: Todo[];
  filter: FilterType;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

export function TodoList({
  todos,
  filter,
  onToggle,
  onDelete,
  onEdit,
}: TodoListProps) {
  // id must match aria-controls in TodoFilters (todo-panel-{filter})
  const panelId = `todo-panel-${filter}`;

  if (todos.length === 0) {
    return (
      <div
        id={panelId}
        role="tabpanel"
        aria-label={`${filter} tasks`}
      >
        <TodoEmptyState filter={filter} />
      </div>
    );
  }

  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-label={`${filter} tasks`}
      className="overflow-hidden rounded-xl border border-border bg-background-subtle"
    >
      <div
        className="custom-scrollbar overflow-y-auto"
        style={{ maxHeight: '60vh' }}
      >
        <AnimatePresence initial={false}>
          {todos.map((todo, index) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              index={index}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
