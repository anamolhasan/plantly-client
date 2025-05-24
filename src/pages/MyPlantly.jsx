import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../provider/AuthContext";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router";

const MyPlantly = () => {
  const { user, loading } = useContext(AuthContext);
  const [myPlant, setMyPlants] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user?.email) {
      fetch(`https://plantly-server-ten.vercel.app/plantly?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => setMyPlants(data));
    }
  }, [user, loading]);

  const handleDelete = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://plantly-server-ten.vercel.app/plantly/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire("Deleted!", "Your plant has been deleted.", "success");
              setMyPlants((prevPlants) =>
                prevPlants.filter((p) => p._id !== _id)
              );
            }
          });
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-gray-100 p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl md:text-2xl font-bold">
          🌿 My Plants ({myPlant.length})
        </h2>
        <Link
          to={"/AddPlantForm"}
          className="md:text-xl font-bold btn bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          🌱 Add New Plants
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {myPlant.map((plant) => (
          <div
            key={plant._id}
            className="border dark:border-gray-700 p-4 rounded-lg shadow-md bg-white dark:bg-gray-800"
          >
            <img
              src={plant.photo}
              alt={plant.name}
              className="w-full h-40 object-cover rounded"
            />
            <h3 className="text-xl font-semibold mt-2">{plant.name}</h3>
            <p>
              <strong>Category:</strong> {plant.category}
            </p>
            <p>
              <strong>Care Level:</strong> {plant.careLevel}
            </p>
            <div className="mt-3 flex justify-between">
              <button
                onClick={() => navigate(`/updatePlantly/${plant._id}`)}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Update
              </button>
              <button
                onClick={() => handleDelete(plant._id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyPlantly;
