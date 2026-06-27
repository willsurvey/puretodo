'use client';

import { useEffect } from 'react';

function isMacPlatform(): boolean {
  // navigator.platform is deprecated — use userAgentData when available,
  // then fall back to userAgent string
  if (
    typeof navigator !== 'undefined' &&
    'userAgentData' in navigator &&
    (navigator as { userAgentData?: { platform?: string } }).userAgentData?.platform
  ) {
    const platform = (
      navigator as { userAgentData: { platform: string } }
    ).userAgentData.platform;
    return /mac/i.test(platform);
  }

  // Fallback: legacy userAgent string
  if (typeof navigator !== 'undefined' && navigator.userAgent) {
    return /mac/i.test(navigator.userAgent);
  }

  return false;
}

export function useKeyboardShortcuts() {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const ctrlOrCmd = isMacPlatform() ? e.metaKey : e.ctrlKey;

      if (ctrlOrCmd && e.key === 'n') {
        e.preventDefault();
        const input = document.querySelector<HTMLInputElement>(
          '[data-todo-input]'
        );
        input?.focus();
      }

      if (e.key === 'Escape') {
        const activeElement = document.activeElement;
        if (activeElement instanceof HTMLInputElement) {
          activeElement.blur();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
}
