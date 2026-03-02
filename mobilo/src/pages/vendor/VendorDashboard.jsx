import {
  FaClipboardList,
  FaClock,
  FaCheckCircle,
  FaDollarSign,
  FaStar,
  FaArrowUp,
  FaMobileAlt,
  FaComments,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const VendorDashboard = () => {
  return (
    <div className="bg-gray-100 min-h-screen px-24 space-y-8">

      {/* ================= HERO ================= */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white rounded-3xl p-8 shadow-lg">

        <div className="inline-flex items-center gap-2 bg-emerald-600/30 text-emerald-300 px-4 py-2 rounded-full mb-6">
          <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
          Available for Jobs
        </div>

        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold mb-4">
              Welcome, Tech Pro Repairs! 🔧
            </h1>

            <p className="text-blue-200 max-w-xl">
              You have <span className="text-blue-400 font-semibold">3 new job requests</span> waiting for your response.
            </p>
          </div>

          <Link to="assigned"><button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl shadow-lg font-medium">
            View Pending Jobs →
          </button></Link>
        </div>

        {/* HERO STATS */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div className="bg-white/5 border border-gray-300/20 rounded-2xl p-5 flex items-center gap-4">
            <div className="bg-white/10 p-3 rounded-xl">
              <FaClock className="text-yellow-400 text-xl" />
            </div>
            <div>
              <p className="text-2xl font-semibold">&lt; 2 hrs</p>
              <p className="text-sm text-gray-300">Response Time</p>
            </div>
          </div>

          <div className="bg-white/5 border border-gray-300/20 rounded-2xl p-5 flex items-center gap-4">
            <div className="bg-white/10 p-3 rounded-xl">
              <FaCheckCircle className="text-emerald-400 text-xl" />
            </div>
            <div>
              <p className="text-2xl font-semibold">98%</p>
              <p className="text-sm text-gray-300">Completion Rate</p>
            </div>
          </div>

          <div className="bg-white/5 border border-gray-300/20 rounded-2xl p-5 flex items-center gap-4">
            <div className="bg-white/10 p-3 rounded-xl">
              <FaStar className="text-purple-400 text-xl" />
            </div>
            <div>
              <p className="text-2xl font-semibold">4.9/5</p>
              <p className="text-sm text-gray-300">Satisfaction</p>
            </div>
          </div>

        </div>
      </div>

      {/* ================= MAIN STATS ================= */}
      <div className="grid md:grid-cols-4 gap-6">

        <StatCard icon={<FaClipboardList />} color="bg-blue-600" tag="+3 today" value="15" label="Assigned Jobs" />

        <StatCard icon={<FaClock />} color="bg-orange-500" tag="2 urgent" value="5" label="In Progress" />

        <StatCard icon={<FaCheckCircle />} color="bg-emerald-600" tag="+12 this week" value="142" label="Completed" />

        <StatCard icon={<FaDollarSign />} color="bg-purple-600" tag="+18% growth" value="$8,450" label="Total Earnings" />

      </div>

      {/* ================= RATING + EARNINGS ================= */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Rating */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-100 rounded-2xl p-6 border border-gray-200 flex items-center gap-6 hover:shadow-md transition">

          <div className="bg-orange-500 p-6 rounded-2xl text-white text-3xl shadow">
            <FaStar />
          </div>

          <div>
            <p className="text-orange-600 font-medium">Average Rating</p>
            <p className="text-5xl font-bold text-gray-900">4.9</p>

            <div className="flex items-center gap-2 mt-1">
              <span className="text-yellow-500 text-lg">★★★★★</span>
              <span className="text-gray-600">Based on 142 reviews</span>
            </div>
          </div>
        </div>

        {/* Earnings */}
        <div className="bg-gradient-to-r from-emerald-50 to-green-100 rounded-2xl p-6 border border-gray-200 flex items-center gap-6 hover:shadow-md transition">

          <div className="bg-emerald-500 p-6 rounded-2xl text-white text-3xl shadow">
            <FaArrowUp />
          </div>

          <div>
            <p className="text-emerald-700 font-medium">This Month's Earnings</p>
            <p className="text-5xl font-bold text-gray-900">$2,180</p>

            <p className="text-emerald-700 font-medium mt-1">
              ↗ +15% <span className="text-gray-600 font-normal">from last month</span>
            </p>
          </div>
        </div>

      </div>

      {/* ================= PENDING JOBS ================= */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow">

        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold">Pending Job Requests</h2>
            <p className="text-gray-500 text-sm">Jobs waiting for your response</p>
          </div>

          <button className="border border-gray-200 px-4 py-2 rounded-xl hover:bg-gray-100">
            View All Jobs →
          </button>
        </div>

        {[
          { id: "REQ-045", phone: "iPhone 14 Pro", issue: "Screen Replacement", price: 250 },
          { id: "REQ-046", phone: "Samsung S23", issue: "Battery Replacement", price: 85 },
          { id: "REQ-047", phone: "Pixel 7", issue: "Water Damage", price: 180 },
        ].map((job) => (
          <div key={job.id} className="flex items-center justify-between p-6 border-b border-gray-200 last:border-none hover:bg-gray-50">

            <div className="flex items-center gap-5">
              <div className="bg-gray-200 p-4 rounded-xl text-blue-500">
                <FaMobileAlt />
              </div>

              <div>
                <p className="font-semibold">{job.id}</p>
                <p className="text-gray-600">{job.phone} • {job.issue}</p>
                <p className="text-sm text-gray-400">
                  Customer: John D. • Dec 18, 2024
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xl font-semibold">${job.price}</p>
                <p className="text-sm text-gray-400">Estimated</p>
              </div>

              <button className="border border-gray-200 px-4 py-2 rounded-xl hover:bg-gray-100">
                Reject
              </button>

              <button className="bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 shadow">
                Accept
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ================= BOTTOM CARDS ================= */}
      <div className="grid md:grid-cols-4 gap-6">

        <BottomCard icon={<FaComments />} color="bg-blue-100 text-blue-600" title="Customer Chat" subtitle="3 unread" />

        <BottomCard icon={<FaCheckCircle />} color="bg-emerald-100 text-emerald-600" title="Completed Jobs" subtitle="View history" />

        <BottomCard icon={<FaStar />} color="bg-yellow-100 text-yellow-600" title="Reviews" subtitle="See feedback" />

        <BottomCard icon={<FaDollarSign />} color="bg-purple-100 text-purple-600" title="Cost View" subtitle="Pricing info" />

      </div>

    </div>
  );
};

/* ================= REUSABLE COMPONENTS ================= */

const StatCard = ({ icon, color, tag, value, label }) => (
  <div className="bg-white rounded-2xl p-6 shadow border border-gray-200 hover:shadow-md transition">
    <div className="flex justify-between items-center mb-6">
      <div className={`${color} p-4 rounded-xl text-white text-lg`}>
        {PaddedIcon(icon)}
      </div>
      <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
        {tag}
      </span>
    </div>
    <p className="text-3xl font-bold">{value}</p>
    <p className="text-gray-500">{label}</p>
  </div>
);

const BottomCard = ({ icon, color, title, subtitle }) => (
  <div className="bg-white rounded-2xl p-6 border border-gray-200 flex items-center gap-4 hover:shadow-md transition">
    <div className={`p-4 rounded-xl text-xl ${color}`}>
      {icon}
    </div>
    <div>
      <p className="font-semibold">{title}</p>
      <p className="text-gray-500 text-sm">{subtitle}</p>
    </div>
  </div>
);

const PaddedIcon = (icon) => icon;

export default VendorDashboard;
