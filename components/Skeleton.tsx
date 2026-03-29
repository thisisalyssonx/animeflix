export function Skeleton() {
  return (
    <div className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden animate-pulse flex flex-col">
      <div className="relative aspect-[3/4] w-full bg-neutral-800" />
      <div className="p-4 flex flex-col gap-3">
        <div className="h-5 bg-neutral-800 rounded w-full" />
        <div className="h-5 bg-neutral-800 rounded w-2/3" />
        <div className="h-4 bg-neutral-800 rounded w-1/2 mt-2" />
      </div>
    </div>
  );
}
