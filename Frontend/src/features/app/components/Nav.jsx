import React from "react";
import { CiSearch } from "react-icons/ci";

const Nav = () => {
  return (
    <nav className="flex items-center justify-between bg-neutral-900/40 backdrop-blur-xl px-8 py-4 shadow-lg sticky top-0 z-50">
      
      {/* Logo */}
      <h1 className="text-2xl font-bold text-white hover:text-amber-400 transition cursor-pointer">
        PicoSocial
      </h1>

      {/* Search Bar */}
      <div className="hidden md:flex items-center bg-neutral-800/50 rounded-full px-4 py-2 gap-2 hover:bg-neutral-800/70 transition w-96">
        <CiSearch className="text-xl text-gray-300" />
        <input
          type="text"
          placeholder="Search"
          className="bg-transparent outline-none text-sm text-white placeholder-gray-400 w-full"
        />
      </div>

      {/* Profile Avatar */}
      <div className="h-12 w-12 rounded-full overflow-hidden ring-2 ring-amber-400 hover:ring-amber-300 transition cursor-pointer">
        <img
          className="h-full w-full object-cover"
          src="https://images.unsplash.com/photo-1773332585687-85beb4da71ab?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Profile"
        />
      </div>

    </nav>
  );
};

export default Nav;