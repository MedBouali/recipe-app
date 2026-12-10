export default function FavoritesLoading() {
  return (
    <main
      aria-label="Loading favorites"
      aria-busy="true"
      className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="mb-9 space-y-3">
        <div className="h-4 w-48 animate-pulse rounded bg-border" />
        <div className="h-10 w-64 animate-pulse rounded bg-border" />
        <div className="h-5 max-w-xl animate-pulse rounded bg-border" />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            aria-hidden="true"
            className="overflow-hidden rounded-card border border-border bg-surface"
          >
            <div className="aspect-[4/3] animate-pulse bg-border" />
            <div className="space-y-3 p-4">
              <div className="h-5 animate-pulse rounded bg-border" />
              <div className="h-10 animate-pulse rounded-button bg-border" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only" role="status">
        Loading your saved recipes
      </span>
    </main>
  );
}
