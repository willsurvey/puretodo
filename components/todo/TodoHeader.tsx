'use client';

import { useRef, useState, useEffect } from 'react';
import { APP_NAME, APP_TAGLINE } from '@/lib/constants';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { IconButton } from '@/components/ui/IconButton';
import { exportTodos, importTodos } from '@/lib/export';
import { useTodoStore } from '@/stores/todoStore';
import { Download, Upload } from 'lucide-react';

interface TodoHeaderProps {
  onImportError?: (message: string) => void;
  onImportSuccess?: (count: number) => void;
}

export function TodoHeader({ onImportError, onImportSuccess }: TodoHeaderProps) {
  const todos = useTodoStore((s) => s.todos);
  const restoreTodo = useTodoStore((s) => s.restoreTodo);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Track hydration to prevent server/client HTML mismatch on exportCount
  const [isHydrated, setIsHydrated] = useState(false);
  useEffect(() => {
    const unsub = useTodoStore.persist.onFinishHydration(() => {
      setIsHydrated(true);
    });
    if (useTodoStore.persist.hasHydrated()) {
      setIsHydrated(true);
    }
    return unsub;
  }, []);

  const handleExport = () => {
    if (todos.length === 0) return;
    exportTodos(todos);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const imported = await importTodos(file);
      if (imported.length === 0) {
        onImportError?.('No valid todos found in file.');
      } else {
        imported.forEach((todo) => restoreTodo(todo));
        onImportSuccess?.(imported.length);
      }
    } catch {
      onImportError?.('Failed to import: file is invalid or corrupted.');
    } finally {
      // Reset input so the same file can be re-imported if needed
      e.target.value = '';
    }
  };

  // Safe count that is 0 on server and initial client render to avoid mismatch
  const exportCount = isHydrated ? todos.length : 0;

  return (
    <header className="flex items-center justify-between pb-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          {APP_NAME}
        </h1>
        <p className="mt-1 text-sm text-foreground-muted">{APP_TAGLINE}</p>
      </div>

      <div className="flex items-center gap-1">
        {/* Import button — was completely missing from UI despite importTodos being implemented */}
        <IconButton
          aria-label="Import todos from JSON file"
          title="Import todos"
          onClick={handleImportClick}
        >
          <Upload className="h-4 w-4" />
        </IconButton>

        {/* Export button — was completely missing from UI despite exportTodos being implemented */}
        <IconButton
          aria-label={`Export ${exportCount} todos to JSON`}
          title={exportCount === 0 ? 'No todos to export' : 'Export todos'}
          onClick={handleExport}
          disabled={exportCount === 0}
          className={exportCount === 0 ? 'opacity-40 cursor-not-allowed' : ''}
        >
          <Download className="h-4 w-4" />
        </IconButton>

        <ThemeToggle />
      </div>

      {/* Hidden file input for import */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleFileChange}
        className="hidden"
        aria-hidden="true"
      />
    </header>
  );
}
