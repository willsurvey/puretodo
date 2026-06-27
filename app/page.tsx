'use client';

import { useCallback, useEffect, useState } from 'react';
import { useTodoStore } from '@/stores/todoStore';
import { useToast } from '@/hooks/useToast';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { TodoHeader } from '@/components/todo/TodoHeader';
import { TodoInput } from '@/components/todo/TodoInput';
import { TodoList } from '@/components/todo/TodoList';
import { TodoFilters } from '@/components/todo/TodoFilters';
import { TodoFooter } from '@/components/todo/TodoFooter';
import { ToastContainer } from '@/components/ui/Toast';
import { Skeleton } from '@/components/ui/Skeleton';
import type { Todo } from '@/types/todo';

export default function TodoApp() {
  const {
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    setFilter,
    restoreTodo,
  } = useTodoStore();

  const { toasts, show, dismiss } = useToast();

  useKeyboardShortcuts();

  const todos = useTodoStore((s) => s.todos);
  const filter = useTodoStore((s) => s.filter);

  // Compute filtered list and counts inline to avoid Zustand getSnapshot reference loop
  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  // Track hydration so we can show a Skeleton while localStorage loads.
  // Zustand's persist middleware is async on first render, so todos may be
  // empty for a brief moment even when data exists in localStorage.
  const [isHydrated, setIsHydrated] = useState(false);
  useEffect(() => {
    // useTodoStore.persist.onFinishHydration fires when Zustand finishes
    // rehydrating from localStorage
    const unsub = useTodoStore.persist.onFinishHydration(() => {
      setIsHydrated(true);
    });

    // If already hydrated (e.g. hot-reload), set immediately
    if (useTodoStore.persist.hasHydrated()) {
      setIsHydrated(true);
    }

    // Safety fallback: if hydration never fires within 3s, unblock UI anyway
    const fallback = setTimeout(() => setIsHydrated(true), 3000);

    return () => {
      unsub();
      clearTimeout(fallback);
    };
  }, []);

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

      const toastId = show({
        message: 'Task deleted',
        action: {
          label: 'Undo',
          onClick: () => {
            restoreTodo(todoToDelete);
            dismiss(toastId);
          },
        },
      });
    },
    [todos, deleteTodo, show, restoreTodo, dismiss]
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

    clearCompleted();

    const toastId = show({
      message: `${completedTodos.length} task${completedTodos.length === 1 ? '' : 's'} cleared`,
      action: {
        label: 'Undo',
        onClick: () => {
          completedTodos.forEach((todo) => restoreTodo(todo));
          dismiss(toastId);
        },
      },
    });
  }, [todos, clearCompleted, show, restoreTodo, dismiss]);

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
        className="mx-auto w-full max-w-[680px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
      >
        <TodoHeader
          onImportError={(msg) => show({ message: msg })}
          onImportSuccess={(count) =>
            show({ message: `${count} task${count === 1 ? '' : 's'} imported successfully` })
          }
        />

        <div className="space-y-4">
          <TodoInput onAdd={handleAdd} />

          <TodoFilters
            filter={filter}
            onFilterChange={setFilter}
            counts={isHydrated ? counts : { all: 0, active: 0, completed: 0 }}
          />

          {/* Show Skeleton while Zustand rehydrates from localStorage */}
          {!isHydrated ? (
            <Skeleton />
          ) : (
            <TodoList
              todos={filteredTodos}
              filter={filter}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          )}

          {isHydrated && todos.length > 0 && (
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
