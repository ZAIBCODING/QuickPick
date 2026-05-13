import Link from "next/link";

export default function RestaurantCard({ restaurant }) {
  return (
    <article className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-emerald-600">
            Recommended pick
          </p>

          <h3 className="text-xl font-bold tracking-tight text-neutral-950">
            {restaurant.name}
          </h3>

          <p className="mt-2 text-sm leading-5 text-neutral-600">
            {restaurant.address}
          </p>
        </div>

        <div className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
          {restaurant.price}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {restaurant.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl bg-neutral-50 p-3">
          <p className="text-neutral-500">Rating</p>
          <p className="mt-1 font-semibold text-neutral-950">
            {restaurant.rating} stars
          </p>
        </div>

        <div className="rounded-2xl bg-neutral-50 p-3">
          <p className="text-neutral-500">Distance</p>
          <p className="mt-1 font-semibold text-neutral-950">
            {restaurant.distance}
          </p>
        </div>
      </div>

      <Link
        href={`/restaurant/${restaurant.id}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 block w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-center text-sm font-semibold text-neutral-800 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
      >
        View details
      </Link>
    </article>
  );
}
