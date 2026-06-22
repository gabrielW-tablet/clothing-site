export function ShopPageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12 bg-page min-h-screen animate-pulse">
      <div className="h-10 w-32 bg-page-dark/40 mb-2" />
      <div className="h-4 w-48 bg-page-dark/30 mb-6" />
      <div className="flex flex-wrap gap-2 mb-10">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-9 w-24 bg-page-dark/30" />
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 mb-12">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] bg-page-dark/25" />
        ))}
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="aspect-[3/4] bg-page-dark/25" />
            <div className="h-3 w-3/4 bg-page-dark/20" />
            <div className="h-3 w-1/2 bg-page-dark/20" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function GalleryPageSkeleton() {
  return (
    <div className="bg-page min-h-screen animate-pulse">
      <div className="bg-surface border-b border-page-dark/40 py-12 lg:py-16 text-center">
        <div className="h-3 w-24 bg-page-dark/30 mx-auto mb-3" />
        <div className="h-10 w-40 bg-page-dark/40 mx-auto mb-4" />
        <div className="h-4 w-72 max-w-full bg-page-dark/25 mx-auto" />
      </div>
      <div className="mx-auto max-w-7xl px-4 py-16 space-y-16">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i}>
            <div className="h-8 w-48 bg-page-dark/30 mb-6" />
            <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-6 gap-3">
              {Array.from({ length: 6 }).map((_, j) => (
                <div key={j} className="aspect-[3/4] bg-page-dark/25" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContactPageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20 bg-page min-h-screen animate-pulse">
      <div className="text-center mb-12">
        <div className="h-3 w-28 bg-page-dark/30 mx-auto mb-3" />
        <div className="h-10 w-48 bg-page-dark/40 mx-auto mb-4" />
        <div className="h-4 w-80 max-w-full bg-page-dark/25 mx-auto" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex gap-4">
              <div className="h-12 w-12 bg-page-dark/30 flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-24 bg-page-dark/30" />
                <div className="h-4 w-full bg-page-dark/20" />
              </div>
            </div>
          ))}
        </div>
        <div className="border border-page-dark/40 p-8 h-96 bg-surface-elevated" />
      </div>
    </div>
  );
}

export function AboutPageSkeleton() {
  return (
    <div className="bg-page min-h-screen animate-pulse">
      <div className="h-[40vh] min-h-[280px] bg-page-dark/40" />
      <div className="mx-auto max-w-4xl px-4 py-16 space-y-6">
        <div className="h-8 w-48 bg-page-dark/30" />
        <div className="h-4 w-full bg-page-dark/20" />
        <div className="h-4 w-5/6 bg-page-dark/20" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8 animate-pulse">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="space-y-3">
          <div className="aspect-[3/4] bg-page-dark/25" />
          <div className="h-3 w-3/4 bg-page-dark/20" />
          <div className="h-3 w-1/3 bg-page-dark/20" />
        </div>
      ))}
    </div>
  );
}
