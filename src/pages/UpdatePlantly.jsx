import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLoaderData } from "react-router";
import Swal from "sweetalert2";

const UpdatePlantly = () => {
    const plants = useLoaderData()
  const { id } = useParams();
  const navigate = useNavigate();
  const [plant, setPlant] = useState(plants);

  useEffect(() => {
    fetch(`http://localhost:3000/plantly/${id}`)
      .then((res) => res.json())
      .then((data) => setPlant(data));
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const updatedPlant = {
      name: form.name.value,
      category: form.category.value,
      wateringFrequency: form.wateringFrequency.value,
      photo: form.photo.value,
    };

    fetch(`http://localhost:3000/plantly/${id}`, {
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
            icon: "success",
            title: "Updated!",
            text: "Plantly info updated successfully!",
          });
          navigate("/myPlantly");
        }
      });
  };

  if (!plant) return <p className="text-center">Loading...</p>;

  return (
    <div className="max-w-xl mx-auto my-10 p-6 bg-white dark:bg-gray-900 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Update Plantly</h2>
      <form onSubmit={handleUpdate} className="space-y-4">
        <input
          type="text"
          name="name"
          defaultValue={plant.name}
          className="input input-bordered w-full"
          placeholder="Plant Name"
          required
        />
        <input
          type="text"
          name="category"
          defaultValue={plant.category}
          className="input input-bordered w-full"
          placeholder="Category"
        />
        <input
          type="number"
          name="wateringFrequency"
          defaultValue={plant.wateringFrequency}
          className="input input-bordered w-full"
          placeholder="Watering Frequency (days)"
        />
        <input
          type="text"
          name="photo"
          defaultValue={plant.photo}
          className="input input-bordered w-full"
          placeholder="Photo URL"
        />
        <button type="submit" className="btn btn-success w-full">
          Update Plant
        </button>
      </form>
    </div>
  );
};

export default UpdatePlantly;
