import { ChevronDown } from "lucide-react";

const VendorUpdateStatus = () => {
  const repairs = [
    {
      id: "REP-002",
      status: "accepted",
      customer: "Jane Smith",
      device: "Samsung S23",
      issue: "Battery",
    },
    
  ];

  const statusStyles = {
    accepted: "bg-blue-500 text-white",
    in_progress: "bg-blue-500 text-white",
  };

  return (
    <div className="bg-gray-100 min-h-screen px-24">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">
        Update Repair Status
      </h1>

      <div className="space-y-5">
        {repairs.map((r) => (
          <div
            key={r.id}
            className="bg-white border border-gray-200 rounded-xl p-6 flex items-center justify-between shadow-sm"
          >
            {/* LEFT */}
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-lg font-semibold text-gray-900">
                  {r.id}
                </h2>

                <span
                  className={`px-3 py-1 text-sm rounded-full font-medium ${statusStyles[r.status]}`}
                >
                  {r.status}
                </span>
              </div>

              <p className="text-gray-600">
                {r.customer} • {r.device} • {r.issue}
              </p>
            </div>

            {/* RIGHT */}
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50">
              Update status
              <ChevronDown size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VendorUpdateStatus;
