import React from "react";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";

const UpdatePlantly = () => {
  const {
    careLevel,
    category,
    description,
    email,
    healthStatus,
    lastWateredDate,
    name,
    nextWateringDate,
    photo,
    username,
    wateringFrequency,
    _id,
  } = useLoaderData();
  // careLevel, category, description, email, healthStatus, lastWateredDate, name, nextWateringDate,  photo, username, wateringFrequency, _id
  // console.log(plant)
  const navigate = useNavigate();

  const handleUpdatePlant = (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const updatedPlant = Object.fromEntries(formData.entries());
    console.log(updatedPlant);

    fetch(`https://plantly-server-ten.vercel.app/plantly/${_id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedPlant),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount > 0) {
          Swal.fire({
            position: "top-center",
            icon: "success",
            title: "Your work has been saved",
            showConfirmButton: false,
            timer: 1500,
          });
          navigate("/myPlantly");
        } else {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "❌ Update failed.",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  };

  return (
    <div className="px-4 md:px-24 py-10 bg-white dark:bg-gray-600 text-black min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-8 text-black dark:text-white">
        🌿 Update Plant Info
      </h2>

      <form onSubmit={handleUpdatePlant}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Image */}
          <input
            type="text"
            name="photo"
            defaultValue={photo}
            className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
            placeholder="Image URL"
          />

          {/* Plant Name */}
          <input
            type="text"
            name="name"
            defaultValue={name}
            className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
            placeholder="Plant Name"
          />

          {/* Category */}
          <select
            name="category"
            defaultValue={category}
            className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
          >
            <option value="">Select Category</option>
            <option value="succulent">Succulent</option>
            <option value="fern">Fern</option>
            <option value="flowering">Flowering</option>
          </select>

          {/* Care Level */}
          <select
            name="careLevel"
            defaultValue={careLevel}
            className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
          >
            <option value="">Select Care Level</option>
            <option value="easy">Easy</option>
            <option value="moderate">Moderate</option>
            <option value="difficult">Difficult</option>
          </select>

          {/* Watering Frequency */}
          <input
            type="text"
            name="wateringFrequency"
            defaultValue={wateringFrequency}
            className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
            placeholder="Watering Frequency (e.g., every 3 days)"
          />

          {/* Health Status */}
          <input
            type="text"
            name="healthStatus"
            defaultValue={healthStatus}
            className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
            placeholder="Health Status"
          />

          {/* Last Watered Date */}
          <input
            type="date"
            name="lastWateredDate"
            defaultValue={lastWateredDate}
            className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
          />

          {/* Next Watering Date */}
          <input
            type="date"
            name="nextWateringDate"
            defaultValue={nextWateringDate}
            className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
          />

          {/* User Name */}
          <input
            type="text"
            name="userName"
            defaultValue={username}
            readOnly
            className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
          />

          {/* User Email */}
          <input
            type="email"
            name="email"
            defaultValue={email}
            readOnly
            className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
          />
        </div>

        {/* Description */}
        <textarea
          name="description"
          defaultValue={description}
          rows="4"
          className="w-full bg-white dark:bg-gray-700 text-black dark:text-white border border-gray-300 dark:border-gray-600 p-4 rounded mb-6"
          placeholder="Plant Description"
        ></textarea>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-black dark:bg-green-700 hover:bg-green-500 text-white py-3 rounded-lg font-semibold"
        >
          Update Plant
        </button>
      </form>
    </div>
  );
};

export default UpdatePlantly;
