import {
  FaRegBell,
  FaCheckCircle,
  FaClipboardList,
  FaSignOutAlt,
  FaBars,
  FaTimes
} from "react-icons/fa";
import { FiMessageSquare } from "react-icons/fi";
import { CiGrid42 } from "react-icons/ci";
import { IoIosArrowDown } from "react-icons/io";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const VendorLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const isDashboard = location.pathname === "/vendor";
  const isAssigned = location.pathname === "/vendor/assigned";
  const isUpdate = location.pathname === "/vendor/update";
  const isCompleted = location.pathname === "/vendor/completed";
  const isChat = location.pathname === "/vendor/chat";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* NAVBAR */}
      <nav className="w-full bg-white border-b border-gray-200 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* LEFT — Logo */}
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-green-600 flex items-center justify-center text-white font-bold">
              M
            </div>

            <div>
              <p className="font-semibold text-base sm:text-lg leading-none">
                Mobilo
              </p>
              <span className="text-xs text-green-600 font-medium">
                VENDOR
              </span>
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>

          {/* CENTER — MENU (Desktop) */}
          <div className="hidden md:flex items-center gap-2 text-gray-600">

            <Link to="/vendor">
              <button className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
                isDashboard
                  ? "bg-green-600 text-white"
                  : "hover:bg-gray-100 hover:text-black"
              }`}>
                <CiGrid42 size={18} /> Dashboard
              </button>
            </Link>

            <Link to="/vendor/assigned">
              <button className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
                isAssigned
                  ? "bg-green-600 text-white"
                  : "hover:bg-gray-100 hover:text-black"
              }`}>
                <FaClipboardList size={16} /> Requests
              </button>
            </Link>

            <Link to="/vendor/update">
              <button className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
                isUpdate
                  ? "bg-green-600 text-white"
                  : "hover:bg-gray-100 hover:text-black"
              }`}>
                <FaCheckCircle size={16} /> Update Status
              </button>
            </Link>

            <Link to="/vendor/completed">
              <button className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
                isCompleted
                  ? "bg-green-600 text-white"
                  : "hover:bg-gray-100 hover:text-black"
              }`}>
                <FaCheckCircle size={16} /> Completed
              </button>
            </Link>

            <Link to="/vendor/chat">
              <button className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
                isChat
                  ? "bg-green-600 text-white"
                  : "hover:bg-gray-100 hover:text-black"
              }`}>
                <FiMessageSquare size={18} /> Chat
              </button>
            </Link>
          </div>

          {/* RIGHT SIDE */}
          <div className="hidden md:flex items-center gap-3">

            <div className="hidden sm:flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-green-600 rounded-full"></span>
              Available
            </div>

            <div className="relative cursor-pointer p-3 rounded-xl hover:bg-gray-100">
              <FaRegBell size={16} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                5
              </span>
            </div>

            <div className="relative">
              <div
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-3 py-1 rounded-xl"
              >
                <div className="w-9 h-9 rounded-full bg-green-600 text-white flex items-center justify-center font-semibold">
                  T
                </div>

                <span className="hidden md:block font-medium">
                  Tech Pro
                </span>

                <IoIosArrowDown />
              </div>

              {open && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-50">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100 text-red-600"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MOBILE DROPDOWN MENU */}
        {mobileMenu && (
          <div className="md:hidden mt-4 space-y-2 text-gray-700">

            <Link to="/vendor">
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100">
                Dashboard
              </button>
            </Link>

            <Link to="/vendor/assigned">
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100">
                Requests
              </button>
            </Link>

            <Link to="/vendor/update">
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100">
                Update Status
              </button>
            </Link>

            <Link to="/vendor/completed">
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100">
                Completed
              </button>
            </Link>

            <Link to="/vendor/chat">
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100">
                Chat
              </button>
            </Link>

            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 rounded-lg text-red-600 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        )}
      </nav>

      {/* PAGE CONTENT */}
      <main className="flex-1 p-4 sm:p-6">
        <Outlet />
      </main>

    </div>
  );
};

export default VendorLayout;