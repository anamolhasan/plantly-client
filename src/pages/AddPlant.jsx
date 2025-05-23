import React, { useContext } from "react";
import { AuthContext } from "../provider/AuthContext";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

const AddPlant = () => {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate()
  // if (loading) {
  //   return <p>Loading navbar...</p>; 
  // }
  // console.log(user?.email);

  const handleAddNewPlant = (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const addNewPlant = Object.fromEntries(formData);

    // ✅ Add addedTime (ISO format)
  addNewPlant.addedTime = new Date().toISOString();
  
    console.log(addNewPlant);

    fetch("http://localhost:3000/plantly", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(addNewPlant),
    })
      .then((res) => res.json())
       .then((data) => {
        if (data.insertedId || data._id) {
          // ✅ সফল মেসেজ দেখানো হচ্ছে
          Swal.fire("🌿 সফল!", "নতুন গাছ যোগ হয়েছে!", "success");
          navigate("/myPlantly"); // 👉 স্বয়ংক্রিয়ভাবে /myPlantly রাউটে চলে যাবে
        }
      });
  };
  return (
    <div className="px-24">
      <h2 className="text-2xl font-bold text-center my-5">Add New Plant</h2>
      <form onSubmit={handleAddNewPlant}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
            {/* <label className="label">Plant Name</label> */}
            <input
              type="text"
              name="name"
              required
              className="input w-full"
              placeholder="Plant Name"
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
            {/* <label className="label">Images URL</label> */}
            <input
              type="text"
              name="photo"
                required
              className="input w-full"
              placeholder="Images URL"
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
            {/* <label className="label">Page title</label> */}
            <select name="category"   required className="input w-full">
              <option value="">Select Category</option>
              <option value="succulent">Succulent</option>
              <option value="fern">Fern</option>
              <option value="flowering">Flowering</option>
            </select>
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
            {/* <label className="label">Page title</label> */}
            <select name="careLevel"   required className="input w-full">
              <option value="">Select Care Level</option>
              <option value="easy">Easy</option>
              <option value="moderate">Moderate</option>
              <option value="difficult">Difficult</option>
            </select>
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
            <input
              type="text"
              name="wateringFrequency"
                required
              placeholder="Watering Frequency (e.g., every 3 days)"
              className="input w-full"
            />
          </fieldset>

          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
            <input
              type="text"
              name="healthStatus"
                required
              placeholder="Health Status"
              className="input w-full"
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
            <input
              type="date"
                required
              name="lastWateredDate"
              className="input w-full"
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
            <input
              type="date"
                required
              name="nextWateringDate"
              className="input w-full"
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
            <input
              type="text"
              name="username"
              defaultValue={user?.displayName}
              readOnly
              className="input input-bordered w-full"
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
            <input
              type="email"
              name="email"
              defaultValue={user?.email}
              readOnly
              className="input input-bordered w-full"
            />
          </fieldset>
        </div>
        <textarea
          name="description"
          placeholder="Description"
          rows="3"
          className="border border-gray-300 p-2 rounded w-full mb-6 "
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold mb-6"
        >
          Add Plant
        </button>
      </form>
    </div>
  );
};

export default AddPlant;
