"use client";

import { useEffect, useRef, useState } from "react";

export default function SearchBar({ onSearch }) {
  const [foodQuery, setFoodQuery] = useState(""); // food
  const [locationQuery, setLocationQuery] = useState(""); // location

  //vibe
  const [vibeQuery, setVibeQuery] = useState("");
  const [isVibeOpen, setIsVibeOpen] = useState(false);
  const vibeDropdownRef = useRef(null);

  const [openQuery, setOpenQuery] = useState(false); // open now

  const [maxPriceQuery, setMaxPriceQuery] = useState(""); // max price
  const [maxDistanceQuery, setMaxDistanceQuery] = useState(""); // max distance
  const [minRatingQuery, setMinRatingQuery] = useState(""); // min rating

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

  function handleVibeChange(word) {
    // updates vibeQuery value

    setVibeQuery(word);
    setIsVibeOpen(false);
    console.log("vibe:", word);
  }

  function handleOpenChange() {
    setOpenQuery((prev) => {
      const newValue = !prev;

      console.log("Open:", newValue);
      return newValue;
    });
  }

  function handleMaxPriceChange(event) {
    setMaxPriceQuery(event.target.value);
    console.log("Max price:", event.target.value);
  }

  function handleMaxDistanceChange(event) {
    setMaxDistanceQuery(event.target.value);
    console.log("Max distance:", event.target.value);
  }

  function handleMinRatingChange(event) {
    setMinRatingQuery(event.target.value);
    console.log("Min rating:", event.target.value);
  }

  function handleSubmit(event) {
    // handles submition of queries: food/cuisine, location, vibe

    event.preventDefault();
    console.log("Food:", foodQuery);
    console.log("Location:", locationQuery);
    console.log("Vibe:", vibeQuery);
    console.log("Open Now:", openQuery);
    console.log("Max Price:", maxPriceQuery);
    console.log("Max Distance:", maxDistanceQuery);
    console.log("Min Rating:", minRatingQuery);

    // clean up data
    const searchData = {
      food: foodQuery.trim(),
      location: locationQuery.trim(),
      vibe: vibeQuery,
      openNow: openQuery,
      maxPrice: maxPriceQuery || null,
      maxDistance: maxDistanceQuery || null,
      minRating: minRatingQuery || null,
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
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 md:w-auto"
          >
            Find food
          </button>
        </div>
      </form>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <div ref={vibeDropdownRef} className="relative inline-block">
          <button
            type="button"
            onClick={() => setIsVibeOpen(!isVibeOpen)}
            className={`inline-flex items-center justify-center gap-x-2 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-sm transition ${
              vibeQuery
                ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                : "border-neutral-200 bg-white text-neutral-800 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
            }`}
          >
            {vibeQuery || "Vibe"}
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
                onClick={() => handleVibeChange("")}
              >
                Any vibe
              </button>
              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-emerald-50 hover:text-emerald-700"
                onClick={() => handleVibeChange("Late Night")}
              >
                Late Night
              </button>
              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-emerald-50 hover:text-emerald-700"
                onClick={() => handleVibeChange("Coffee & Chill")}
              >
                Coffee & Chill
              </button>
              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-emerald-50 hover:text-emerald-700"
                onClick={() => handleVibeChange("Dessert Run")}
              >
                Dessert Run
              </button>
              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-emerald-50 hover:text-emerald-700"
                onClick={() => handleVibeChange("Date Spot")}
              >
                Date Spot
              </button>
              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-emerald-50 hover:text-emerald-700"
                onClick={() => handleVibeChange("Quick Bite")}
              >
                Quick Bite
              </button>
              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-emerald-50 hover:text-emerald-700"
                onClick={() => handleVibeChange("Group Meal")}
              >
                Group Meal
              </button>
              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-emerald-50 hover:text-emerald-700"
                onClick={() => handleVibeChange("Healthy Choice")}
              >
                Healthy Choice
              </button>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={handleOpenChange}
          className={`inline-flex items-center justify-center gap-x-2 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-sm transition ${
            openQuery
              ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
              : "border-neutral-200 bg-white text-neutral-800 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
          }`}
        >
          Open Now
        </button>
        <select
          value={maxPriceQuery}
          onChange={handleMaxPriceChange}
          className={`rounded-2xl border px-4 py-3 text-sm font-semibold shadow-sm outline-none transition hover:border-emerald-200 hover:bg-emerald-50 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100 ${
            maxPriceQuery
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-neutral-200 bg-white text-neutral-800"
          }`}
        >
          <option value="">Any price</option>
          <option value="1">$</option>
          <option value="2">$$</option>
          <option value="3">$$$</option>
          <option value="4">$$$$</option>
        </select>

        <select
          value={maxDistanceQuery}
          onChange={handleMaxDistanceChange}
          className={`rounded-2xl border px-4 py-3 text-sm font-semibold shadow-sm outline-none transition hover:border-emerald-200 hover:bg-emerald-50 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100 ${
            maxDistanceQuery
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-neutral-200 bg-white text-neutral-800"
          }`}
        >
          <option value="">Any distance</option>
          <option value="500">Within 500m</option>
          <option value="1000">Within 1 km</option>
          <option value="2000">Within 2 km</option>
          <option value="5000">Within 5 km</option>
        </select>

        <select
          value={minRatingQuery}
          onChange={handleMinRatingChange}
          className={`rounded-2xl border px-4 py-3 text-sm font-semibold shadow-sm outline-none transition hover:border-emerald-200 hover:bg-emerald-50 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100 ${
            minRatingQuery
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-neutral-200 bg-white text-neutral-800"
          }`}
        >
          <option value="">Any rating</option>
          <option value="3.5">3.5+ stars</option>
          <option value="4.0">4.0+ stars</option>
          <option value="4.5">4.5+ stars</option>
        </select>
      </div>

      <p className="mt-3 text-sm text-neutral-600">
        Search by cuisine, craving, landmark, or neighbourhood.
      </p>
    </section>
  );
}
