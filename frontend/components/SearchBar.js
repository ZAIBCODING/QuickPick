"use client";

import { useState, useEffect, useRef } from "react";

export default function SearchBar({ onSearch, presetSearch }) {
  const [foodQuery, setFoodQuery] = useState(""); // food
  const [locationQuery, setLocationQuery] = useState(""); // location

  const [openQuery, setOpenQuery] = useState(false); // open now

  const [maxPriceQuery, setMaxPriceQuery] = useState(""); // max price
  const [maxDistanceQuery, setMaxDistanceQuery] = useState(""); // max distance
  const [minRatingQuery, setMinRatingQuery] = useState(""); // min rating

  const [userLatitude, setUserLatitude] = useState(null);
  const [userLongitude, setUserLongitude] = useState(null);
  const [usingCurrentLocation, setUsingCurrentLocation] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  const locationInputRef = useRef(null);

  useEffect(() => {
    if (!presetSearch) return;

    async function runPresetSearch() {
      setFoodQuery(presetSearch.food);

      setUserLatitude(null);
      setUserLongitude(null);
      setUsingCurrentLocation(false);

      if (presetSearch.location) {
        setLocationQuery(presetSearch.location);

        onSearch({
          food: presetSearch.food,
          location: presetSearch.location,
          openNow: openQuery,
          maxPrice: maxPriceQuery || null,
          maxDistance: maxDistanceQuery || null,
          minRating: minRatingQuery || null,
          latitude: null,
          longitude: null,
        });

        return;
      }

      try {
        setIsLocating(true);

        document.getElementById("search")?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

        const position = await getBrowserLocation();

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
        const readableLocation = data.location || "Current location";

        setLocationQuery(readableLocation);

        onSearch({
          food: presetSearch.food,
          location: readableLocation,
          openNow: openQuery,
          maxPrice: maxPriceQuery || null,
          maxDistance: maxDistanceQuery || null,
          minRating: minRatingQuery || null,
          latitude,
          longitude,
        });
      } catch (error) {
        console.error("Preset location error:", error);

        document.getElementById("search")?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

        locationInputRef.current?.focus({
          preventScroll: true,
        });
      } finally {
        setIsLocating(false);
      }
    }

    runPresetSearch();
  }, [presetSearch]);

  function getBrowserLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation is not supported."));
        return;
      }

      navigator.geolocation.getCurrentPosition(resolve, reject);
    });
  }

  function handleFoodChange(event) {
    // updates foodQuery value

    setFoodQuery(event.target.value);
  }

  function handleLocationChange(event) {
    // updates locationQuery value

    setLocationQuery(event.target.value);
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
    // handles submition of queries: food/cuisine, location

    event.preventDefault();
    console.log("Food:", foodQuery);
    console.log("Location:", locationQuery);
    console.log("Open Now:", openQuery);
    console.log("Max Price:", maxPriceQuery);
    console.log("Max Distance:", maxDistanceQuery);
    console.log("Min Rating:", minRatingQuery);

    // clean up data
    const searchData = {
      food: foodQuery.trim(),
      location: locationQuery.trim(),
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
          value={foodQuery}
          className="h-14 min-w-0 flex-1 border-b border-neutral-200 px-5 text-base text-neutral-950 outline-none placeholder:text-neutral-400 md:border-b-0 md:border-r"
          placeholder="Chinese, pizza, coffee..."
          onChange={handleFoodChange}
        />

        <div className="relative min-w-0 flex-1 border-b border-neutral-200 md:border-b-0">
          <input
            ref={locationInputRef}
            type="text"
            value={locationQuery}
            className="h-14 w-full px-5 pr-36 text-base text-neutral-950 outline-none placeholder:text-neutral-400"
            placeholder="Location (e.g. Union Station)..."
            onChange={handleLocationChange}
          />

          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={isLocating}
            className={`absolute right-3 top-1/2 hidden -translate-y-1/2 cursor-pointer overflow-hidden rounded-full px-3 py-1.5 text-xs font-bold transition disabled:cursor-not-allowed sm:inline-flex ${
              usingCurrentLocation
                ? "bg-rose-50 text-rose-700 hover:bg-rose-100"
                : "bg-neutral-100 text-neutral-700 hover:bg-rose-50 hover:text-rose-700"
            } ${isLocating ? "bg-rose-50 text-rose-700" : ""}`}
          >
            {isLocating && (
              <span className="location-loading-bar absolute inset-y-0 left-0 w-1/2 bg-rose-200/70" />
            )}

            <span className="relative z-10">
              {isLocating ? "Finding..." : "Use location"}
            </span>
          </button>
        </div>

        <button
          type="submit"
          className="cursor-pointer h-14 bg-rose-600 px-7 text-base font-bold text-white transition hover:bg-rose-700"
        >
          Find
        </button>
      </form>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handleOpenChange}
          className={`cursor-pointer active:scale-[0.98] inline-flex h-9 items-center justify-center gap-x-2 rounded-full border px-4 text-sm font-semibold shadow-sm transition ${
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
          className={`cursor-pointer active:scale-[0.98] h-9 rounded-full border px-4 text-sm font-semibold shadow-sm outline-none transition hover:border-rose-200 hover:bg-rose-50 focus:border-rose-600 focus:ring-4 focus:ring-rose-100 ${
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
          className={`cursor-pointer active:scale-[0.98] h-9 rounded-full border px-4 text-sm font-semibold shadow-sm outline-none transition hover:border-rose-200 hover:bg-rose-50 focus:border-rose-600 focus:ring-4 focus:ring-rose-100 ${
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
          className={`cursor-pointer active:scale-[0.98] h-9 rounded-full border px-4 text-sm font-semibold shadow-sm outline-none transition hover:border-rose-200 hover:bg-rose-50 focus:border-rose-600 focus:ring-4 focus:ring-rose-100 ${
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
