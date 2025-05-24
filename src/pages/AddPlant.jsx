import React, { useContext } from "react";
import { AuthContext } from "../provider/AuthContext";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

const AddPlant = () => {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleAddNewPlant = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const addNewPlant = Object.fromEntries(formData);

    addNewPlant.addedTime = new Date().toISOString();

    fetch("https://plantly-server-ten.vercel.app/plantly", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(addNewPlant),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId || data._id) {
          Swal.fire("🌿 সফল!", "নতুন গাছ যোগ হয়েছে!", "success");
          navigate("/myPlantly");
        }
      });
  };

  return (
    <div className="px-4 md:px-24 py-10 bg-white dark:bg-gray-600  text-black  min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-8 text-black">🌱 Add New Plant</h2>

      <form onSubmit={handleAddNewPlant}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/** Each input wrapped with dark support */}
          <fieldset className="bg-base-200 dark:bg-gray-800 border border-base-300 dark:border-gray-700 rounded-box p-4">
            <input
              type="text"
              name="name"
              required
              className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
              placeholder="Plant Name"
            />
          </fieldset>

          <fieldset className="bg-base-200 dark:bg-gray-800 border border-base-300 dark:border-gray-700 rounded-box p-4">
            <input
              type="text"
              name="photo"
              required
              className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
              placeholder="Images URL"
            />
          </fieldset>

          <fieldset className="bg-base-200 dark:bg-gray-800 border border-base-300 dark:border-gray-700 rounded-box p-4">
            <select
              name="category"
              required
              className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
            >
              <option value="">Select Category</option>
              <option value="succulent">Succulent</option>
              <option value="fern">Fern</option>
              <option value="flowering">Flowering</option>
            </select>
          </fieldset>

          <fieldset className="bg-base-200 dark:bg-gray-800 border border-base-300 dark:border-gray-700 rounded-box p-4">
            <select
              name="careLevel"
              required
              className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
            >
              <option value="">Select Care Level</option>
              <option value="easy">Easy</option>
              <option value="moderate">Moderate</option>
              <option value="difficult">Difficult</option>
            </select>
          </fieldset>

          <fieldset className="bg-base-200 dark:bg-gray-800 border border-base-300 dark:border-gray-700 rounded-box p-4">
            <input
              type="text"
              name="wateringFrequency"
              required
              placeholder="Watering Frequency"
              className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
            />
          </fieldset>

          <fieldset className="bg-base-200 dark:bg-gray-800 border border-base-300 dark:border-gray-700 rounded-box p-4">
            <input
              type="text"
              name="healthStatus"
              required
              placeholder="Health Status"
              className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
            />
          </fieldset>
          <fieldset className="bg-base-200 dark:bg-gray-800 border border-base-300 dark:border-gray-700 rounded-box p-4">
           <label className="text-xs dark:text-white " htmlFor="lastWateredDate">Last Watered Date</label>
            <input
              type="date"
              name="lastWateredDate"
              required
 
              className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
            />
          </fieldset>

          <fieldset className="bg-base-200 dark:bg-gray-800 border border-base-300 dark:border-gray-700 rounded-box p-4">
             <label className="text-xs dark:text-white " htmlFor="nextWateringDate">Next Watering Date</label>
            <input
              type="date"
              name="nextWateringDate"
             
              required
              className="input w-full bg-white dark:bg-gray-700 text-black dark:text-white"
            />
          </fieldset>

          <fieldset className="bg-base-200 dark:bg-gray-800 border border-base-300 dark:border-gray-700 rounded-box p-4">
            <input
              type="text"
              name="username"
              defaultValue={user?.displayName}
              readOnly
              className="input w-full bg-gray-100 dark:bg-gray-600 text-black dark:text-white"
            />
          </fieldset>

          <fieldset className="bg-base-200 dark:bg-gray-800 border border-base-300 dark:border-gray-700 rounded-box p-4">
            <input
              type="email"
              name="email"
              defaultValue={user?.email}
              readOnly
              className="input w-full bg-gray-100 dark:bg-gray-600 text-black dark:text-white"
            />
          </fieldset>
        </div>

        <textarea
          name="description"
          placeholder="Description"
          rows="3"
          className="w-full bg-white dark:bg-gray-700 text-black dark:text-white border border-gray-300 dark:border-gray-600 p-4 rounded mb-6"
        />

        <button
          type="submit"
          className="w-full bg-green-600 dark:bg-green-700 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
        >
          Add Plant
        </button>
      </form>
    </div>
  );
};

export default AddPlant;
