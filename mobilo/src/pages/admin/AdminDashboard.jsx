import {
  Users,
  Wrench,
  ClipboardList,
  DollarSign,
  AlertCircle,
  Clock,
  CheckCircle2,
  Shield,
  Settings,
  BarChart3,
  Bell,
  Activity,
  UserPlus,
} from "lucide-react";

export default function AdminLayout() {
  return (
    <div className="bg-[#f5f7fb] min-h-screen px-24">

      {/* ================= HEADER ================= */}
      <div className="rounded-3xl p-8 text-white bg-gradient-to-r from-slate-800 via-slate-900 to-blue-900">

        <div className="flex justify-between items-start">

          {/* LEFT */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-blue-600 p-4 rounded-2xl shadow-lg">
                <Shield size={28} />
              </div>

              <div>
                <p className="text-sm text-gray-300">Admin Control Panel</p>
                <h1 className="text-4xl font-bold">System Dashboard</h1>
              </div>
            </div>

            <p className="text-gray-300 max-w-xl">
              Monitor platform performance, manage users and vendors, and
              oversee all repair operations from one central hub.
            </p>

            {/* BADGES */}
            <div className="flex gap-4 mt-6 flex-wrap">
              <HeaderBadge
                icon={<Activity size={16} className="text-green-600" />}
                text="24 repairs completed today"
              />
              <HeaderBadge
                icon={<UserPlus size={16} className="text-blue-600" />}
                text="15 new users registered"
              />
              <HeaderBadge
                icon={<Bell size={16} className="text-yellow-600" />}
                text="5 pending vendor approvals"
              />
            </div>
          </div>

          {/* RIGHT BUTTONS */}
          <div className="flex gap-3">
            <button className="px-5 py-2 rounded-full bg-white text-gray-400 hover:bg-gray-700 hover:text-white font-medium shadow">
              View Reports
            </button>

            <button className="px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 font-medium shadow-lg">
              Settings
            </button>
          </div>
        </div>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">

        <StatCard
          icon={<Users />}
          value="5,234"
          label="Total Users"
          color="bg-blue-600"
          growth="+12%"
        />

        <StatCard
          icon={<Wrench />}
          value="342"
          label="Active Vendors"
          color="bg-green-600"
          growth="+8%"
        />

        <StatCard
          icon={<ClipboardList />}
          value="12,847"
          label="Total Requests"
          color="bg-orange-500"
          growth="+24%"
        />

        <StatCard
          icon={<DollarSign />}
          value="$284,560"
          label="Revenue"
          color="bg-purple-600"
          growth="+18%"
        />
      </div>

      {/* ================= STATUS ROW ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">

        <SmallStat
          icon={<AlertCircle />}
          value="23"
          label="Pending Assignments"
          color="bg-red-500"
        />

        <SmallStat
          icon={<Clock />}
          value="156"
          label="In Progress"
          color="bg-orange-500"
        />

        <SmallStat
          icon={<CheckCircle2 />}
          value="1,284"
          label="Completed This Month"
          color="bg-green-600"
        />
      </div>

      {/* ================= PANELS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

        {/* Recent Requests */}
        <div className="bg-white rounded-2xl border border-gray-200">
          <PanelHeader title="Recent Repair Requests" />

          <Request
            id="REQ-1234"
            name="John Doe"
            device="iPhone 14 Pro • Screen"
            vendor="Unassigned"
            status="Pending"
            action="Assign"
          />

          <Request
            id="REQ-1235"
            name="Sarah Wilson"
            device="Samsung S23 • Battery"
            vendor="Tech Pro Repairs"
            status="In Progress"
            action="View"
          />

          <Request
            id="REQ-1236"
            name="Mike Chen"
            device="Pixel 7 • Water Damage"
            vendor="Mobile Fix Hub"
            status="Completed"
            action="View"
          />

          <Request
            id="REQ-1237"
            name="Emily Davis"
            device="OnePlus 11 • Software"
            vendor="Unassigned"
            status="Pending"
            action="Assign"
          />
        </div>

        {/* Vendor Approvals */}
        <div className="bg-white rounded-2xl border border-gray-200">
          <PanelHeader
            title="Pending Vendor Approvals"
            subtitle="2 vendors awaiting review"
          />

          <Vendor
            name="Quick Fix Mobile"
            email="quickfix@email.com"
            location="New York, NY"
            date="Dec 18, 2024"
          />

          <Vendor
            name="Phone Doctor"
            email="doctor@email.com"
            location="Los Angeles, CA"
            date="Dec 17, 2024"
          />
        </div>
      </div>

      {/* ================= QUICK ACTIONS ================= */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-6 mt-6">

        <Quick icon={<Users className="text-blue-600" />} label="Users" />
        <Quick icon={<Wrench className="text-green-600" />} label="Vendors" />
        <Quick icon={<ClipboardList className="text-orange-500" />} label="Requests" />
        <Quick icon={<DollarSign className="text-purple-600" />} label="Pricing" />
        <Quick icon={<BarChart3 className="text-red-500" />} label="Reports" />
        <Quick icon={<Settings className="text-gray-600" />} label="Settings" />

      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function HeaderBadge({ icon, text }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm">
      {icon}
      {text}
    </div>
  );
}

function StatCard({ icon, value, label, color, growth }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="flex justify-between">
        <div className={`${color} p-3 rounded-xl text-white shadow`}>
          {icon}
        </div>

        <span className="text-green-600 bg-green-100 px-3 py-1 rounded-full text-sm">
          {growth}
        </span>
      </div>

      <h2 className="text-3xl font-bold mt-4">{value}</h2>
      <p className="text-gray-500">{label}</p>
    </div>
  );
}

function SmallStat({ icon, value, label, color }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 flex items-center gap-4">
      <div className={`${color} p-3 rounded-xl text-white`}>
        {icon}
      </div>

      <div>
        <h3 className="text-2xl font-bold">{value}</h3>
        <p className="text-gray-500">{label}</p>
      </div>
    </div>
  );
}

function PanelHeader({ title, subtitle }) {
  return (
    <div className="p-6 border-b border-gray-200 flex justify-between items-center">
      <div>
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-sm text-gray-500">
          {subtitle || "Latest platform activity"}
        </p>
      </div>

      <button className="text-blue-600 font-medium">
        View All →
      </button>
    </div>
  );
}

function Request({ id, name, device, vendor, action }) {
  return (
    <div className="p-6 border-b border-gray-200 flex justify-between items-center">
      <div>
        <p className="font-semibold">{id}</p>
        <p className="text-sm text-gray-500">
          {name} • {device}
        </p>
        <p className="text-sm text-gray-500">
          Vendor:{" "}
          <span className={vendor === "Unassigned" ? "text-red-500" : ""}>
            {vendor}
          </span>
        </p>
      </div>

      <button className="px-4 py-2 rounded-lg bg-blue-600 text-white shadow">
        {action}
      </button>
    </div>
  );
}

function Vendor({ name, email, location, date }) {
  return (
    <div className="p-6 border-b border-gray-200 flex justify-between items-center">
      <div>
        <p className="font-semibold">{name}</p>
        <p className="text-sm text-gray-500">{email}</p>
        <p className="text-sm text-gray-500">
          {location} • Submitted: {date}
        </p>
      </div>

      <div className="flex gap-2">
        <button className="px-4 py-2 border border-gray-300 rounded-lg">
          Reject
        </button>

        <button className="px-4 py-2 bg-green-600 text-white rounded-lg shadow">
          Approve
        </button>
      </div>
    </div>
  );
}

function Quick({ icon, label }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col items-center gap-3">
      <div className="bg-gray-100 p-4 rounded-xl">
        {icon}
      </div>
      <p>{label}</p>
    </div>
  );
}