export function Skeleton() {
  return (
    <div className="space-y-2 p-2" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="h-[52px] animate-pulse rounded-lg bg-background-muted"
          style={{ animationDelay: `${i * 100}ms` }}
        />
      ))}
    </div>
  );
}
