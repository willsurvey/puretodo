export function formatItemCount(count: number): string {
  if (count === 0) return 'No items left';
  if (count === 1) return '1 item left';
  return `${count} items left`;
}

export function cn(
  ...classes: (string | boolean | undefined | null | string[])[]
): string {
  return classes.flat().filter(Boolean).join(' ');
}

export function debounce<T extends (...args: unknown[]) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };

    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
