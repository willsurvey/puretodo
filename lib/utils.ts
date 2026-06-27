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
