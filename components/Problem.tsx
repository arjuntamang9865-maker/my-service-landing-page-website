export function Problem() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="grid gap-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_22px_70px_rgba(15,23,42,0.05)] lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:p-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">
            Why this exists
          </p>
          <h2 className="mt-3 font-[var(--font-fraunces)] text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            If growth feels inconsistent, you are not alone.
          </h2>
        </div>
        <div className="rounded-3xl bg-slate-50 p-5">
          <p className="text-base leading-7 text-slate-700">
            If you’re a small or medium business owner struggling to get
            consistent customers or sales, this consultation is for you.
          </p>
          <p className="mt-4 text-base leading-7 text-slate-700">
            We’ll identify your biggest marketing opportunities and show you
            how AI-powered marketing can support your business growth.
          </p>
        </div>
      </div>
    </section>
  );
}
