import { MAX_TODO_LENGTH } from './constants';

export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/<[^>]*>/g, '')
    .replace(/[<>]/g, '')
    .slice(0, MAX_TODO_LENGTH);
}

export function containsXSS(input: string): boolean {
  const dangerousPatterns: RegExp[] = [
    /<script/i,
    /javascript:/i,
    /on\w+\s*=/i,
    /data:text\/html/i,
  ];

  return dangerousPatterns.some((pattern) => pattern.test(input));
}

export function validateTodoText(
  text: string
): { valid: boolean; error?: string } {
  const trimmed = text.trim();

  if (trimmed.length === 0) {
    return { valid: false, error: 'Task cannot be empty' };
  }

  if (trimmed.length > MAX_TODO_LENGTH) {
    return { valid: false, error: `Maximum ${MAX_TODO_LENGTH} characters` };
  }

  // Wire containsXSS check — previously this function was never called
  if (containsXSS(trimmed)) {
    return { valid: false, error: 'HTML tags are not allowed' };
  }

  const sanitized = trimmed.replace(/<[^>]*>/g, '');

  if (sanitized !== trimmed) {
    return { valid: false, error: 'HTML tags are not allowed' };
  }

  return { valid: true };
}
