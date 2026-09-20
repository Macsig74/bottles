/** Squelette affiché pendant le chargement d'une page (feedback immédiat à la navigation). */
export function PageSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 page-shell animate-pulse">
      <div className="h-8 w-48 bg-zinc-800 rounded-lg mb-6" />
      <div className="space-y-4">
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="h-24 bg-zinc-900 border border-zinc-800 rounded-2xl"
          />
        ))}
      </div>
    </div>
  )
}
