import { useState, useEffect, useRef } from "react";
import { FaRegBell, FaPlus, FaClock, FaHistory, FaStar } from "react-icons/fa";
import { FiMessageSquare } from "react-icons/fi";
import { CiGrid42 } from "react-icons/ci";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { IoIosArrowDown } from "react-icons/io";
import { FaUser, FaSignOutAlt } from "react-icons/fa";
import img from "../images/logo.png";

const UserLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handllogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("user");

    navigate("/login");
  }

  const isNewRequest = location.pathname === "/dashboard/newrequest";
  const isDashboard = location.pathname === "/dashboard";
  const isRepairStatus = location.pathname === "/dashboard/repairstatus";
  const isHistory = location.pathname === "/dashboard/history";
  const ismessages = location.pathname === "/dashboard/messages";

  // 🔥 Dropdown state
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  // 🔥 Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <nav className="w-full bg-white border-b border-gray-200 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-500 text-white font-bold">
              <img src={img} alt="" />
            </div>
            <span className="text-xl font-semibold">Mobilo</span>
          </div>

          {/* Center Menu */}
          <div className="hidden md:flex items-center gap-2 text-gray-600">
            <Link to=".">
              <button
                className={`flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer transition-colors ${
                  isDashboard
                    ? "bg-blue-500 text-white"
                    : "hover:text-black hover:bg-gray-200"
                }`}
              >
                <CiGrid42 size={18} /> Dashboard
              </button>
            </Link>

            <Link to="newrequest">
              <button
                className={`flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer transition-colors ${
                  isNewRequest
                    ? "bg-blue-500 text-white"
                    : "hover:text-black hover:bg-gray-200"
                }`}
              >
                <FaPlus size={18} /> New Request
              </button>
            </Link>

            <Link to="repairstatus">
              <button
                className={`flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer transition-colors ${
                  isRepairStatus
                    ? "bg-blue-500 text-white"
                    : "hover:text-black hover:bg-gray-200"
                }`}
              >
                <FaHistory size={18} /> Repair Status
              </button>
            </Link>

            <Link to="history">
              <button
                className={`flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer transition-colors ${
                  isHistory
                    ? "bg-blue-500 text-white"
                    : "hover:text-black hover:bg-gray-200"
                }`}
              >
                <FaClock size={18} /> History
              </button>
            </Link>

            <Link to="messages">
              <button
                className={`flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer transition-colors ${
                  ismessages
                    ? "bg-blue-500 text-white"
                    : "hover:text-black hover:bg-gray-200"
                }`}
              >
                <FiMessageSquare size={18} /> Messages
              </button>
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-1">

            {/* 🔔 Notifications */}
            <div className="relative cursor-pointer px-3 py-3 hover:bg-blue-500 rounded-xl hover:text-white">
              <FaRegBell size={15} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                3
              </span>
            </div>

            {/* 👤 Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <div
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 cursor-pointer hover:bg-blue-500 hover:text-white px-2 py-1 rounded-xl"
              >
                <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                  J
                </div>
                <span className="hidden md:block">John</span>
                <IoIosArrowDown />
              </div>

              {/* 🔽 DROPDOWN MENU */}
              {open && (
                <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden z-50">

                  {/* User Info */}
                  <div className="px-4 py-3 border-b border-gray-200">
                    <p className="font-semibold text-gray-900">John Doe</p>
                    <p className="text-sm text-gray-500">
                      john@example.com
                    </p>
                  </div>

                  {/* Menu Items */}
                  <div className="py-2">

                    <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-blue-500 text-black hover:text-white p-2 rounded-xl">
                      <FaUser /> Profile
                    </button>

                    <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-blue-500 text-black hover:text-white p-2 rounded-xl">
                      <FaStar /> My Reviews
                    </button>

                  </div>

                  {/* Logout */}
                  <div className="border-t border-gray-200">
                    <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-blue-500 text-red-500 hover:text-white p-2 rounded-xl" onClick={handllogout}>
                      <FaSignOutAlt /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default UserLayout;
