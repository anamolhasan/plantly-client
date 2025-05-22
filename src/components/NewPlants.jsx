import { format } from "date-fns";
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router"; // ✅ ঠিক path
import { AuthContext } from "../provider/AuthContext";

const NewPlants = () => {
  const [plants, setPlants] = useState([]);
  const { user } = useContext(AuthContext);
  console.log(user);
  console.log(user?.creationTime);

  useEffect(() => {
    fetch("http://localhost:3000/plantly")
      .then((res) => res.json())
      .then((data) => {
        const recent = data.slice(-6).reverse(); // ✅ লাস্ট ৬টা নতুন গাছ
        setPlants(recent);
      });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 my-10">
      <h2 className="text-3xl font-bold mb-6 text-center">🌱 New Plants</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plants.map((plant) => (
          <div
            key={plant._id}
            className="card bg-base-100 shadow-md rounded-xl p-4 border"
          >
            <img
              src={plant.photo}
              alt={plant.name}
              className="w-full h-40 object-cover rounded"
            />
            <h3 className="text-xl font-semibold mt-3">{plant.name}</h3>
            <p className="text-sm text-gray-500 mb-1">{plant.category}</p>

            {/* ✅ Added Date */}
            <p className="text-xs text-gray-400 italic">
              Added on:{" "}
              {plant.addedTime
                ? format(new Date(plant.addedTime), "PPpp")
                : "Unknown"}
            </p>

            <Link
              to={`/allPlantlyDetails/${plant._id}`}
              className="btn btn-sm btn-outline mt-2"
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
