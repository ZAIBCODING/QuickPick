export default async function Details({ params }) {
  const { id } = await params;
  const placeId = decodeURIComponent(id);

  const response = await fetch(
    `http://localhost:8000/api/details/${encodeURIComponent(placeId)}`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    return (
      <main className="min-h-screen bg-neutral-50 px-6 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl border border-red-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold text-red-600">
            Could not load restaurant details.
          </p>
          <p className="mt-2 text-neutral-600">
            Try going back to the search page and opening the restaurant again.
          </p>
        </div>
      </main>
    );
  }

  const restaurant = await response.json();

  return (
    <main className="min-h-screen bg-neutral-50 px-6 py-16">
      <section className="mx-auto max-w-4xl">
        <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-emerald-600">
            Restaurant details
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                {restaurant.name}
              </h1>

              <p className="mt-3 max-w-2xl text-neutral-600">
                {restaurant.address}
              </p>
            </div>

            <div className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
              {restaurant.price}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl bg-neutral-50 p-4">
              <p className="text-sm text-neutral-500">Rating</p>
              <p className="mt-1 text-lg font-semibold text-neutral-950">
                {restaurant.rating} stars
              </p>
            </div>

            <div className="rounded-2xl bg-neutral-50 p-4">
              <p className="text-sm text-neutral-500">Open now</p>
              <p className="mt-1 text-lg font-semibold text-neutral-950">
                {restaurant.openNow === true
                  ? "Yes"
                  : restaurant.openNow === false
                    ? "No"
                    : "Unknown"}
              </p>
            </div>

            <div className="rounded-2xl bg-neutral-50 p-4">
              <p className="text-sm text-neutral-500">Phone</p>
              <p className="mt-1 text-lg font-semibold text-neutral-950">
                {restaurant.phone}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {restaurant.googleMapsUrl && (
              <a
                href={restaurant.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-emerald-600 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                Open in Google Maps
              </a>
            )}

            {restaurant.website && (
              <a
                href={restaurant.website}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-neutral-200 bg-white px-5 py-3 text-center text-sm font-semibold text-neutral-800 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
              >
                Visit website
              </a>
            )}
          </div>
        </div>

        {restaurant.weekdayDescriptions?.length > 0 && (
          <div className="mt-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold tracking-tight text-neutral-950">
              Opening hours
            </h2>

            <div className="mt-4 space-y-2">
              {restaurant.weekdayDescriptions.map((day) => (
                <p key={day} className="text-sm text-neutral-600">
                  {day}
                </p>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
