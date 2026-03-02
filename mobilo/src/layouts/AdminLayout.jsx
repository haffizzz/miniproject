import { useState, useEffect, useRef } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { CiGrid42 } from "react-icons/ci";
import { FaBell, FaUser, FaSignOutAlt } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { LocateIcon } from "lucide-react";

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isDashboard = location.pathname === "/admin";
  const isUsers = location.pathname === "/admin/users";
  const isVendors = location.pathname === "/admin/vendors";

  // 🔥 Logout
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // 🔥 Profile dropdown
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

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
    <div className="min-h-screen flex flex-col bg-gray-100">

      {/* ================= NAVBAR ================= */}
      <nav className="w-full bg-[#1e293b] text-gray-200 px-6 py-3 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* LEFT — Logo */}
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold">
              🛡️
            </div>

            <div>
              <h1 className="text-lg font-semibold text-white">Mobilo</h1>
              <p className="text-xs text-purple-300 -mt-1">ADMIN</p>
            </div>
          </div>

          {/* CENTER — Menu */}
          <div className="hidden md:flex items-center gap-2 text-gray-300 font-medium">

            <Link to="/admin">
              <button
                className={`flex items-center gap-2 px-5 py-2 rounded-xl transition-all ${
                  isDashboard
                    ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg"
                    : "hover:text-white hover:bg-slate-700"
                }`}
              >
                <CiGrid42 size={18} /> Dashboard
              </button>
            </Link>

            <Link to="/admin/users">
              <button
                className={`px-4 py-2 rounded-xl transition-all ${
                  isUsers ? "bg-purple-600 text-white" : "hover:text-white hover:bg-slate-700"
                }`}
              >
                Users
              </button>
            </Link>

            <Link to="/admin/vendors">
              <button
                className={`px-4 py-2 rounded-xl transition-all ${
                  isVendors ? "bg-purple-600 text-white" : "hover:text-white hover:bg-slate-700"
                }`}
              >
                Vendors
              </button>
            </Link>

            <button className="px-4 py-2 rounded-xl hover:text-white hover:bg-slate-700">
              Categories
            </button>

            <button className="flex items-center gap-1 px-4 py-2 rounded-xl hover:text-white hover:bg-slate-700">
              More <IoIosArrowDown />
            </button>
          </div>

          {/* RIGHT — Notifications + Profile */}
          <div className="flex items-center gap-5">

            {/* 🔔 Notifications */}
            <div className="relative cursor-pointer p-2 rounded-xl hover:bg-slate-700">
              <FaBell size={18} />
              <span className="absolute -top-1 -right-1 bg-purple-600 text-xs w-5 h-5 flex items-center justify-center rounded-full text-white">
                8
              </span>
            </div>

            {/* 👤 Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <div
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 cursor-pointer hover:bg-slate-700 px-2 py-1 rounded-xl"
              >
                <div className="w-9 h-9 bg-purple-600 rounded-full flex items-center justify-center font-semibold text-white">
                  A
                </div>

                <span className="hidden md:block font-medium text-white">
                  Admin
                </span>

                <IoIosArrowDown />
              </div>

              {/* DROPDOWN */}
              {open && (
                <div className="absolute right-0 mt-3 w-64 bg-white text-gray-800 rounded-2xl shadow-lg border overflow-hidden z-50">

                  {/* User Info */}
                  <div className="px-4 py-3 border-b">
                    <p className="font-semibold">Admin User</p>
                    <p className="text-sm text-gray-500">
                      admin@example.com
                    </p>
                  </div>

                  {/* Menu */}
                  <div className="py-2">

                    <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100">
                      <FaUser /> Profile
                    </button>

                  </div>

                  {/* Logout */}
                  <div className="border-t">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2 text-red-500 hover:bg-red-500 hover:text-white"
                    >
                      <FaSignOutAlt /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </nav>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>

    </div>
  );
};

export default AdminLayout;