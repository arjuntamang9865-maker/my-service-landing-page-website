const benefits = [
  "Identify what may be limiting your customer growth",
  "Get a customized AI marketing plan for your business",
  "Discover practical marketing opportunities for your business",
  "Understand where AI can support your marketing",
  "Leave with a clear direction for your next marketing steps"
];

export function Benefits() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.06)] sm:p-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">
            How you benefit
          </p>
          <h2 className="mt-3 font-[var(--font-fraunces)] text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            What you’ll get from this consultation
          </h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit}
              className="flex items-start gap-3 rounded-3xl border border-slate-200 bg-slate-50/90 p-5"
            >
              <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                ✓
              </span>
              <p className="text-sm leading-6 text-slate-700 sm:text-base">
                {benefit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
