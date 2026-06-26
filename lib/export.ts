import type { Todo } from '@/types/todo';

export function exportTodos(todos: Todo[]): void {
  const data = JSON.stringify(todos, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `puretodo-export-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function importTodos(file: File): Promise<Todo[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const raw = e.target?.result as string;
        const data = JSON.parse(raw);

        if (!Array.isArray(data)) {
          throw new Error('Invalid format: expected an array');
        }

        const validated: Todo[] = data.map((todo: Record<string, unknown>) => ({
          id: typeof todo.id === 'string' && todo.id ? todo.id : crypto.randomUUID(),
          text: String(todo.text || '').slice(0, 200),
          completed: Boolean(todo.completed),
          createdAt: typeof todo.createdAt === 'number' ? todo.createdAt : Date.now(),
          updatedAt: typeof todo.updatedAt === 'number' ? todo.updatedAt : Date.now(),
        }));

        resolve(validated);
      } catch (error) {
        reject(error instanceof Error ? error : new Error('Failed to parse file'));
      }
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
