import React, { useContext, useState } from "react";
import { FaBars, FaSignOutAlt } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../provider/AuthContext";
import ThemeToggle from "./ThemeToggle";
import { Tooltip } from "react-tooltip";
import Swal from "sweetalert2";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
  Swal.fire({
    title: 'Are you sure?',
    text: 'Do you really want to log out?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, log out!',
  }).then((result) => {
    if (result.isConfirmed) {
      logOut()
        .then(() => {
          Swal.fire('Logged out!', 'You have been successfully logged out.', 'success');
        })
        .catch((error) => {
          console.error(error);
          Swal.fire('Error!', 'Something went wrong while logging out!', 'error');
        });
    }
  });
};
  return (
    <header className="sticky top-0 z-50 p-4 bg-white dark:bg-gray-900 dark:text-white shadow-md">
      <div className="container flex justify-between items-center h-16 mx-auto">
        <Link to={"/"} 
        data-tooltip-id="logo-tooltip"
        data-tooltip-content="homepage"
        className="text-2xl font-bold font-mono">
          🌿Plantly

        </Link>

        {/* Desktop Menu */}
        <ul className="items-stretch hidden space-x-5 md:flex">
          <li>
            <NavLink
             data-tooltip-id="logo-tooltip"
        data-tooltip-content="homepage"
             className="hover:text-green-600" to="/">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink 
             data-tooltip-id="logo-tooltip"
        data-tooltip-content="AddPlantly"
            className="hover:text-green-600" to="/AddPlantForm">
              AddPlantly
            </NavLink>
          </li>
          <li>
            <NavLink
            data-tooltip-id="logo-tooltip"
        data-tooltip-content="My Plantly"
             className="hover:text-green-600" to="/myPlantly">
              My Plantly
            </NavLink>
          </li>
          <li>
            <NavLink
             data-tooltip-id="logo-tooltip"
        data-tooltip-content="All Plantly"
             className="hover:text-green-600" to="/allPlantly">
              All Plantly
            </NavLink>
          </li>
        </ul>

        {/* Desktop Right Side */}
        <div className="items-center flex-shrink-0 hidden md:flex">
          <ThemeToggle />
          <div className="flex-none gap-2 ml-3 items-center flex">
            {user ? (
              <>
                <div className="relative group flex items-center gap-2">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt="profile"
                      className="w-8 h-8 rounded-full"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gray-400 text-white flex items-center justify-center">
                      {user.displayName?.charAt(0)}
                    </div>
                  )}
                  <span className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                    {user.displayName}
                  </span>
                </div>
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
                <Link to="/register" className="btn btn-sm btn-outline">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 md:hidden"
        >
          {isMenuOpen ? (
            <IoCloseSharp className="text-3xl font-bold" />
          ) : (
            <FaBars className="text-2xl" />
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-800 px-4 py-3 space-y-2 shadow-lg">
          <NavLink
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="block hover:text-green-600"
            to="/"
          >
            Home
          </NavLink>
          <NavLink
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="block hover:text-green-600"
            to="/AddPlantForm"
          >
            AddPlantly
          </NavLink>
          <NavLink
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="block hover:text-green-600"
            to="/myPlantly"
          >
            My Plantly
          </NavLink>
          <NavLink
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="block hover:text-green-600"
            to="/allPlantly"
          >
            All Plantly
          </NavLink>

          <div className="border-t border-gray-300 dark:border-gray-600 pt-2">
            <ThemeToggle />
            {user ? (
              <>
                <div className="flex items-center gap-2 mt-2">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt="profile"
                      className="w-8 h-8 rounded-full"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gray-400 text-white flex items-center justify-center">
                      {user.displayName?.charAt(0)}
                    </div>
                  )}
                  <span>{user.displayName}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="btn btn-sm btn-outline mt-2"
                >
                  <FaSignOutAlt className="inline mr-1" /> Logout
                </button>
              </>
            ) : (
              <div className="mt-2 flex gap-2">
                <Link
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  to="/login"
                  className="btn btn-sm"
                >
                  Login
                </Link>
                <Link
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  to="/register"
                  className="btn btn-sm btn-outline"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
      <Tooltip id="logo-tooltip" place="bottom" className="z-50 bg-green-700 text-white px-3 py-1 rounded shadow-lg"/>
    </header>
  );
};

export default Navbar;
