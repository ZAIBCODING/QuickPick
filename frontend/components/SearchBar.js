"use client";

import { useEffect, useRef, useState } from "react";

export default function SearchBar({ onSearch }) {
  const [foodQuery, setFoodQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [VibeQuery, setVibeQuery] = useState("");

  const [isVibeOpen, setIsVibeOpen] = useState(false);
  const vibeDropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        vibeDropdownRef.current &&
        !vibeDropdownRef.current.contains(event.target)
      ) {
        setIsVibeOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function handleFoodChange(event) {
    // updates foodQuery value

    setFoodQuery(event.target.value);
  }

  function handleLocationChange(event) {
    // updates locationQuery value

    setLocationQuery(event.target.value);
  }

  function handleVibeChange(event) {
    // updates vibeQuery value

    setVibeQuery(event.target.value);
  }

  function handleSubmit(event) {
    // handles submition of food/cuisine query and location query

    event.preventDefault();
    console.log("Food:", foodQuery);
    console.log("Location:", locationQuery);
    console.log("Vibe:", vibeQuery);

    // clean up data
    const searchData = {
      food: foodQuery.trim(),
      location: locationQuery.trim(),
      vibe: VibeQuery.trim(),
    };

    // check if both inputs entered
    if (!searchData.food || !searchData.location) {
      console.log("Please enter both food and location.");
      return;
    }

    // if yes -> ready for searching
    onSearch(searchData);
  }

  function useUserLocation() {
    // To be implemented later
  }

  return (
    <section
      id="search"
      className="rounded-3xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5"
    >
      <form
        onSubmit={handleSubmit}
        className="grid gap-4 md:grid-cols-[1fr_1fr_auto]"
      >
        // Food Query
        <div>
          <label className="mb-2 block text-sm font-semibold text-neutral-950">
            What are you craving?
          </label>
          <input
            type="text"
            className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-950 outline-none transition placeholder:text-neutral-400 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-100"
            placeholder="Chinese, pizza, coffee, dessert..."
            onChange={handleFoodChange}
          />
        </div>
        // Location Query
        <div>
          <label className="mb-2 block text-sm font-semibold text-neutral-950">
            Where?
          </label>
          <input
            type="text"
            className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-950 outline-none transition placeholder:text-neutral-400 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-100"
            placeholder="CN Tower, Lakeshore, Union Station..."
            onChange={handleLocationChange}
          />
        </div>
        // Submit Queries Button
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 md:w-auto"
          >
            Find food
          </button>
        </div>
        // Vibe Query
        <div ref={vibeDropdownRef} className="relative inline-block">
          <button
            type="button"
            onClick={() => setIsVibeOpen(!isVibeOpen)}
            className="inline-flex items-center justify-center gap-x-2 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-800 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
          >
            Vibe
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
              className={`size-5 text-neutral-400 transition ${
                isVibeOpen ? "rotate-180 text-emerald-600" : ""
              }`}
            >
              <path
                d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                clipRule="evenodd"
                fillRule="evenodd"
              />
            </svg>
          </button>

          {isVibeOpen && (
            <div className="absolute left-0 z-30 mt-2 w-56 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-lg">
              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                Late Night
              </button>

              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                Coffee & Chill
              </button>

              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                Dessert Run
              </button>

              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                Date Spot
              </button>

              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                Quick Bite
              </button>

              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                Group Meal
              </button>

              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                Healthy Choice
              </button>
            </div>
          )}
        </div>
      </form>

      <p className="mt-3 text-sm text-neutral-600">
        Search by cuisine, craving, landmark, or neighbourhood.
      </p>
    </section>
  );
}
