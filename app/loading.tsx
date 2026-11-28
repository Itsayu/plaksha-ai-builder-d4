// Shown by Next.js while a page's content is still loading (for example on a slow connection,
// or once pages start fetching real data). Uses only CSS animation so it appears instantly.
export default function Loading() {
  return (
    <div role="status" aria-label="Loading page" className="page-wrap pb-24 pt-36 sm:pt-44">
      <span className="sr-only">Loading…</span>
      <div className="skeleton h-[clamp(2.4rem,8vw,6rem)] w-[85%] rounded-2xl" />
      <div className="skeleton mt-4 h-[clamp(2.4rem,8vw,6rem)] w-[55%] rounded-2xl" />
      <div className="skeleton mt-8 h-5 w-full max-w-xl rounded-full" />
      <div className="skeleton mt-3 h-5 w-4/5 max-w-md rounded-full" />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="skeleton h-56 rounded-[1.75rem]" style={{ animationDelay: `${i * 120}ms` }} />
        ))}
      </div>
    </div>
  );
}
