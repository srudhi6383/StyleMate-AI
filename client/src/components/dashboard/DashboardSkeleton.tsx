const DashboardSkeleton = () => {
  return (
    <div
      role="status"
      aria-label="Loading dashboard"
      className="animate-pulse space-y-6"
    >

      <div className="space-y-3">
        <div className="h-9 w-56 rounded-lg bg-stone-200" />
        <div className="h-4 w-72 max-w-full rounded bg-stone-200" />
      </div>

      <div className="h-48 rounded-3xl bg-sage/30" />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">

        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5"
          >

            <div className="h-12 w-12 rounded-xl bg-stone-200" />

            <div className="h-4 w-24 rounded bg-stone-200" />

            <div className="h-8 w-16 rounded bg-stone-200" />

            <div className="h-3 w-full rounded bg-stone-100" />

          </div>
        ))}

      </div>

      <div className="grid gap-6 xl:grid-cols-2">

        <div className="h-80 rounded-2xl bg-stone-200" />

        <div className="h-80 rounded-2xl bg-stone-200" />

      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="aspect-[3/4] rounded-2xl bg-stone-200"
          />
        ))}

      </div>

    </div>
  );
};

export default DashboardSkeleton;