export default function Loading() {
  return (
    <div className="min-h-[36vh] bg-white pt-[100px] px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl py-10">
        <div className="h-1 w-40 overflow-hidden rounded-full bg-slate-100">
          <div className="route-loading-bar h-full w-full origin-left bg-gradient-to-r from-brand-green via-emerald-400 to-brand-green" />
        </div>

        <div className="mt-8 max-w-xl space-y-4" aria-hidden="true">
          <div className="h-7 w-3/4 rounded-full bg-slate-100" />
          <div className="h-4 w-full rounded-full bg-slate-100" />
          <div className="h-4 w-2/3 rounded-full bg-slate-100" />
        </div>
      </div>
    </div>
  );
}
