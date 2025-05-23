import { addDays, format } from "date-fns";
import React, { useState } from "react";
import { Link, useLoaderData } from "react-router";

const AllPlantly = () => {
  const initialPlantly = useLoaderData();
  const [plantly, setPlantly] = useState(initialPlantly);
  const [sortBy, setSortBy] = useState("");

  // 🌿 সোর্ট ফাংশন
  const handleSort = (criteria) => {
    setSortBy(criteria);
    let sorted = [...plantly];

    if (criteria === "watering") {
      sorted.sort((a, b) => {
        const dateA = addDays(new Date(), parseInt(a.wateringFrequency || 0));
        const dateB = addDays(new Date(), parseInt(b.wateringFrequency || 0));
        return dateA - dateB;
      });
    } else if (criteria === "careLevel") {
      sorted.sort((a, b) => a.careLevel.localeCompare(b.careLevel));
    }

    setPlantly(sorted);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold py-5 text-gray-800 dark:text-white">
        All Plantly
      </h2>

      {/* 🔽 Sort Dropdown */}
      <div className="mb-4 flex items-center gap-4">
        <label className="font-medium dark:text-white">Sort by:</label>
        <select
          className="select select-bordered w-fit dark:bg-gray-800 dark:text-white"
          value={sortBy}
          onChange={(e) => handleSort(e.target.value)}
        >
          <option value="">-- Select --</option>
          <option value="watering">Next Watering Date</option>
          <option value="careLevel">Care Level</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="table text-gray-800 dark:text-white">
          <thead className="bg-gray-300 dark:bg-gray-600 dark:text-white">
            <tr>
              <th>No</th>
              <th>Plant Name</th>
              <th>User Email</th>
              <th>Category</th>
              <th>Watering Date</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900">
            {plantly.map((plant, index) => (
              <tr key={plant._id} className="hover:bg-gray-100 dark:hover:bg-gray-800">
                <th>{index + 1}</th>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={plant.photo}
                          alt="Plant"
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{plant.name}</div>
                    </div>
                  </div>
                </td>
                <td>{plant.email}</td>
                <td>{plant.category}</td>
                <td>
                  {plant.wateringFrequency}
                </td>
                <th>
                  <Link to={`/allPlantlyDetails/${plant._id}`}>
                    <button className="btn btn-ghost btn-xs dark:text-white hover:text-black">
                      View Details
                    </button>
                  </Link>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllPlantly;
