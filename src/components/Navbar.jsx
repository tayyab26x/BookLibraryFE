// src/components/Navbar.jsx
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { BookOpen, Menu, X, ChevronDown } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/books" className="flex items-center gap-2">
          <BookOpen className="text-indigo-600 w-7 h-7" />
          <span className="font-bold text-xl text-gray-800">Book Library</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          {["/books", "/membership", "/loans"].map((path) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `font-medium transition ${
                  isActive ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"
                }`
              }
            >
              {path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
            </NavLink>
          ))}

          <div className="relative">
            <button
              onClick={toggleDropdown}
              className="flex items-center gap-1 text-gray-700 hover:text-indigo-600 font-medium transition"
            >
              Account
              <ChevronDown className="w-4 h-4" />
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white border rounded-md shadow-lg">
                <Link
                  to="/login"
                  className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>

        <button className="md:hidden text-gray-700" onClick={toggleMenu}>
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-md rounded-b-lg z-50">
          <div className="flex flex-col p-4 space-y-2">
            {["/books", "/membership", "/loans"].map((path) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `transition ${isActive ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"}`
                }
                onClick={() => setMenuOpen(false)}
              >
                {path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
              </NavLink>
            ))}
            <hr className="my-2" />
            <Link
              to="/login"
              className="text-gray-700 hover:text-indigo-600"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="text-gray-700 hover:text-indigo-600"
              onClick={() => setMenuOpen(false)}
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
