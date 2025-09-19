// src/components/Navbar.jsx
import { Link, useLocation } from "react-router-dom";

import ProfileIcon from "../pages/ProfileIcon"; // ✅ correct import
import { useState, useEffect } from "react";

const Navbar = () => {
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login state
  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };

    checkLogin(); // check on mount & location change

    window.addEventListener("storage", checkLogin); // listen to storage events

    return () => window.removeEventListener("storage", checkLogin);
  }, [location]);

  const navItems = [
    { name: "Login", path: "/login" },
    { name: "Signup", path: "/signup" },
  ];

  return (

    <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-bold text-white hover:text-yellow-300 transition"
      >
        Resume Bulder
      </Link>

      <div className="flex items-center space-x-6">
        {navItems
          .filter((item) => !(isLoggedIn && (item.name === "Login" || item.name === "Signup")))
          .map((item,) => (

            <Link
              to={item.path}
              className="text-white font-medium hover:text-yellow-300 transition"
            >
              {item.name}
            </Link>

          ))}

        {/* ✅ Only show ProfileIcon when logged in */}
        {isLoggedIn && <ProfileIcon />}
      </div>
    </div>

  );
};

export default Navbar;
