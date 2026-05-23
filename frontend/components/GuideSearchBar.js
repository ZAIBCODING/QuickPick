"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function GuideSearchBar({ defaultFood, defaultLocation }) {
  const router = useRouter();

  const [foodQuery, setFoodQuery] = useState(defaultFood || "");
  const [locationQuery, setLocationQuery] = useState(defaultLocation || "");
  const [isSearching, setIsSearching] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const food = foodQuery.trim();
    const location = locationQuery.trim();

    if (!food && !location) {
      return;
    }

    setIsSearching(true);

    const params = new URLSearchParams();

    if (food) {
      params.set("food", food);
    }

    if (location) {
      params.set("location", location);
    }

    router.push(`/?${params.toString()}`);
  }

  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-4">
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-neutral-200 bg-white p-3 shadow-sm md:flex md:overflow-hidden md:rounded-2xl md:p-0"
        >
          <div className="md:flex-1 md:border-r md:border-neutral-200">
            <label className="mb-1 block px-1 text-xs font-bold uppercase tracking-wide text-neutral-500 md:sr-only">
              Food
            </label>

            <input
              type="text"
              value={foodQuery}
              onChange={(event) => setFoodQuery(event.target.value)}
              disabled={isSearching}
              className="h-12 w-full rounded-2xl bg-neutral-50 px-4 text-base font-medium text-neutral-950 outline-none placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-rose-200 disabled:opacity-70 md:h-12 md:rounded-none md:bg-white md:px-5 md:text-sm md:focus:ring-0"
              placeholder="Pizza, ramen, coffee..."
            />
          </div>

          <div className="mt-3 md:mt-0 md:flex-1 md:border-r md:border-neutral-200">
            <label className="mb-1 block px-1 text-xs font-bold uppercase tracking-wide text-neutral-500 md:sr-only">
              Location
            </label>

            <input
              type="text"
              value={locationQuery}
              onChange={(event) => setLocationQuery(event.target.value)}
              disabled={isSearching}
              className="h-12 w-full rounded-2xl bg-neutral-50 px-4 text-base font-medium text-neutral-950 outline-none placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-rose-200 disabled:opacity-70 md:h-12 md:rounded-none md:bg-white md:px-5 md:text-sm md:focus:ring-0"
              placeholder="New York City, Toronto, Tokyo..."
            />
          </div>

          <button
            type="submit"
            disabled={isSearching}
            className="relative mt-3 h-12 w-full cursor-pointer overflow-hidden rounded-2xl bg-rose-600 px-7 text-base font-extrabold text-white transition hover:bg-rose-700 hover:shadow-lg active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-80 md:mt-0 md:w-auto md:rounded-none md:px-8 md:text-sm"
          >
            {isSearching && (
              <span className="absolute inset-y-0 left-0 w-1/2 animate-[guide-search-loading_1.1s_ease-in-out_infinite] bg-white/25" />
            )}

            <span className="relative z-10">
              {isSearching ? "Searching..." : "Search"}
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
