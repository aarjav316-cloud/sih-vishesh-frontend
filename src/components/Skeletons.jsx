export function PropertyCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-neutral-200">
      <div className="aspect-[16/10] skeleton" />
      <div className="p-4 space-y-3">
        <div className="h-5 skeleton w-3/4" />
        <div className="h-4 skeleton w-1/2" />
        <div className="h-6 skeleton w-1/3" />
        <div className="h-4 skeleton w-2/3" />
        <div className="flex gap-2">
          <div className="h-6 skeleton w-14" />
          <div className="h-6 skeleton w-10" />
          <div className="h-6 skeleton w-12" />
        </div>
      </div>
    </div>
  );
}

export function FoodCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-neutral-200">
      <div className="aspect-[4/3] skeleton" />
      <div className="p-4 space-y-3">
        <div className="h-5 skeleton w-16" />
        <div className="h-5 skeleton w-3/4" />
        <div className="h-4 skeleton w-1/2" />
        <div className="h-6 skeleton w-1/3" />
        <div className="h-10 skeleton w-full rounded-xl" />
      </div>
    </div>
  );
}

export function ServiceCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg skeleton shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 skeleton w-2/3" />
          <div className="h-3 skeleton w-1/2" />
          <div className="h-3 skeleton w-1/4" />
          <div className="flex gap-2 mt-3">
            <div className="h-7 skeleton w-1/2 rounded-lg" />
            <div className="h-7 skeleton w-1/2 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function BrokerCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-neutral-200 p-5">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-xl skeleton shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-5 skeleton w-2/3" />
          <div className="h-4 skeleton w-1/2" />
          <div className="h-3 skeleton w-full" />
          <div className="flex gap-2">
            <div className="h-5 skeleton w-12" />
            <div className="h-5 skeleton w-10" />
          </div>
          <div className="flex gap-2 mt-2">
            <div className="h-9 skeleton flex-1 rounded-xl" />
            <div className="h-9 skeleton w-10 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
