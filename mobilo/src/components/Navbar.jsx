import React, { useState } from "react";
import { Link } from "react-router-dom";
import img from "../images/logo.png";

const Navbar = () => {

    const scrollToSection = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
    };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/login" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">
            <img className="rounded-xl" src={img} alt="Logo" />
          </div>
          <span className="text-xl font-bold text-gray-900">Mobilo</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 font-medium">
          <Link to="/" className="text-gray-600 hover:text-gray-900">Home</Link>

          <Link onClick={() => scrollToSection("services")}
           className="text-gray-600 hover:text-gray-900">Services</Link>
           
          <Link to="/About" className="text-gray-600 hover:text-gray-900">About</Link>
          <Link to="/testimonials" className="text-gray-600 hover:text-gray-900">FAQ</Link>
          <Link to="/contact" className="text-gray-600 hover:text-gray-900">Contact</Link>
        </nav>


        {/* Right Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/login"
            className="text-gray-700 font-medium px-5 py-2 rounded-xl hover:bg-blue-600 hover:text-white"
          >
            Sign In
          </Link>

          <Link
            to="/signup"
            className="px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all duration-300 ease-out hover:-translate-y-1"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-4">
          <a href="#home" className="block text-gray-700">Home</a>
          <a href="#services" className="block text-gray-700">Services</a>
          <a href="#about" className="block text-gray-700">About</a>
          <a href="#testimonials" className="block text-gray-700">FAQ</a>
          <a href="#contact" className="block text-gray-700">Contact</a>

          <div className="pt-4 border-t space-y-3">
            <Link to="/login" className="block font-medium">
              Sign In
            </Link>
            <Link
              to="/signup"
              className="block text-center px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
