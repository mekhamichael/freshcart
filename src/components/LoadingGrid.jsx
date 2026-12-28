export function LoadingGrid({ count = 10, colsClass = 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5' }) {
  return (
    <div
      className={`grid ${colsClass} gap-6`}
      role="status"
      aria-label="Loading items"
    >
      {Array.from({ length: count }, (_, idx) => (
        <div
          key={idx}
          className="animate-pulse rounded-lg border border-gray-200 bg-white p-4"
        >
          <div className="mb-4 h-52 rounded-md bg-gray-100" />
          <div className="mb-2 h-3 w-1/3 rounded bg-gray-200" />
          <div className="mb-3 h-4 w-3/4 rounded bg-gray-200" />
          <div className="flex items-center justify-between">
            <div className="h-5 w-1/3 rounded bg-gray-200" />
            <div className="h-10 w-10 rounded-full bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ErrorBanner({ message }) {
  return (
    <div
      role="alert"
      className="my-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
    >
      {message}
    </div>
  );
}
