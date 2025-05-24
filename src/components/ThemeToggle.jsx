import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { FaMoon, FaSun } from "react-icons/fa";
import { Tooltip } from 'react-tooltip';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <>
      <button
        onClick={toggleTheme}
        data-tooltip-id="theme-tooltip"
        data-tooltip-content={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
        className="p-2 rounded-full bg-gray-300 dark:bg-gray-700 text-black dark:text-white"
      >
        {theme === "dark" ? <FaSun /> : <FaMoon />}
      </button>

      <Tooltip id="theme-tooltip" place="bottom" />
    </>
  );
};

export default ThemeToggle;
