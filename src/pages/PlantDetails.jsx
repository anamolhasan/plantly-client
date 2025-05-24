import { useContext } from "react";
import { Link, Navigate, useLoaderData  } from "react-router";
import { AuthContext } from "../provider/AuthContext";

const PlantDetails = () => {
  const plant = useLoaderData();
  const { user } = useContext(AuthContext);
 
  console.log(plant);

  const {
    _id,
    name,
    photo,
    category,
    careLevel,
    wateringFrequency,
    healthStatus,
    lastWateredDate,
    nextWateringDate,
    description,
    username,
    email,
  } = plant;
  console.log(email);
  return (
    <>
      {user?.email === plant.email ? <div className="pb-20 pt-5">
      <h2 className="text-center text-4xl font-bold dark:text-white">
        Plant Details info
      </h2>
      <div className="max-w-4xl mx-auto mt-10 p-6 rounded-2xl shadow-lg bg-white dark:bg-gray-700 transition-colors duration-300">
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={photo}
            alt={name}
            className="w-full md:w-64 h-64 object-cover rounded-xl border shadow-md"
          />

          <div className="flex-1 space-y-6 text-gray-800 dark:text-gray-200">
            <h2 className="text-3xl font-bold text-green-700 dark:text-green-400">
              {name}
            </h2>
            {/* -------------- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <p>
                <span className="font-semibold">🌿 Category:</span> {category}
              </p>
              <p>
                <span className="font-semibold">🎯 Care Level:</span>{" "}
                {careLevel}
              </p>
              <p>
                <span className="font-semibold">💧 Watering:</span>{" "}
                {wateringFrequency}
              </p>
              <p>
                <span className="font-semibold">🩺 Health Status:</span>{" "}
                {healthStatus}
              </p>
              <p>
                <span className="font-semibold">🕓 Last Watered:</span>{" "}
                {lastWateredDate}
              </p>
              <p>
                <span className="font-semibold">📅 Next Watering:</span>{" "}
                {nextWateringDate}
              </p>
              <p>
                <span className="font-semibold">👤 Owner:</span> {username}
              </p>
              <p>
                <span className="font-semibold">📧 Email:</span> {email}
              </p>
            </div>
            {/* -------------------- */}
            <div className="flex justify-between  w-full ">
              <Link
                className="btn bg-green-700 hover:bg-green-500 mt-3"
                to={"/allPlantly"}
              >
                Go to All Plant
              </Link>
              <div>
                <Link
                  className="btn bg-green-700 hover:bg-green-500 mt-3"
                  to={
                    user?.email === plant.email
                      ? `/updatePlantly/${plant._id}`
                      : "/login"
                  }
                >
                  Go to Update Plant
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div>
          <p className="dark:text-white my-4">Plant Description :</p>
          <p className="text-gray-600 dark:text-gray-300 p-3 mb-5 h-44 border rounded-2xl">
            {description}
          </p>
        </div>
      </div>
    </div> : <Navigate to={'/login'}/> }
    </>
  );
};

export default PlantDetails;
