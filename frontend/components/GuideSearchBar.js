"use client";

import { useState } from "react";

export default function GuideSearchBar({ defaultFood, defaultLocation }) {
  const [foodQuery, setFoodQuery] = useState(defaultFood || "");
  const [locationQuery, setLocationQuery] = useState(defaultLocation || "");

  function handleSubmit(event) {
    event.preventDefault();

    const food = foodQuery.trim();
    const location = locationQuery.trim();

    if (!food && !location) {
      return;
    }

    const params = new URLSearchParams();

    if (food) {
      params.set("food", food);
    }

    if (location) {
      params.set("location", location);
    }

    window.location.href = `/?${params.toString()}`;
  }

  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-4">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm sm:flex-row"
        >
          <input
            type="text"
            value={foodQuery}
            onChange={(event) => setFoodQuery(event.target.value)}
            className="h-12 min-w-0 flex-1 border-b border-neutral-200 px-4 text-sm font-medium text-neutral-950 outline-none placeholder:text-neutral-400 focus:bg-neutral-50 sm:border-b-0 sm:border-r"
            placeholder="Pizza, ramen, coffee..."
          />

          <input
            type="text"
            value={locationQuery}
            onChange={(event) => setLocationQuery(event.target.value)}
            className="h-12 min-w-0 flex-1 border-b border-neutral-200 px-4 text-sm font-medium text-neutral-950 outline-none placeholder:text-neutral-400 focus:bg-neutral-50 sm:border-b-0 sm:border-r"
            placeholder="New York City, Toronto, Tokyo..."
          />

          <button
            type="submit"
            className="h-12 cursor-pointer bg-rose-600 px-6 text-sm font-extrabold text-white transition hover:bg-rose-700 active:scale-[0.99]"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
}
