import React, { useContext, useState } from "react";
import { FaMoon, FaSun, FaUser } from "react-icons/fa";
import { Link, Links, NavLink } from "react-router";
import { AuthContext } from "../provider/AuthContext";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const {user, loading} = useContext(AuthContext)
   if (loading) {
    return <p>Loading navbar...</p>; // Optional: loader
  }
 console.log(user?.displayName);
console.log(user?.email);

  return (
    <header className="p-4 dark:bg-gray-100 dark:text-gray-800">
      <div className="container flex justify-between items-center h-16 mx-auto">
        <Link className="text-2xl font-bold font-mono">🌿Plantly</Link>
        <ul className="items-stretch hidden space-x-5 md:flex">
          <li className="">
            <NavLink className="hover:text-red-700" to={"/"}>
              Home
            </NavLink>
          </li>

          <li className="">
            <NavLink className="hover:text-red-700" to={"/AddPlantForm"}>
              AddPlantly
            </NavLink>
          </li>
          <li className="">
            <NavLink className="hover:text-red-700" to={"/myPlantly"}>
              My Plantly
            </NavLink>
          </li>
          <li className="">
            <NavLink className="hover:text-red-700" to={"/allPlantly"}>
              All Plantly
            </NavLink>
          </li>
        </ul>
        <div className="items-center flex-shrink-0 hidden md:flex">
          <button onClick={() => setToggle(!toggle)}>
            {toggle ? <FaMoon /> : <FaSun />}
          </button>
           
          <Link to={"/login"} className="self-center px-8 py-3 rounded">
            Sign in
            <FaUser />
          </Link>
          <Link
            to={"/register"}
            className="self-center px-8 py-3 font-semibold rounded dark:bg-violet-600 dark:text-gray-50"
          >
            Sign up
          </Link>
        </div>
        <button className="p-4 md:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-6 h-6 dark:text-gray-800"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            ></path>
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
