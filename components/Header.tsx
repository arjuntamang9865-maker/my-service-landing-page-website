export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center rounded-full border border-slate-200/80 bg-white px-5 py-2 shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
          <span className="font-[var(--font-fraunces)] text-lg font-semibold tracking-[0.18em] text-slate-900 sm:text-xl">
            Digital <span className="text-brand-600">Badri</span>
          </span>
        </div>
      </div>
    </header>
  );
}
