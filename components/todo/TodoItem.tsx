'use client';

import { useState, useRef, useEffect, useCallback, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { Checkbox } from '@/components/ui/Checkbox';
import { listItemVariants } from '@/lib/motion';
import { validateTodoText, sanitizeInput } from '@/lib/validators';
import type { Todo } from '@/types/todo';

interface TodoItemProps {
  todo: Todo;
  index: number;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

export function TodoItem({ todo, index, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [error, setError] = useState<string | null>(null);
  const editInputRef = useRef<HTMLInputElement>(null);
  // Flag to detect when blur is triggered by Escape key press
  // Without this, Escape → blur → handleSave fires and saves instead of cancelling
  const isEscapingRef = useRef(false);

  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [isEditing]);

  const handleDoubleClick = useCallback(() => {
    if (todo.completed) return;
    setIsEditing(true);
    setEditText(todo.text);
    setError(null);
    isEscapingRef.current = false;
  }, [todo.completed, todo.text]);

  const handleSave = useCallback(() => {
    // If blur was triggered by Escape, skip saving — the cancel handler already ran
    if (isEscapingRef.current) return;

    const validation = validateTodoText(editText);

    if (!validation.valid) {
      setError(validation.error ?? 'Invalid input');
      return;
    }

    const sanitized = sanitizeInput(editText);
    if (sanitized !== todo.text) {
      onEdit(todo.id, sanitized);
    }
    setIsEditing(false);
    setError(null);
  }, [editText, todo.id, todo.text, onEdit]);

  const handleEditKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        isEscapingRef.current = false;
        handleSave();
      } else if (e.key === 'Escape') {
        // Set flag BEFORE blur fires to prevent handleSave from running
        isEscapingRef.current = true;
        setEditText(todo.text);
        setIsEditing(false);
        setError(null);
      }
    },
    [handleSave, todo.text]
  );

  if (isEditing) {
    return (
      <motion.div
        layout
        custom={index}
        variants={listItemVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex items-center gap-3 px-4 py-2"
      >
        <div className="h-5 w-5 shrink-0" />
        <div className="flex-1">
          <input
            ref={editInputRef}
            type="text"
            value={editText}
            onChange={(e) => {
              setEditText(e.target.value);
              if (error) {
                const v = validateTodoText(e.target.value);
                if (v.valid) setError(null);
              }
            }}
            onKeyDown={handleEditKeyDown}
            onBlur={handleSave}
            className={`
              w-full rounded-md border bg-transparent px-2 py-1
              text-[15px] text-foreground outline-none
              transition-colors duration-150
              ${error
                ? 'border-danger'
                : 'border-accent/30 focus:border-accent'
              }
            `}
            aria-label="Edit task text"
            aria-invalid={error ? 'true' : undefined}
          />
          {error && (
            <p className="mt-1 text-xs text-danger" role="alert">{error}</p>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      custom={index}
      variants={listItemVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`
        group flex items-center gap-3 border-b border-border px-4
        transition-colors duration-150
        last:border-b-0
        hover:bg-background-muted
      `}
      style={{ minHeight: 52 }}
    >
      <Checkbox
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
      />

      <span
        onDoubleClick={handleDoubleClick}
        className={`
          flex-1 cursor-default select-none text-[15px] leading-normal
          transition-all duration-200 ease-smooth
          ${todo.completed
            ? 'text-foreground-muted line-through'
            : 'text-foreground'
          }
        `}
        title={todo.completed ? 'Completed task' : 'Double-click to edit'}
      >
        {todo.text}
      </span>

      <motion.button
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete "${todo.text}"`}
        className={`
          flex h-8 w-8 shrink-0 items-center justify-center rounded-md
          text-foreground-muted
          opacity-0 transition-all duration-150 ease-smooth
          hover:text-danger hover:bg-danger-muted
          focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2
          focus-visible:ring-accent/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background
          group-hover:opacity-100
        `}
      >
        <Trash2 className="h-4 w-4" />
      </motion.button>
    </motion.div>
  );
}
