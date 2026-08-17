const steps = [
  {
    title: "Step 1 — Book Your Call",
    copy: "Fill out the short form and choose your consultation."
  },
  {
    title: "Step 2 — Discuss Your Business",
    copy: "We’ll understand your business, customers, current marketing, and challenges."
  },
  {
    title: "Step 3 — Get Your Customized Strategy",
    copy: "Receive a personalized AI marketing plan designed around your business."
  }
];

export function Process() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="grid gap-4 lg:grid-cols-3">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.05)]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-lg font-semibold text-brand-700">
              {index + 1}
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-950">
              {step.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
              {step.copy}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
