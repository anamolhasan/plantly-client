import { addDays, format } from "date-fns";
import React, { useState } from "react";
import { Link, useLoaderData } from "react-router";

const AllPlantly = () => {
  const initialPlantly = useLoaderData();
  const [plantly, setPlantly] = useState(initialPlantly);
  console.log(plantly);
  

  return (
    <div>
      <h2 className="text-xl font-bold py-5">All Plantly</h2>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>No</th>
              <th>Plant Name</th>
              <th>User email</th>
              <th>Category</th>
              <th>watering frequency</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {plantly.map((plant, index) => (
              <tr key={plant._id}>
                <th>{index +1}</th>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={plant.photo}
                          alt="Avatar Tailwind CSS Component"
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
                  {plant.wateringFrequency
                    ? format(
                        addDays(new Date(), parseInt(plant.wateringFrequency)),
                        "PPP"
                      )
                    : "N/A"}
                </td>
                <th>
                 <Link to={`/allPlantlyDetails/${plant._id}`}>
                     <button
                    
                    className="btn btn-ghost btn-xs"
                  >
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
