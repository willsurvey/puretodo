'use client';

import { useCallback } from 'react';
import { useTodoStore } from '@/stores/todoStore';
import { useToast } from '@/hooks/useToast';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { TodoHeader } from '@/components/todo/TodoHeader';
import { TodoInput } from '@/components/todo/TodoInput';
import { TodoList } from '@/components/todo/TodoList';
import { TodoFilters } from '@/components/todo/TodoFilters';
import { TodoFooter } from '@/components/todo/TodoFooter';
import { ToastContainer } from '@/components/ui/Toast';
import type { Todo } from '@/types/todo';

export default function TodoApp() {
  const {
    todos,
    filter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    setFilter,
    getFilteredTodos,
    getActiveCount,
    getCompletedCount,
  } = useTodoStore();

  const { toasts, show, dismiss } = useToast();

  useKeyboardShortcuts();

  const filteredTodos = getFilteredTodos();
  const activeCount = getActiveCount();
  const completedCount = getCompletedCount();

  const handleAdd = useCallback(
    (text: string) => {
      addTodo(text);
    },
    [addTodo]
  );

  const handleDelete = useCallback(
    (id: string) => {
      const todoToDelete = todos.find((t: Todo) => t.id === id);
      if (!todoToDelete) return;

      deleteTodo(id);

      show({
        message: 'Task deleted',
        action: {
          label: 'Undo',
          onClick: () => {
            addTodo(todoToDelete.text);
          },
        },
      });
    },
    [todos, deleteTodo, show, addTodo]
  );

  const handleToggle = useCallback(
    (id: string) => {
      toggleTodo(id);
    },
    [toggleTodo]
  );

  const handleEdit = useCallback(
    (id: string, text: string) => {
      editTodo(id, text);
    },
    [editTodo]
  );

  const handleClearCompleted = useCallback(() => {
    const completedTodos = todos.filter((t: Todo) => t.completed);
    if (completedTodos.length === 0) return;

    const completedTexts = completedTodos.map((t: Todo) => t.text);

    clearCompleted();

    show({
      message: `${completedTodos.length} task${completedTodos.length === 1 ? '' : 's'} cleared`,
      action: {
        label: 'Undo',
        onClick: () => {
          completedTexts.forEach((text: string) => addTodo(text));
        },
      },
    });
  }, [todos, clearCompleted, show, addTodo]);

  const counts = {
    all: todos.length,
    active: activeCount,
    completed: completedCount,
  };

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <a
        href="#main-content"
        className={`
          sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50
          focus:rounded-md focus:bg-accent focus:px-4 focus:py-2
          focus:text-background-inverted focus:outline-none
        `}
      >
        Skip to content
      </a>

      <main
        id="main-content"
        className="mx-auto w-full max-w-[680px] px-4 py-8 sm:px-6 md:px-8 lg:py-12"
      >
        <TodoHeader />

        <div className="space-y-4">
          <TodoInput onAdd={handleAdd} />

          <TodoFilters
            filter={filter}
            onFilterChange={setFilter}
            counts={counts}
          />

          <TodoList
            todos={filteredTodos}
            filter={filter}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />

          {todos.length > 0 && (
            <TodoFooter
              activeCount={activeCount}
              completedCount={completedCount}
              onClearCompleted={handleClearCompleted}
            />
          )}
        </div>

        <footer className="mt-12 text-center text-xs text-foreground-subtle">
          <p>
            PureTodo &mdash; Focus on What Matters
          </p>
          <p className="mt-1">
            Press <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px]">Ctrl+N</kbd> to add a task
          </p>
        </footer>
      </main>

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
