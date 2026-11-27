export function SkeletonCard() {
  return (
    <div
      className="flex flex-col overflow-hidden rounded-2xl bg-white border border-black/[0.06] p-0"
      aria-hidden="true"
    >
      <div className="aspect-[4/3] w-full skeleton-shimmer" />
      <div className="p-4 space-y-3">
        <div className="flex justify-between">
          <div className="h-3 w-20 rounded-md skeleton-shimmer" />
          <div className="h-3 w-12 rounded-md skeleton-shimmer" />
        </div>
        <div className="h-4 w-4/5 rounded-md skeleton-shimmer" />
        <div className="h-4 w-2/3 rounded-md skeleton-shimmer" />
        <div className="pt-2 flex items-center justify-between">
          <div className="h-5 w-24 rounded-md skeleton-shimmer" />
        </div>
        <div className="h-10 w-full rounded-xl skeleton-shimmer" />
      </div>
    </div>
  );
}
