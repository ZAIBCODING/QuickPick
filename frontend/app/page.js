import SearchBar from "@/components/SearchBar";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-medium text-emerald-600">
            Global Food Finder
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-neutral-950 sm:text-6xl">
            Pick your prefered food spot Quick
          </h1>

          <p className="mt-5 text-lg text-neutral-600">
            Search by area, cuisine, or mood and get a small list of nearby
            restaurants instead of scrolling endlessly.
          </p>
        </div>

        <div className="mt-10">
          <SearchBar />
        </div>
      </section>
    </main>
  );
}
