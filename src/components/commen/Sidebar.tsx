import { useEffect, useState } from "react";
import logo from "../../assets/logo.webp";
import {
  FaBuilding,
  FaHome,
  FaLessThan,
  FaUser,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { MdOutlineReport } from "react-icons/md";
import { FiLogIn, FiSettings } from "react-icons/fi";
import { IoMoon, IoSunny } from "react-icons/io5";
import { BiLogOut } from "react-icons/bi";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const navigation = [
    {
      name: "Dashboard",
      icon: <FaHome />,
      path: "/",
    },
    {
      name: "Owners",
      icon: <FaUser />,
      path: "/owners",
    },
    {
      name: "Properties",
      icon: <FaBuilding />,
      path: "/properties",
    },
    {
      name: "Request Building",
      icon: <FaBuilding />,
      path: "/request-building",
    },
    { name: "Reports", icon: <MdOutlineReport />, path: "/reports" },
    { name: "Settings", icon: <FiSettings />, path: "/settings" }
  ];
  const [dark, setDark] = useState(
    () => localStorage.getItem("theme") === "dark"
  );
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  // Apply theme to <html>
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  const darkModeHandler = () => {
    setDark(!dark);
    document.body.classList.toggle("dark");
  };

  return (
    <aside
      className={`flex flex-col justify-between relative duration-700 bg-tertiary-100 dark:bg-gray-800 min-h-screen p-6
        ${isOpen ? "w-56 lg:w-80" : "w-20"} 
      `}
    >
      {/* Toggle Button */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="absolute top-1/2 -right-4 md:-right-6 -translate-y-1/2 cursor-pointer 
                   w-10 h-10 md:w-12 md:h-12 bg-primary-500 rounded-full text-white 
                   flex items-center justify-center shadow-lg hover:bg-primary-600 
                   transition-colors"
      >
        <FaLessThan
          className={`text-lg md:text-2xl duration-500 transform ${
            isOpen ? "rotate-0" : "rotate-180"
          }`}
        />
      </div>

      {/* Upper Part */}
      <div className="flex flex-col items-center gap-4">
        <div className="logo">
          <img
            src={logo}
            alt="logo"
            className={`object-contain transition-all duration-700 ${
              isOpen ? "h-20 lg:h-24" : "h-0 opacity-0"
            }`}
          />
        </div>
        <hr
          className={`h-px bg-gray-300 dark:bg-gray-600 w-full ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* Theme Toggle */}
      <div className="mt-8">
        <button
          onClick={darkModeHandler}
          className={`flex items-center gap-3 w-full rounded-lg ${
            isOpen ? "p-3" : "p-1"
          } 
                     text-primary-500 dark:text-primary-100 
                     hover:bg-primary-100/10 dark:hover:bg-primary-100/10 
                     transition-colors`}
        >
          {dark ? (
            <>
              <IoSunny className="text-2xl lg:text-3xl" />
              <span
                className={`text-sm lg:text-base transition-opacity duration-300 ${
                  isOpen ? "opacity-100 delay-200" : "opacity-0 hidden"
                }`}
              >
                Light Mode
              </span>
            </>
          ) : (
            <div className="group dark:text-primary-100 flex items-center gap-3  w-full cursor-pointer py-3">
              <IoMoon className="text-2xl lg:text-3xl group-hover:text-primary-900" />
              <span
                className={`text-sm lg:text-base transition-opacity duration-300 group-hover:text-primary-900 ${
                  isOpen ? "opacity-100 delay-200" : "opacity-0 hidden"
                }`}
              >
                Dark Mode
              </span>
            </div>
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col mt-8 gap-2 flex-grow">
        {navigation.map((item, index) => (
          <Link
            to={item.path}
            key={index}
            className="flex items-center gap-3 p-3 rounded-lg 
                       text-primary-500 dark:text-primary-100 
                       hover:text-primary-900 dark:hover:text-white 
                       hover:bg-primary-100/10 dark:hover:bg-primary-100/10 
                       transition-colors"
          >
            <span className="text-2xl lg:text-3xl">{item.icon}</span>
            <span
              className={`text-sm lg:text-base transition-opacity duration-300 ${
                isOpen ? "opacity-100 delay-200" : "opacity-0 hidden"
              }`}
            >
              {item.name}
            </span>
          </Link>
        ))}
      </nav>

      {/* Logout */}
      {token ? (
        <button
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/login");
          }}
          className={`cursor-pointer mt-auto flex items-center justify-between gap-3 rounded-lg 
          text-white font-medium hover:bg-red-500/10 
          transition-colors ${isOpen ? "p-3" : "p-1"}
        `}
        >
          <BiLogOut className="text-2xl lg:text-3xl" />
          <span className="text-sm lg:text-base transition-opacity duration-300">
            Logout
          </span>
        </button>
      ) : (
        <button
          className={`text-primary-800 hover:text-white bg-primary-300 cursor-pointer mt-auto flex items-center justify-between gap-3 rounded-lg 
                font-medium hover:bg-primary-500/40 
                transition-colors ${isOpen ? "p-3" : "p-1"}`}
          onClick={() => navigate("/login")}
        >
          <span
            className={` text-sm lg:text-base transition-opacity duration-300 ${
              isOpen ? "opacity-100 delay-200" : "opacity-0 hidden"
            }`}
          >
            Login
          </span>
          <FiLogIn className="text-2xl lg:text-3xl " />
        </button>
      )}
    </aside>
  );
};

export default Sidebar;
