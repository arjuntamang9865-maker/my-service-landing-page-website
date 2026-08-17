type HeroProps = {
  ctaHref: string;
  ctaLabel: string;
};

export function Hero({ ctaHref, ctaLabel }: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-soft-radial" />
      <div className="absolute left-1/2 top-10 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl" />
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full border border-brand-200 bg-white/80 px-4 py-2 text-sm font-medium text-brand-700 shadow-[0_10px_30px_rgba(30,128,223,0.08)]">
            Free AI marketing consultation for small and medium businesses
          </span>
          <h1 className="mt-6 text-balance font-[var(--font-fraunces)] text-4xl font-semibold leading-[1.03] tracking-tight text-slate-950 sm:text-5xl md:text-6xl lg:text-7xl">
            Get a Free <span className="text-brand-600">AI Marketing Plan</span>{" "}
            for Your Business
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-balance text-base leading-7 text-slate-600 sm:text-lg">
            Find out what’s stopping your business from getting more customers—
            and what you can do next.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Get a personalized AI marketing strategy based on your business,
            customers, and current marketing. No technical knowledge required.
          </p>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
            If you’re a small or medium business owner struggling to get
            consistent customers or sales, this consultation is for you. We’ll
            identify your biggest marketing opportunities and show you how AI
            powered marketing can support your business growth.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={ctaHref}
              className="inline-flex w-full items-center justify-center rounded-full bg-brand-600 px-8 py-4 text-base font-semibold text-white shadow-glow transition duration-200 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-[0_22px_90px_rgba(30,128,223,0.22)] sm:w-auto"
            >
              {ctaLabel}
            </a>
            <span className="text-sm font-medium text-slate-500">
              We’ll guide you from the first call.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
