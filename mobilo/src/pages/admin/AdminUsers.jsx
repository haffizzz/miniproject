import { Search, Filter, MoreVertical, UserPlus, Mail, Phone, Calendar, Eye, Shield, Ban } from "lucide-react";
import { useState } from "react";

export default function UserManagement() {
  return (
    <div className="min-h-screen bg-[#f5f7fb] px-24 text-[#0f172a]">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">User Management</h1>
          <p className="text-sm text-gray-500">Manage and monitor all registered users</p>
        </div>
        
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        {[
          { title: "Total Users", value: "5,234" },
          { title: "Active", value: "4,891" },
          { title: "Suspended", value: "45" },
          { title: "New This Month", value: "128" },
        ].map((item) => (
          <div key={item.title} className="bg-white rounded-2xl border border-gray-200 p-5">
            <p className="text-sm text-gray-500 mb-1">{item.title}</p>
            <p className="text-2xl font-semibold">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Search + Filter */}
      <div className="flex gap-4 mb-6">
        <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3 flex-1">
          <Search size={18} className="text-gray-400" />
          <input placeholder="Search users..." className="w-full outline-none text-sm" />
        </div>

        <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm">
          <Filter size={18} />
          All Status
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-6 px-6 py-4 text-sm text-gray-500 border-b bg-[#f8fafc]">
          <span>User</span>
          <span>Contact</span>
          <span>Status</span>
          <span>Joined</span>
          <span>Requests</span>
          <span className="text-right">Actions</span>
        </div>

        <UserRow initials="JD" name="John Doe" email="john@email.com" phone="+1 234-567-8901" status="active" joined="Jan 15, 2025" requests="12" />

        <UserRow initials="SW" name="Sarah Wilson" email="sarah@email.com" phone="+1 234-567-8902" status="active" joined="Feb 3, 2025" requests="8" />

        <UserRow initials="MC" name="Mike Chen" email="mike@email.com" phone="+1 234-567-8903" status="suspended" joined="Mar 12, 2025" requests="3" />
      </div>
    </div>
  );
}

function UserRow({ initials, name, email, phone, status, joined, requests }) {
  const [open, setOpen] = useState(false);
  const isActive = status === "active";

  return (
    <div className="grid grid-cols-6 px-6 py-5 items-center border-b last:border-b-0 relative">
      {/* User */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
          {initials}
        </div>
        <span className="font-medium">{name}</span>
      </div>

      {/* Contact */}
      <div className="text-sm space-y-1">
        <div className="flex items-center gap-2">
          <Mail size={16} className="text-gray-400" /> {email}
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <Phone size={16} className="text-gray-400" /> {phone}
        </div>
      </div>

      {/* Status */}
      <div>
        {isActive ? (
          <span className="px-3 py-1 rounded-full text-sm bg-emerald-50 text-emerald-600 border border-emerald-200">Active</span>
        ) : (
          <span className="px-3 py-1 rounded-full text-sm bg-red-50 text-red-600 border border-red-200">Suspended</span>
        )}
      </div>

      {/* Joined */}
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <Calendar size={16} className="text-gray-400" /> {joined}
      </div>

      {/* Requests */}
      <div className="text-sm">{requests}</div>

      {/* Actions */}
      <div className="flex justify-end relative">
        <MoreVertical size={18} className="text-gray-500 cursor-pointer" onClick={() => setOpen(!open)} />

        {open && (
          <div className="absolute right-0 top-8 w-44 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-10">
            <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50">
              <Eye size={16} /> View Details
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50">
              <Shield size={16} /> Change Role
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
              <Ban size={16} /> Suspend
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
