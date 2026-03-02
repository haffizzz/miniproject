import { Search, Filter, MoreVertical, UserPlus, MapPin, Star, CheckCircle2, Clock } from "lucide-react";

export default function AdminVendors() {
  return (
    <div className="min-h-screen bg-[#f5f7fb] px-24 text-[#0f172a]">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Vendor Management</h1>
          <p className="text-sm text-gray-500">Approve, manage, and monitor service vendors</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl shadow-md hover:bg-blue-700 transition">
          <UserPlus size={18} />
          Invite Vendor
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        {[
          { title: "Total Vendors", value: "342" },
          { title: "Approved", value: "298" },
          { title: "Pending Approval", value: "12" },
          { title: "Suspended", value: "32" },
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
          <input placeholder="Search vendors..." className="w-full outline-none text-sm" />
        </div>

        <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm">
          <Filter size={18} />
          All Status
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-7 px-6 py-4 text-sm text-gray-500 border-b bg-[#f8fafc]">
          <span>Vendor</span>
          <span>Location</span>
          <span>Status</span>
          <span>Rating</span>
          <span>Jobs</span>
          <span>Earnings</span>
          <span className="text-right">Actions</span>
        </div>

        <VendorRow initials="TP" name="Tech Pro Repairs" email="techpro@email.com" location="New York, NY" status="approved" rating="4.8" jobs="245" earnings="$34,500" />

        <VendorRow initials="MF" name="Mobile Fix Hub" email="mobilefix@email.com" location="Los Angeles, CA" status="approved" rating="4.6" jobs="189" earnings="$28,200" />

        <VendorRow initials="QF" name="Quick Fix Mobile" email="quickfix@email.com" location="Chicago, IL" status="pending" rating="N/A" jobs="0" earnings="$0" pending />
      </div>
    </div>
  );
}

function VendorRow({ initials, name, email, location, status, rating, jobs, earnings, pending }) {
  const approved = status === "approved";

  return (
    <div className="grid grid-cols-7 px-6 py-5 items-center border-b last:border-b-0">
      {/* Vendor */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-semibold">
          {initials}
        </div>
        <div>
          <p className="font-medium">{name}</p>
          <p className="text-sm text-gray-500">{email}</p>
        </div>
      </div>

      {/* Location */}
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <MapPin size={16} className="text-gray-400" /> {location}
      </div>

      {/* Status */}
      <div>
        {approved && (
          <span className="px-3 py-1 rounded-full text-sm bg-emerald-50 text-emerald-600 border border-emerald-200 inline-flex items-center gap-1">
            <CheckCircle2 size={14} /> Approved
          </span>
        )}
        {status === "pending" && (
          <span className="px-3 py-1 rounded-full text-sm bg-amber-50 text-amber-600 border border-amber-200 inline-flex items-center gap-1">
            <Clock size={14} /> Pending
          </span>
        )}
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1 text-sm">
        {rating !== "N/A" && <Star size={16} className="text-amber-500 fill-amber-500" />} {rating}
      </div>

      {/* Jobs */}
      <div className="text-sm">{jobs}</div>

      {/* Earnings */}
      <div className="text-sm">{earnings}</div>

      {/* Actions */}
      <div className="flex justify-end items-center gap-3">
        {pending && (
          <>
            <button className="px-4 py-1.5 rounded-lg border border-gray-200 text-red-600 hover:bg-red-50 text-sm">Reject</button>
            <button className="px-4 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 text-sm">Approve</button>
          </>
        )}
        <MoreVertical size={18} className="text-gray-500 cursor-pointer" />
      </div>
    </div>
  );
}
