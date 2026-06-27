export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
}

export type FilterType = 'all' | 'active' | 'completed';

export interface TodoStore {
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
