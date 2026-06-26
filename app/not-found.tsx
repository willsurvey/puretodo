import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 text-6xl" aria-hidden="true">
        🔍
      </div>
      <h1 className="mb-2 text-2xl font-semibold text-foreground">
        Page not found
      </h1>
      <p className="mb-8 max-w-md text-sm text-foreground-muted">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/"
        className={`
          inline-flex items-center rounded-lg bg-accent px-6 py-3
          text-sm font-medium text-background-inverted
          transition-colors duration-150 ease-smooth
          hover:bg-accent-hover active:bg-accent-active
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30
          focus-visible:ring-offset-2 focus-visible:ring-offset-background
        `}
      >
        Back to PureTodo
      </Link>
    </div>
  );
}
