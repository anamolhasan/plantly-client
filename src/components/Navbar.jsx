import React, { useContext, useState } from "react";
import { FaMoon, FaSignOutAlt, FaSun, FaUser } from "react-icons/fa";
import { Link, Links, NavLink } from "react-router";
import { AuthContext } from "../provider/AuthContext";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const { user, loading, logOut } = useContext(AuthContext);
  if (loading) {
    return <p>Loading navbar...</p>; // Optional: loader
  }
  //  console.log(user?.displayName);
  // console.log(user?.email);

  const handleLogout = () => {
    logOut()
      .then(() => {
        console.log("Logged out");
      })
      .catch((error) => console.error(error));
  };
  return (
    <header className="p-4 dark:bg-gray-100 dark:text-gray-800">
      <div className="container flex justify-between items-center h-16 mx-auto">
        <Link to={"/"} className="text-2xl font-bold font-mono">
          🌿Plantly
        </Link>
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
        <div className="items-center flex-shrink-0 hidden  md:flex">
          <button onClick={() => setToggle(!toggle)}>
            {toggle ? <FaMoon /> : <FaSun />}
          </button>

          <div className="flex-none gap-2 ml-3 items-center flex">
            {user ? (
              <>
                <div className="relative group flex items-center gap-2">
                  {/* প্রোফাইল ছবি অথবা নামের প্রথম অক্ষর */}
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt="profile"
                      className="w-8 h-8 rounded-full cursor-pointer"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gray-400 text-white flex items-center justify-center cursor-pointer">
                      {user.displayName?.charAt(0)}
                    </div>
                  )}

                  {/* হোভার করলে নাম দেখানোর ডিভ */}
                  <span className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                    {user.displayName}
                  </span>
                </div>

                {/* Logout Button with Icon */}
                <button
                  onClick={handleLogout}
                  className="btn btn-sm btn-outline flex items-center gap-1"
                >
                  <FaSignOutAlt /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-sm">
                  Login
                </Link>
                <Link to="/signup" className="btn btn-sm btn-outline">
                  Sign Up
                </Link>
              </>
            )}
          </div>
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
