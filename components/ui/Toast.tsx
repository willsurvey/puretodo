'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { TRANSITIONS } from '@/lib/motion';
import type { Toast as ToastType } from '@/hooks/useToast';

interface ToastContainerProps {
  toasts: ToastType[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastType;
  onDismiss: (id: string) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      transition={TRANSITIONS.normal}
      className={`
        flex items-center gap-3 rounded-lg border border-border
        bg-background px-4 py-3 shadow-md
      `}
      role="status"
    >
      <span className="text-sm text-foreground">{toast.message}</span>
      {toast.action && (
        <button
          onClick={toast.action.onClick}
          className={`
            text-sm font-medium text-accent transition-colors duration-150
            hover:text-accent-hover
          `}
        >
          {toast.action.label}
        </button>
      )}
      <button
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className={`
          ml-1 text-foreground-muted transition-colors duration-150
          hover:text-foreground
        `}
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </motion.div>
  );
}
