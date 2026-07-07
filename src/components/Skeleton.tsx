export function SkeletonBox({ className = '' }: { className?: string }) {
  return <div className={`skeleton animate-shimmer rounded-[12px] ${className}`} />;
}

export function HomeSkeleton() {
  return (
    <div className="px-5 pt-6 space-y-6">
      <div className="space-y-3">
        <SkeletonBox className="h-9 w-24" />
        <SkeletonBox className="h-5 w-64" />
      </div>
      <SkeletonBox className="h-32 w-full rounded-[20px]" />
      <div className="space-y-3">
        <SkeletonBox className="h-5 w-32" />
        <SkeletonBox className="h-24 w-full rounded-[20px]" />
        <SkeletonBox className="h-24 w-full rounded-[20px]" />
      </div>
    </div>
  );
}
