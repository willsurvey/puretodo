'use client';

import { motion } from 'framer-motion';
import { TRANSITIONS } from '@/lib/motion';

interface CheckboxProps {
  checked: boolean;
  onChange: () => void;
  label: string;
}

export function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <button
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`
        flex h-5 w-5 shrink-0 items-center justify-center rounded border-2
        transition-colors duration-200 ease-smooth
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background
        ${checked
          ? 'border-emerald-500 bg-emerald-500'
          : 'border-foreground-muted bg-transparent hover:border-foreground-subtle'
        }
      `}
    >
      {checked && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={TRANSITIONS.fast}
        >
          <svg
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <motion.path
              d="M5 13l4 4L19 7"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={TRANSITIONS.fast}
            />
          </svg>
        </motion.div>
      )}
    </button>
  );
}
