export function BookingSection({
  ctaHref,
  ctaLabel
}: {
  ctaHref: string;
  ctaLabel: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="rounded-[2.25rem] border border-brand-100 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(239,248,255,0.9))] p-6 shadow-[0_30px_100px_rgba(30,128,223,0.08)] sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">
              Book the Call
            </p>
            <h2 className="mt-3 font-[var(--font-fraunces)] text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              One-to-One Consultation
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Get direct guidance focused on your business and your current
              marketing challenges.
            </p>
          </div>
          <div className="rounded-[1.75rem] border border-white bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.06)]">
            <h3 className="text-xl font-semibold text-slate-950">
              Customized Strategy for Your Business
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Get a personalized AI marketing plan based on your specific
              business situation.
            </p>
            <a
              href={ctaHref}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-6 py-4 text-base font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-slate-800"
            >
              {ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
