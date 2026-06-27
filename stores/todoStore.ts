import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Todo, FilterType, TodoStore } from '@/types/todo';
import { sanitizeInput } from '@/lib/validators';
import { migrateData } from '@/lib/migrations';

interface TodoState {
  todos: Todo[];
  filter: FilterType;
  addTodo: (text: string) => void;
  restoreTodo: (todo: Todo) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, text: string) => void;
  clearCompleted: () => void;
  setFilter: (filter: FilterType) => void;
  getFilteredTodos: () => Todo[];
  getActiveCount: () => number;
  getCompletedCount: () => number;
}

export const useTodoStore = create<TodoState>()(
  persist(
    (set, get) => ({
      todos: [],
      filter: 'all' as FilterType,

      addTodo: (text: string) =>
        set((state) => ({
          todos: [
            {
              id: crypto.randomUUID(),
              text: sanitizeInput(text),
              completed: false,
              createdAt: Date.now(),
              updatedAt: Date.now(),
            },
            ...state.todos,
          ],
        })),

      restoreTodo: (todo: Todo) =>
        set((state) => ({
          todos: [todo, ...state.todos],
        })),

      toggleTodo: (id: string) =>
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id
              ? { ...todo, completed: !todo.completed, updatedAt: Date.now() }
              : todo
          ),
        })),

      deleteTodo: (id: string) =>
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        })),

      editTodo: (id: string, text: string) =>
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id
              ? { ...todo, text: sanitizeInput(text), updatedAt: Date.now() }
              : todo
          ),
        })),

      clearCompleted: () =>
        set((state) => ({
          todos: state.todos.filter((todo) => !todo.completed),
        })),

      setFilter: (filter: FilterType) => set({ filter }),

      getFilteredTodos: () => {
        const { todos, filter } = get();
        switch (filter) {
          case 'active':
            return todos.filter((t) => !t.completed);
          case 'completed':
            return todos.filter((t) => t.completed);
          default:
            return todos;
        }
      },

      getActiveCount: () => get().todos.filter((t) => !t.completed).length,
      getCompletedCount: () => get().todos.filter((t) => t.completed).length,
    }),
    {
      name: 'puretodo-storage',
      storage: createJSONStorage(() => localStorage),
      version: 1,
      partialize: (state) => ({
        todos: state.todos,
        filter: state.filter,
      }),
      // Wire migrateData — previously this function was defined but never registered
      migrate: (persistedState, version) => {
        return migrateData(
          persistedState as Parameters<typeof migrateData>[0],
          version
        );
      },
    }
  )
);
