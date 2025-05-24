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
  <div className="mb-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
    <label className="font-medium dark:text-white">Sort by:</label>
    <select
      className="select select-bordered w-full sm:w-fit dark:bg-gray-800 dark:text-white"
      value={sortBy}
      onChange={(e) => handleSort(e.target.value)}
    >
      <option value="">-- Select --</option>
      <option value="watering">Next Watering Date</option>
      <option value="careLevel">Care Level</option>
    </select>
  </div>

  {/* 🌐 Responsive Table */}
  <div className="overflow-x-auto">
    <table className="min-w-full text-sm text-left text-gray-800 dark:text-white">
      <thead className="text-xs uppercase bg-gray-300 dark:bg-gray-600">
        <tr>
          <th className="px-3 py-2">No</th>
          <th className="px-3 py-2">Plant Name</th>
          <th className="px-3 py-2 hidden md:table-cell">User Email</th>
          <th className="px-3 py-2">Category</th>
          <th className="px-3 py-2 hidden sm:table-cell">Watering</th>
          <th className="px-3 py-2">Details</th>
        </tr>
      </thead>
      <tbody className="bg-white dark:bg-gray-900">
        {plantly.map((plant, index) => (
          <tr key={plant._id} className="border-b hover:bg-gray-100 dark:hover:bg-gray-800">
            <td className="px-3 py-3">{index + 1}</td>
            <td className="px-3 py-3">
              <div className="flex items-center gap-3">
                <div className="avatar">
                  <div className="mask mask-squircle w-10 h-10">
                    <img src={plant.photo} alt="Plant" className="object-cover" />
                  </div>
                </div>
                <div>
                  <div className="font-semibold">{plant.name}</div>
                </div>
              </div>
            </td>
            <td className="px-3 py-3 hidden md:table-cell">{plant.email}</td>
            <td className="px-3 py-3">{plant.category}</td>
            <td className="px-3 py-3 hidden sm:table-cell">
              {plant.wateringFrequency}
            </td>
            <td className="px-3 py-3">
              <Link to={`/plantlyDetails/${plant._id}`}>
                <button className="btn btn-sm btn-outline hover:bg-green-200 dark:hover:bg-green-800">
                  View
                </button>
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

  );
};

export default AllPlantly;
