'use client';

import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { validateTodoText, sanitizeInput } from '@/lib/validators';
import { MAX_TODO_LENGTH } from '@/lib/constants';
import { Plus } from 'lucide-react';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = () => {
    const validation = validateTodoText(value);

    if (!validation.valid) {
      setError(validation.error ?? 'Invalid input');
      return;
    }

    onAdd(sanitizeInput(value));
    setValue('');
    setError(null);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    } else if (e.key === 'Escape') {
      setValue('');
      setError(null);
      inputRef.current?.blur();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);

    if (error) {
      const validation = validateTodoText(newValue);
      if (validation.valid) {
        setError(null);
      }
    }
  };

  const charCount = value.trim().length;
  const isNearLimit = charCount > MAX_TODO_LENGTH * 0.8;

  return (
    <div className="relative">
      <div className="relative flex items-center">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="What needs to be done?"
          data-todo-input
          maxLength={MAX_TODO_LENGTH}
          className={`
            w-full rounded-xl border bg-background-subtle px-5 py-3.5
            text-base text-foreground
            placeholder:text-foreground-subtle
            transition-all duration-200 ease-smooth
            focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent
            ${error
              ? 'border-danger'
              : 'border-border'
            }
          `}
          aria-label="Add a new task"
          aria-describedby={error ? 'todo-input-error' : undefined}
          aria-invalid={error ? 'true' : undefined}
        />
        <button
            type="button"
            onClick={handleSubmit}
            disabled={value.trim().length === 0}
            aria-label="Add task"
            className={`
              absolute right-3 flex h-8 w-8 items-center justify-center rounded-md
              bg-accent text-background-inverted
              transition-all duration-150 ease-smooth
              hover:bg-accent-hover active:bg-accent-active
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30
              focus-visible:ring-offset-2 focus-visible:ring-offset-background
              disabled:opacity-30 disabled:cursor-not-allowed
            `}
          >
            <Plus className="h-4 w-4" />
          </button>
      </div>

      <div className="mt-1.5 flex h-5 items-center justify-between px-1">
        {error ? (
          <p id="todo-input-error" className="text-xs text-danger" role="alert">
            {error}
          </p>
        ) : (
          <span />
        )}
        {isNearLimit && (
          <span
            className={`text-xs tabular-nums ${
              charCount >= MAX_TODO_LENGTH ? 'text-danger' : 'text-foreground-subtle'
            }`}
          >
            {charCount}/{MAX_TODO_LENGTH}
          </span>
        )}
      </div>
    </div>
  );
}
