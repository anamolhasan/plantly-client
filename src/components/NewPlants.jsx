import { format } from "date-fns";
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router"; // Ensure this path is correct for your router
import { AuthContext } from "../provider/AuthContext";

const NewPlants = () => {
  const [plants, setPlants] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetch("http://localhost:3000/plantly")
      .then((res) => res.json())
      .then((data) => {
        const recent = data.slice(-6).reverse(); // Last 6 added plants
        setPlants(recent);
      });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 my-10">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-white">
        🌱 New Plants
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plants.map((plant) => (
          <div
            key={plant._id}
            className="card bg-base-100 dark:bg-gray-800 dark:text-white shadow-md rounded-xl p-4 border dark:border-gray-700"
          >
            <img
              src={plant.photo}
              alt={plant.name}
              className="w-full h-40 object-cover rounded"
            />
            <h3 className="text-xl font-semibold mt-3">{plant.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-300 mb-1">
              {plant.category}
            </p>

            <p className="text-xs text-gray-400 dark:text-gray-400 italic">
              Added on:{" "}
              {plant.addedTime
                ? format(new Date(plant.addedTime), "PPpp")
                : "Unknown"}
            </p>

            <Link
              to={`/allPlantlyDetails/${plant._id}`}
              className="btn btn-sm btn-outline dark:border-gray-500 dark:text-white mt-2"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewPlants;
