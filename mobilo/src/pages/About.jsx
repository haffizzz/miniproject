import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiShield } from "react-icons/fi";
import { IoMdPersonAdd } from "react-icons/io";
import { PiMedalFill } from "react-icons/pi";
import { FaRegClock } from "react-icons/fa";
import img from "../images/logo.png";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

const About = () => {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src={img}
              alt="Mobilo Logo"
              className="w-10 h-10 rounded-xl object-contain"
            />
            <span className="text-xl font-bold text-gray-900">Mobilo</span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8 font-medium">
            <Link to="/" className="text-gray-600 hover:text-gray-900">
              Home
            </Link>
            <button
              onClick={() => scrollToSection("services")}
              className="text-gray-600 hover:text-gray-900"
            >
              Services
            </button>
            <Link to="/about" className="text-gray-900 font-semibold">
              About
            </Link>
            <Link to="/faq" className="text-gray-600 hover:text-gray-900">
              FAQ
            </Link>
            <Link to="/contact" className="text-gray-600 hover:text-gray-900">
              Contact
            </Link>
          </nav>

          {/* Right Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/login"
              className="text-gray-700 font-medium px-5 py-2 rounded-xl hover:bg-blue-600 hover:text-white transition"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all hover:-translate-y-1"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-2xl text-gray-700"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-4">
            <Link to="/" className="block text-gray-700">
              Home
            </Link>
            <button
              onClick={() => scrollToSection("services")}
              className="block text-gray-700"
            >
              Services
            </button>
            <Link to="/about" className="block text-gray-700">
              About
            </Link>
            <Link to="/faq" className="block text-gray-700">
              FAQ
            </Link>
            <Link to="/contact" className="block text-gray-700">
              Contact
            </Link>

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

      {/* ABOUT SECTION */}
      <section className="w-full bg-white pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            About Mobilo
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-gray-600 text-lg">
            Mobilo connects customers with verified mobile repair professionals.
            Our mission is to make device repair simple, transparent, and
            accessible for everyone.
          </p>

          {/* FEATURES */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              {
                icon: <FiShield size={28} />,
                title: "Trust & Reliability",
                desc: "All vendors are verified and background-checked.",
              },
              {
                icon: <IoMdPersonAdd size={28} />,
                title: "Customer First",
                desc: "We support you at every step of the repair journey.",
              },
              {
                icon: <PiMedalFill size={28} />,
                title: "Quality Service",
                desc: "Premium parts with warranty on all repairs.",
              },
              {
                icon: <FaRegClock size={28} />,
                title: "Fast Turnaround",
                desc: "Most repairs completed within 24 hours.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  {item.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16">
            <Link
              to="/signup"
              className="inline-block px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition"
            >
              Join Mobilo Today
            </Link>
          </div>
              </div>
    </section>

    {/* FOOTER */}
    <footer className="bg-[#34455a] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white text-lg font-bold">
              📱
            </div>
            <h2 className="text-xl font-semibold text-white">Mobilo</h2>
          </div>

          <p className="mt-5 text-sm leading-relaxed">
            Your trusted partner for professional mobile repair services. Fast,
            reliable, and affordable solutions for all your device needs.
          </p>

          <div className="flex gap-4 mt-6 text-lg">
            <FaFacebookF className="hover:text-white cursor-pointer" />
            <FaTwitter className="hover:text-white cursor-pointer" />
            <FaLinkedinIn className="hover:text-white cursor-pointer" />
            <FaInstagram className="hover:text-white cursor-pointer" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/services" className="hover:text-white">Our Services</Link></li>
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link to="/vendor" className="hover:text-white">Become a Vendor</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-white font-semibold mb-4">Legal</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white">Terms & Conditions</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <MdEmail /> support@mobilo.com
            </li>
            <li className="flex items-center gap-3">
              <MdPhone /> +1 (234) 567-890
            </li>
            <li className="flex items-start gap-3">
              <MdLocationOn className="mt-1" />
              123 Tech Street, Innovation City, TC 12345
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 text-center py-6 text-sm">
        © 2025 Mobilo. All rights reserved.
      </div>
    </footer>

    </>
  );
};

export default About;
