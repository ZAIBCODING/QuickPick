export default function GuideLoading() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="text-3xl font-extrabold tracking-tight text-neutral-950">
            Quick<span className="text-rose-600">Pick</span>
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="h-[360px] animate-pulse rounded-[2rem] bg-neutral-200 sm:h-[460px]" />

          <div>
            <div className="h-4 w-40 animate-pulse rounded-full bg-rose-100" />
            <div className="mt-5 h-14 w-full max-w-xl animate-pulse rounded-2xl bg-neutral-200" />
            <div className="mt-3 h-14 w-4/5 animate-pulse rounded-2xl bg-neutral-200" />
            <div className="mt-6 h-24 w-full max-w-2xl animate-pulse rounded-2xl bg-neutral-200" />

            <div className="mt-6 flex gap-2">
              <div className="h-9 w-24 animate-pulse rounded-full bg-neutral-200" />
              <div className="h-9 w-32 animate-pulse rounded-full bg-neutral-200" />
              <div className="h-9 w-40 animate-pulse rounded-full bg-neutral-200" />
            </div>
          </div>
        </div>

        <div className="mt-14 border-y border-neutral-200 py-10">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="h-40 animate-pulse rounded-3xl bg-white shadow-sm" />
            <div className="h-40 animate-pulse rounded-3xl bg-white shadow-sm" />
            <div className="h-40 animate-pulse rounded-3xl bg-white shadow-sm" />
          </div>
        </div>

        <div className="mt-14 space-y-5">
          <div className="h-8 w-64 animate-pulse rounded-full bg-neutral-200" />
          <div className="h-28 animate-pulse rounded-3xl bg-white shadow-sm" />
          <div className="h-28 animate-pulse rounded-3xl bg-white shadow-sm" />
          <div className="h-28 animate-pulse rounded-3xl bg-white shadow-sm" />
        </div>
      </section>
    </main>
  );
}
