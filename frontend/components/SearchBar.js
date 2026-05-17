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

  const [userLatitude, setUserLatitude] = useState(null);
  const [userLongitude, setUserLongitude] = useState(null);
  const [usingCurrentLocation, setUsingCurrentLocation] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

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
      latitude: userLatitude,
      longitude: userLongitude,
    };

    // check if both inputs entered
    if (!searchData.food || !searchData.location) {
      console.log("Please enter both food and location.");
      return;
    }

    // if yes -> ready for searching
    onSearch(searchData);
  }

  async function handleUseCurrentLocation() {
    if (!navigator.geolocation) {
      console.log("Geolocation is not supported.");
      return;
    }

    setIsLocating(true);

    navigator.geolocation.getCurrentPosition(
      async function (position) {
        try {
          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;

          setUserLatitude(latitude);
          setUserLongitude(longitude);
          setUsingCurrentLocation(true);

          const response = await fetch(
            "http://localhost:8000/api/reverse-location",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                latitude,
                longitude,
              }),
            },
          );

          const data = await response.json();

          setLocationQuery(data.location);
        } catch (err) {
          console.error("Reverse location error:", err);
        } finally {
          setIsLocating(false);
        }
      },
      function (error) {
        console.error("Location error:", error);
        setIsLocating(false);
      },
    );
  }

  return (
    <section id="search" className="w-full">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col overflow-hidden rounded-xl bg-white shadow-2xl md:flex-row"
      >
        <input
          type="text"
          className="h-14 min-w-0 flex-1 border-b border-neutral-200 px-5 text-base text-neutral-950 outline-none placeholder:text-neutral-400 md:border-b-0 md:border-r"
          placeholder="Chinese, pizza, coffee..."
          onChange={handleFoodChange}
        />

        <div className="relative min-w-0 flex-1 border-b border-neutral-200 md:border-b-0">
          <input
            type="text"
            value={locationQuery}
            className="h-14 w-full px-5 pr-36 text-base text-neutral-950 outline-none placeholder:text-neutral-400"
            placeholder="Toronto, CN Tower, Shibuya..."
            onChange={handleLocationChange}
          />

          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={isLocating}
            className={`absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-70 sm:inline-flex ${
              usingCurrentLocation
                ? "bg-rose-50 text-rose-700 hover:bg-rose-100"
                : "bg-neutral-100 text-neutral-700 hover:bg-rose-50 hover:text-rose-700"
            }`}
          >
            {isLocating ? "Finding..." : "Use location"}
          </button>
        </div>

        <button
          type="submit"
          className="h-14 bg-rose-600 px-7 text-base font-bold text-white transition hover:bg-rose-700"
        >
          Find
        </button>
      </form>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <div ref={vibeDropdownRef} className="relative inline-block">
          <button
            type="button"
            onClick={() => setIsVibeOpen(!isVibeOpen)}
            className={`inline-flex h-9 items-center justify-center gap-x-2 rounded-full border px-4 text-sm font-semibold shadow-sm transition ${
              vibeQuery
                ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                : "border-neutral-200 bg-white/95 text-neutral-800 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
            }`}
          >
            {vibeQuery || "Vibe"}
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
              className={`size-5 text-neutral-400 transition ${
                isVibeOpen ? "rotate-180 text-rose-600" : ""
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
            <div className="absolute left-0 z-30 mt-2 w-56 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl">
              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-rose-50 hover:text-rose-700"
                onClick={() => handleVibeChange("")}
              >
                Any vibe
              </button>

              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-rose-50 hover:text-rose-700"
                onClick={() => handleVibeChange("Late Night")}
              >
                Late Night
              </button>

              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-rose-50 hover:text-rose-700"
                onClick={() => handleVibeChange("Coffee & Chill")}
              >
                Coffee & Chill
              </button>

              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-rose-50 hover:text-rose-700"
                onClick={() => handleVibeChange("Dessert Run")}
              >
                Dessert Run
              </button>

              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-rose-50 hover:text-rose-700"
                onClick={() => handleVibeChange("Date Spot")}
              >
                Date Spot
              </button>

              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-rose-50 hover:text-rose-700"
                onClick={() => handleVibeChange("Quick Bite")}
              >
                Quick Bite
              </button>

              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-rose-50 hover:text-rose-700"
                onClick={() => handleVibeChange("Group Meal")}
              >
                Group Meal
              </button>

              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-neutral-700 transition hover:bg-rose-50 hover:text-rose-700"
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
          className={`inline-flex h-9 items-center justify-center gap-x-2 rounded-full border px-4 text-sm font-semibold shadow-sm transition ${
            openQuery
              ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
              : "border-neutral-200 bg-white/95 text-neutral-800 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
          }`}
        >
          Open Now
        </button>

        <select
          value={maxPriceQuery}
          onChange={handleMaxPriceChange}
          className={`h-9 rounded-full border px-4 text-sm font-semibold shadow-sm outline-none transition hover:border-rose-200 hover:bg-rose-50 focus:border-rose-600 focus:ring-4 focus:ring-rose-100 ${
            maxPriceQuery
              ? "border-rose-200 bg-rose-50 text-rose-700"
              : "border-neutral-200 bg-white/95 text-neutral-800"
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
          className={`h-9 rounded-full border px-4 text-sm font-semibold shadow-sm outline-none transition hover:border-rose-200 hover:bg-rose-50 focus:border-rose-600 focus:ring-4 focus:ring-rose-100 ${
            maxDistanceQuery
              ? "border-rose-200 bg-rose-50 text-rose-700"
              : "border-neutral-200 bg-white/95 text-neutral-800"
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
          className={`h-9 rounded-full border px-4 text-sm font-semibold shadow-sm outline-none transition hover:border-rose-200 hover:bg-rose-50 focus:border-rose-600 focus:ring-4 focus:ring-rose-100 ${
            minRatingQuery
              ? "border-rose-200 bg-rose-50 text-rose-700"
              : "border-neutral-200 bg-white/95 text-neutral-800"
          }`}
        >
          <option value="">Any rating</option>
          <option value="3.5">3.5+ stars</option>
          <option value="4.0">4.0+ stars</option>
          <option value="4.5">4.5+ stars</option>
        </select>
      </div>
    </section>
  );
}
