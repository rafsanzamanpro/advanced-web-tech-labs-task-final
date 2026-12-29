export default function SkeletonCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div key={n} className="h-48 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700" />
      ))}
    </div>
  );
}
