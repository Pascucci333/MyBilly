interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div className={`animate-pulse rounded-xl bg-foreground/5 ${className}`} />
  );
}

export function BookCardSkeleton() {
  return (
    <div className="bg-surface rounded-2xl border border-foreground/5 overflow-hidden">
      <Skeleton className="w-full aspect-[2/3]" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  );
}
