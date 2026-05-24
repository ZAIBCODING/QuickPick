"use client";

import { useState, useEffect, useRef } from "react";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export default function SearchBar({ onSearch, onRandomSearch, presetSearch }) {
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

  const [isRandomPicking, setIsRandomPicking] = useState(false);

  const [locationError, setLocationError] = useState("");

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

      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      });
    });
  }

  function handleFoodChange(event) {
    // updates foodQuery value

    setFoodQuery(event.target.value);
  }

  function handleLocationChange(event) {
    setLocationQuery(event.target.value);

    setUserLatitude(null);
    setUserLongitude(null);
    setUsingCurrentLocation(false);
    setLocationError("");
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

  function getLocationErrorMessage(error) {
    if (error?.code === 1) {
      return "Location permission is blocked. Please allow location access in your browser settings or type your location manually.";
    }

    if (error?.code === 2) {
      return "We could not detect your location right now. Try again, or type your location manually.";
    }

    if (error?.code === 3) {
      return "Location took too long to respond. Try again, or type your location manually.";
    }

    return "Location could not be found. Please type your location manually.";
  }

  async function handleUseCurrentLocation() {
    try {
      setIsLocating(true);
      setLocationError("");

      const position = await getBrowserLocation();

      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      setUserLatitude(latitude);
      setUserLongitude(longitude);
      setUsingCurrentLocation(true);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/reverse-location`,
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

      if (!response.ok) {
        throw new Error("Reverse location failed");
      }

      const data = await response.json();

      setLocationQuery(data.location || "Current location");
    } catch (err) {
      console.error("Location error:", err);

      setUserLatitude(null);
      setUserLongitude(null);
      setUsingCurrentLocation(false);
      setLocationError(getLocationErrorMessage(err));
    } finally {
      setIsLocating(false);
    }
  }

  async function handleSurpriseMe() {
    try {
      setIsRandomPicking(true);

      let finalLocation = locationQuery.trim();
      let finalLatitude = userLatitude;
      let finalLongitude = userLongitude;

      if (!finalLocation && (!finalLatitude || !finalLongitude)) {
        setIsLocating(true);

        const position = await getBrowserLocation();

        finalLatitude = position.coords.latitude;
        finalLongitude = position.coords.longitude;

        setUserLatitude(finalLatitude);
        setUserLongitude(finalLongitude);
        setUsingCurrentLocation(true);

        const response = await fetch(`${API_BASE_URL}/api/reverse-location`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            latitude: finalLatitude,
            longitude: finalLongitude,
          }),
        });

        const data = await response.json();

        finalLocation = data.location || "Current location";
        setLocationQuery(finalLocation);
      }

      await onRandomSearch({
        food: foodQuery.trim() || "restaurant",
        location: finalLocation,
        openNow: openQuery,
        maxPrice: maxPriceQuery || null,
        maxDistance: maxDistanceQuery || null,
        minRating: minRatingQuery || 4.2,
        latitude: finalLatitude,
        longitude: finalLongitude,
      });
    } catch (err) {
      console.error("Surprise search error:", err);

      document.getElementById("search")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      locationInputRef.current?.focus({
        preventScroll: true,
      });
    } finally {
      setIsRandomPicking(false);
      setIsLocating(false);
    }
  }

  return (
    <section id="search" className="w-full">
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl bg-white p-3 shadow-2xl md:flex md:overflow-hidden md:rounded-xl md:p-0"
      >
        <div className="md:flex-1 md:border-r md:border-neutral-200">
          <label className="mb-1 block px-1 text-xs font-bold uppercase tracking-wide text-neutral-500 md:sr-only">
            Food
          </label>

          <input
            type="text"
            value={foodQuery}
            className="h-12 w-full rounded-2xl bg-neutral-50 px-4 text-base text-neutral-950 outline-none placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-rose-200 md:h-14 md:rounded-none md:bg-white md:px-5 md:focus:ring-0"
            placeholder="Chinese, pizza, coffee..."
            onChange={handleFoodChange}
          />
        </div>

        <div className="relative mt-3 md:mt-0 md:flex-1 md:border-r md:border-neutral-200">
          <label className="mb-1 block px-1 text-xs font-bold uppercase tracking-wide text-neutral-500 md:sr-only">
            Location
          </label>

          <input
            ref={locationInputRef}
            type="text"
            value={locationQuery}
            className="h-12 w-full rounded-2xl bg-neutral-50 px-4 text-base text-neutral-950 outline-none placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-rose-200 sm:pr-36 md:h-14 md:rounded-none md:bg-white md:px-5 md:focus:ring-0"
            placeholder="Location, landmark, or address..."
            onChange={handleLocationChange}
          />

          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={isLocating}
            className={`relative mt-2 inline-flex h-9 w-full cursor-pointer items-center justify-center overflow-hidden rounded-full px-3 text-xs font-bold transition disabled:cursor-not-allowed sm:absolute sm:right-3 sm:top-[34px] sm:mt-0 sm:w-auto md:top-1/2 md:-translate-y-1/2 ${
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
          className="mt-3 h-14 w-full cursor-pointer rounded-2xl bg-rose-600 px-7 text-base font-bold text-white transition hover:bg-rose-700 hover:shadow-lg active:scale-[0.98] md:mt-0 md:h-auto md:w-auto md:rounded-none md:px-8"
        >
          Find
        </button>
      </form>

      {locationError && (
        <div className="mt-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold leading-6 text-rose-800 shadow-sm">
          <div className="flex gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-100 text-xs font-extrabold text-rose-700">
              !
            </span>

            <div>
              <p>{locationError}</p>

              <button
                type="button"
                onClick={() => {
                  setLocationError("");
                  locationInputRef.current?.focus();
                }}
                className="mt-1 text-sm font-extrabold text-rose-700 underline underline-offset-4 hover:text-rose-900"
              >
                Type location instead
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 grid gap-3 lg:grid-cols-[280px_1fr]">
        <button
          type="button"
          onClick={handleSurpriseMe}
          disabled={isRandomPicking}
          className="group relative cursor-pointer overflow-hidden rounded-2xl border border-rose-300 bg-rose-600 p-3 text-left text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-rose-700 hover:shadow-xl active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 sm:p-4"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-lg shadow-sm backdrop-blur sm:h-11 sm:w-11 sm:text-xl">
              🎲
            </div>

            <div>
              <p className="text-sm font-extrabold sm:text-base">
                {isRandomPicking ? "Picking..." : "Random Pick"}
              </p>
              <p className="mt-0.5 text-xs font-medium text-white/85">
                Let QuickPick choose one solid spot.
              </p>
            </div>
          </div>
        </button>

        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-black/20 p-3 backdrop-blur-sm sm:flex sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
          <button
            type="button"
            onClick={handleOpenChange}
            className={`inline-flex h-10 w-full cursor-pointer items-center justify-center gap-x-2 rounded-full border px-3 text-sm font-semibold shadow-sm transition sm:w-auto ${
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
            className={`h-10 w-full cursor-pointer rounded-full border px-3 text-sm font-semibold shadow-sm outline-none transition hover:border-rose-200 hover:bg-rose-50 focus:border-rose-600 focus:ring-4 focus:ring-rose-100 sm:w-auto ${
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
            className={`h-10 w-full cursor-pointer rounded-full border px-3 text-sm font-semibold shadow-sm outline-none transition hover:border-rose-200 hover:bg-rose-50 focus:border-rose-600 focus:ring-4 focus:ring-rose-100 sm:w-auto ${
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
            className={`h-10 w-full cursor-pointer rounded-full border px-3 text-sm font-semibold shadow-sm outline-none transition hover:border-rose-200 hover:bg-rose-50 focus:border-rose-600 focus:ring-4 focus:ring-rose-100 sm:w-auto ${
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
      </div>
    </section>
  );
}
