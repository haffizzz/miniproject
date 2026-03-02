// UserDashboard.jsx
import { FaPlus, FaClock, FaCheckCircle, FaExclamationCircle ,FaMobileAlt ,FaRegBell  } from "react-icons/fa";
import { FiMessageSquare } from "react-icons/fi";
import { HiTrendingUp } from "react-icons/hi";
import { Link } from "react-router-dom";

// Sample Requests Data 
const requests = [
  {
    id: "REQ-001",
    title: "iPhone 14 Pro • Screen Replacement",
    date: "Dec 15, 2024",
    status: "In Progress",
    progress: 65,
    color: "bg-orange-500",
    badge: "bg-orange-100 text-orange-600",
  },
  {
    id: "REQ-002",
    title: "Samsung S23 • Battery Replacement",
    date: "Dec 10, 2024",
    status: "Completed",
    progress: 100,
    color: "bg-green-500",
    badge: "bg-green-100 text-green-600",
  },
  {
    id: "REQ-003",
    title: "OnePlus 11 • Water Damage",
    date: "Dec 18, 2024",
    status: "Pending",
    progress: 10,
    color: "bg-red-500",
    badge: "bg-red-100 text-red-600",
  },
];


// Status Colors
const statusColors = {
  "In Progress": "bg-yellow-100 text-yellow-700",
  Completed: "bg-green-100 text-green-700",
  Pending: "bg-red-100 text-red-700",
};

// Card Icons
const cardIcons = {
  total: <FaPlus className="text-white text-xl" />,
  inProgress: <FaClock className="text-white text-xl" />,
  completed: <FaCheckCircle className="text-white text-xl" />,
  pending: <FaExclamationCircle className="text-white text-xl" />,
};

// Summary Cards Data
const summaryCards = [
  { title: "Total Requests", count: 12, bg: "bg-blue-500", icon: cardIcons.total },
  { title: "In Progress", count: 3, bg: "bg-yellow-500", icon: cardIcons.inProgress },
  { title: "Completed", count: 8, bg: "bg-green-500", icon: cardIcons.completed },
  { title: "Pending", count: 1, bg: "bg-red-500", icon: cardIcons.pending },
];

// Reusable Card Component
const Card = ({ title, count, icon, bg }) => (
  <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow duration-300 flex flex-col items-center">
    <div className={`${bg} p-3 rounded-lg mb-2 flex items-center justify-center w-12 h-12`}>
      {icon}
    </div>
    <h2 className="text-xl font-bold">{count}</h2>
    <p className="text-gray-500 text-sm">{title}</p>
  </div>
);

// Reusable Request Item Component
const RequestItem = ({ req }) => (
  <div className="flex justify-between items-center p-4 border rounded-lg hover:shadow-md transition-all duration-300 cursor-pointer">
    <div className="flex items-center gap-4">
      <div className="bg-blue-100 p-3 rounded-lg">
        <FaPlus className="text-blue-500 text-lg" />
      </div>
      <div>
        <p className="font-bold flex items-center gap-2">
          {req.id}
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[req.status]}`}>
            {req.status}
          </span>
        </p>
        <p className="text-gray-500 text-sm">{req.device} • {req.task}</p>
        <div className="mt-1 flex items-center gap-2 text-xs text-gray-400">
          <span>{req.date}</span>
          <div className="w-24 bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className={`h-2 rounded-full ${
                req.status === "Completed"
                  ? "bg-green-500"
                  : req.status === "Pending"
                  ? "bg-red-500"
                  : "bg-yellow-500"
              }`}
              style={{ width: `${req.progress}%` }}
            ></div>
          </div>
          <span>{req.progress}%</span>
        </div>
      </div>
    </div>
    <button className="px-3 py-1 border rounded-lg hover:bg-gray-100 transition-colors duration-300">
      Details
    </button>
  </div>
);

// Main Dashboard Component
const UserDashboard = () => {
  return (
    <div className="px-24 bg-gray-50 min-h-screen font-sans">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-6 rounded-lg mb-6 flex flex-col md:flex-row justify-between items-start md:items-center transition-all duration-300">
        <div>
          <p className="text-sm">✨ Welcome back</p>
          <h1 className="text-3xl font-bold mt-1">Hello, John! <span>👋</span></h1>
          <p className="text-sm mt-2 opacity-90">
            Track your repair requests, chat with vendors, and manage your devices all in one place.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-3">
          <Link to="/dashboard/newrequest">
          <button className="bg-blue-600 hover:bg-blue-700 transition-colors duration-300 px-4 py-2 rounded-lg text-white font-medium transition-transform duration-300 hover:-translate-y-1 shadow-2xl shadow-black">
            + New Request
          </button>
          </Link>
          <button className="border border-white hover:bg-white hover:text-blue-700 transition-colors duration-300 px-4 py-2 rounded-lg font-medium transition-transform duration-300 hover:-translate-y-1">
            Track Repair
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6 pb-8">
        {summaryCards.map((card, index) => (
          <Card 
            key={index}
            title={card.title}
            count={card.count}
            icon={card.icon}
            bg={card.bg}
          />
        ))}
      </div>

      <div
      className="bg-gradient-to-r from-slate-800 to-slate-900 text-white
                 rounded-2xl p-6
                 transition-all duration-300
                 hover:-translate-y-1 hover:shadow-2xl pt-11"
    >
      <div className="flex items-start justify-between gap-4">
        {/* Left */}
        <div className="flex gap-4">
          <div className="w-14 h-14 bg-blue-600/20 rounded-xl
                          flex items-center justify-center">
            📱
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              iPhone 14 Pro – Screen Replacement
            </h2>

            <p className="text-sm text-slate-300 mt-1">
              Assigned to: Tech Pro Repairs • Estimated completion: Dec 20, 2024
            </p>

            <p className="text-sm text-slate-400 mt-4">
              Repair Progress
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="flex flex-col items-end gap-3">
          <span className="bg-yellow-500/20 text-yellow-400
                           px-3 py-1 rounded-full text-sm">
            In Progress
          </span>

          <button
            className="bg-white text-slate-900 px-4 py-2 rounded-xl
                       transition-all duration-200
                       hover:-translate-y-0.5 hover:shadow-md"
          >
            View Details →
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 flex items-center gap-3">
        <div className="flex-1 bg-slate-700 rounded-full h-2 overflow-hidden">
          <div
            className="bg-blue-500 h-full rounded-full transition-all duration-500"
            style={{ width: "65%" }}
          />
        </div>
        <span className="text-sm font-medium">65%</span>
      </div>
    </div>






    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-11">
      {/* LEFT: Recent Repairs */}
      <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold">Recent Repair Requests</h2>
            <p className="text-sm text-gray-500">
              Your latest repair activities
            </p>
          </div>
          <button className="text-blue-600 hover:bg-blue-500 hover:text-white flex items-center gap-1 px-4 py-2 rounded-xl">
            View All →
          </button>
        </div>

        {/* List */}
        <div className="space-y-">
          {requests.map((req) => (
            <div
              key={req.id}
              className="flex justify-between items-center px-6 py-5
                         transition-all duration-300
                         hover:-translate-y-1 hover:bg-gray-50 border border-gray-200"
            >
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl
                                flex items-center justify-center">
                  <FaMobileAlt className="text-blue-600" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{req.id}</p>
                    <span
                      className={`text-xs px-3 py-1 rounded-full ${req.badge}`}
                    >
                      {req.status}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mt-1">
                    {req.title}
                  </p>

                  <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
                    <span>{req.date}</span>

                    <div className="w-32 bg-gray-200 h-2 rounded-full overflow-hidden">
                      <div
                        className={`${req.color} h-full rounded-full transition-all duration-500`}
                        style={{ width: `${req.progress}%` }}
                      />
                    </div>

                    <span>{req.progress}%</span>
                  </div>
                </div>
              </div>

              <button
                className="px-4 py-2 border border-gray-200 rounded-lg
                           transition-all duration-200
                           hover:-translate-y-0.5 hover:bg-blue-500 hover:text-white"
              >
                Details
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT: Quick Actions */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Quick Actions</h2>

        {/* New Request */}
        <Link to="newrequest"><div
          className="bg-blue-600 text-white rounded-2xl p-5
                     transition-all duration-300 my-5
                     hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl
                            flex items-center justify-center">
              <FaPlus />
            </div>
            
              <div>
                <h3 className="font-semibold">New Repair Request</h3>
                <p className="text-sm text-blue-100">
                  Submit a new request
                </p>
              </div>
            
          </div>
        </div></Link>

        {/* Messages */}
        <div
          className="bg-white border border-gray-200 rounded-2xl p-5
                     flex justify-between items-center
                     transition-all duration-300
                     hover:-translate-y-1 hover:shadow-md"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl
                            flex items-center justify-center">
              <FiMessageSquare className="text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold">Messages</h3>
              <p className="text-sm text-gray-500">Chat with vendors</p>
            </div>
          </div>
          <span className="bg-green-500 text-white text-xs w-6 h-6
                           flex items-center justify-center rounded-full">
            2
          </span>
        </div>

        {/* Notifications */}
        <div
          className="bg-white border border-gray-200 rounded-2xl p-5
                     flex justify-between items-center
                     transition-all duration-300
                     hover:-translate-y-1 hover:shadow-md"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl
                            flex items-center justify-center">
              <FaRegBell className="text-orange-600" />
            </div>
            <div>
              <h3 className="font-semibold">Notifications</h3>
              <p className="text-sm text-gray-500">Stay updated</p>
            </div>
          </div>
          <span className="bg-orange-500 text-white text-xs w-6 h-6
                           flex items-center justify-center rounded-full">
            5
          </span>
        </div>

        {/* Track Repairs */}
        <div
          className="bg-white border border-gray-200 rounded-2xl p-5
                     transition-all duration-300
                     hover:-translate-y-1 hover:shadow-md"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl
                            flex items-center justify-center">
              <HiTrendingUp className="text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold">Track Repairs</h3>
              <p className="text-sm text-gray-500">
                View all statuses
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
      </div>
  );
};

export default UserDashboard;
