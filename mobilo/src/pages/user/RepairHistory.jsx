import { FaStar, FaSearch, FaDownload, FaEye } from "react-icons/fa";

const RepairHistory = () => {
  return (
    <div className="bg-[#f5f6f8] min-h-screen px-24">

      {/* Title */}
      <div className="mb-6">
        <h1 className="text-[28px] font-semibold text-[#1f2937]">
          Repair History
        </h1>
        <p className="text-[#6b7280] text-[15px] mt-1">
          View all your past repair requests
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-[14px] border border-gray-200 p-6">
          <h2 className="text-[28px] font-semibold text-[#111827]">4</h2>
          <p className="text-[#6b7280] mt-2">Completed Repairs</p>
        </div>

        <div className="bg-white rounded-[14px] border border-gray-200 p-6">
          <h2 className="text-[28px] font-semibold text-[#111827]">$615</h2>
          <p className="text-[#6b7280] mt-2">Total Spent</p>
        </div>

        <div className="bg-white rounded-[14px] border border-gray-200 p-6">
          <div className="flex items-center gap-1">
            <h2 className="text-[28px] font-semibold text-[#111827]">
              4.5
            </h2>
            <FaStar className="text-[#f59e0b]" />
          </div>
          <p className="text-[#6b7280] mt-2">Avg. Rating Given</p>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-[14px] border border-gray-200 p-6">

        {/* Search + Export */}
        <div className="flex justify-between items-center mb-6">
          
          <div className="relative w-[320px]">
            <FaSearch className="absolute left-4 top-3.5 text-[#9ca3af] text-sm" />
            <input
              type="text"
              placeholder="Search repairs..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-[14px] focus:outline-none"
            />
          </div>

          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-[14px]">
            <FaDownload className="text-sm" />
            Export
          </button>
        </div>

        {/* Table */}
        <table className="w-full text-left text-[14px] text-[#374151]">
          <thead>
            <tr className="border-b border-gray-200 text-[#6b7280]">
              <th className="py-3">Request ID</th>
              <th>Device</th>
              <th>Issue</th>
              <th>Vendor</th>
              <th>Date</th>
              <th>Cost</th>
              <th>Status</th>
              <th>Rating</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b border-gray-200">
              <td className="py-4">REP-098</td>
              <td>iPhone 13</td>
              <td>Screen Damage</td>
              <td>TechFix Pro</td>
              <td>Nov 15, 2025</td>
              <td>$149</td>
              <td>
                <span className="px-3 py-1 text-[12px] bg-[#3b82f6] text-white rounded-full">
                  completed
                </span>
              </td>
              <td className="flex items-center gap-1">
                5 <FaStar className="text-[#f59e0b] text-xs" />
              </td>
              <td>
                <FaEye className="text-[#374151]" />
              </td>
            </tr>

            <tr className="border-b border-gray-200">
              <td className="py-4">REP-087</td>
              <td>Samsung S22</td>
              <td>Battery Replacement</td>
              <td>Mobile Care Hub</td>
              <td>Oct 22, 2025</td>
              <td>$79</td>
              <td>
                <span className="px-3 py-1 text-[12px] bg-[#3b82f6] text-white rounded-full">
                  completed
                </span>
              </td>
              <td className="flex items-center gap-1">
                4 <FaStar className="text-[#f59e0b] text-xs" />
              </td>
              <td>
                <FaEye className="text-[#374151]" />
              </td>
            </tr>

            <tr>
              <td className="py-4">REP-065</td>
              <td>OnePlus 10</td>
              <td>Charging Port</td>
              <td>QuickFix Mobile</td>
              <td>Sep 10, 2025</td>
              <td>$59</td>
              <td>
                <span className="px-3 py-1 text-[12px] bg-[#3b82f6] text-white rounded-full">
                  completed
                </span>
              </td>
              <td className="flex items-center gap-1">
                5 <FaStar className="text-[#f59e0b] text-xs" />
              </td>
              <td>
                <FaEye className="text-[#374151]" />
              </td>
            </tr>
          </tbody>
        </table>

      </div>
    </div>
  );
};

export default RepairHistory;
