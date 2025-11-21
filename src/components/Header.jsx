import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="flex items-center justify-between p-3 bg-amber-500">
      <div className="text-amber-50 font-bold text-lg">LOGO</div>

      <ul className="flex items-center gap-8 text-amber-50">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "text-cyan-400" : "")}
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "text-cyan-400" : "")}
          >
            About
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/blogs"
            className={({ isActive }) => (isActive ? "text-cyan-400" : "")}
          >
            Blog
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "text-cyan-400" : "")}
          >
            Contact
          </NavLink>
        </li>
      </ul>

      <button className="w-[100px] h-8 text-amber-50 bg-blue-950 rounded-xl flex items-center justify-center hover:bg-blue-800 transition">
        Sign In
      </button>
    </header>
  );
};

export default Header;
