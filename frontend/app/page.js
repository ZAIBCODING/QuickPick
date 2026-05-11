"use client";

import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import RestaurantCard from "@/components/RestaurantCard";

export default function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(searchData) {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://localhost:8000/api/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(searchData),
      });

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data = await response.json();
      console.log("Backend data:", data);
      setRestaurants(data);
    } catch (err) {
      setError("Something went wrong while searching.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-neutral-50">
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-medium text-emerald-600">
            Global Food Finder
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-neutral-950 sm:text-6xl">
            Pick your preferred food spot Quick
          </h1>

          <p className="mt-5 text-lg text-neutral-600">
            Search by area, cuisine, or mood and get a small list of nearby
            restaurants instead of scrolling endlessly.
          </p>
        </div>

        <div className="mt-10">
          <SearchBar onSearch={handleSearch} />

          {loading && <p>Loading restaurants...</p>}

          {error && <p>{error}</p>}

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {restaurants.map((restaurant, index) => (
              <RestaurantCard key={index} restaurant={restaurant} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
