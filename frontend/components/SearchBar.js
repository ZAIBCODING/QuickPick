"use client";

import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [foodQuery, setFoodQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");

  function handleFoodChange(event) {
    // updates foodQuery value

    setFoodQuery(event.target.value);
  }

  function handleLocationChange(event) {
    // updates locationQuery value

    setLocationQuery(event.target.value);
  }

  function handleSubmit(event) {
    // handles submition of food/cuisine query and location query

    event.preventDefault();
    console.log("Food:", foodQuery);
    console.log("Location:", locationQuery);

    // clean up data
    const searchData = {
      food: foodQuery.trim(),
      location: locationQuery.trim(),
    };

    // check if both inputs entered
    if (!searchData.food || !searchData.location) {
      console.log("Please enter both food and location.");
      return;
    }

    // if yes -> ready for searching
    console.log("Ready to search:", searchData);
  }

  function useUserLocation() {
    // To be implemented later
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <p className="font-bold">Enter Food</p>
        <input
          type="text"
          className="border border-gray-300 rounded-md p-2"
          placeholder="Enter Cuisine, Mood, Food, etc"
          onChange={handleFoodChange}
        ></input>
        <p className="font-bold">Enter Location</p>
        <input
          type="text"
          className="border border-gray-300 rounded-md p-2"
          placeholder="Enter location, landmark, neighborhood, etc"
          onChange={handleLocationChange}
        ></input>
        <button type="submit">Find Food</button>
      </form>
    </div>
  );
}
