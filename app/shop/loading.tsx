export default function Loading() {
  return (
    <div className="min-h-screen bg-bone pt-28 px-5 md:px-8" aria-busy="true" aria-label="Loading page">
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="h-3 w-24 bg-ink/15" />
        <div className="mt-5 h-14 w-2/3 bg-ink/10" />
        <div className="mt-3 h-14 w-1/2 bg-ink/10" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="aspect-[4/5] bg-ink/10" />)}
        </div>
      </div>
    </div>
  );
}
