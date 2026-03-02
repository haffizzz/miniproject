import { Clock, Wrench, CheckCircle2, MessageSquare } from "lucide-react";

const RepairStatus = () => {
  const repairs = [
    {
      id: "REP-001",
      device: "iPhone 14 Pro",
      issue: "Screen Damage",
      status: "in_progress",
      vendor: "TechFix Pro",
      vendorPhone: "+1 234 567 8901",
      estimatedCompletion: "Dec 28, 2025",
      progress: 60,
      timeline: [
        { status: "Request Submitted", date: "Dec 25, 2025", completed: true },
        { status: "Vendor Assigned", date: "Dec 25, 2025", completed: true },
        { status: "Diagnosis Complete", date: "Dec 26, 2025", completed: true },
        { status: "Repair In Progress", date: "Dec 27, 2025", completed: true },
        { status: "Quality Check", date: "Pending", completed: false },
        { status: "Ready for Pickup", date: "Pending", completed: false },
      ],
    },
    
  ];

  const getStatusBadge = (status) => {
    if (status === "pending") {
      return (
        <span className="flex items-center gap-1 text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full text-xs font-medium">
          <Clock size={12} /> Pending
        </span>
      );
    }

    if (status === "in_progress") {
      return (
        <span className="flex items-center gap-1 text-blue-600 bg-blue-100 px-2 py-1 rounded-full text-xs font-medium">
          <Wrench size={12} /> In Progress
        </span>
      );
    }

    if (status === "completed") {
      return (
        <span className="flex items-center gap-1 text-green-600 bg-green-100 px-2 py-1 rounded-full text-xs font-medium">
          <CheckCircle2 size={12} /> Completed
        </span>
      );
    }

    return null;
  };

  return (
    <div className="space-y-8 pl-24 max-w-7xl">
      <div>
        <h1 className="text-2xl font-bold">Repair Status</h1>
        <p className="text-gray-500">
          Track the progress of your repair requests
        </p>
      </div>

      <div className="space-y-6">
        {repairs.map((repair) => (
          <div
            key={repair.id}
            className="bg-white rounded-xl shadow p-6 space-y-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold">{repair.device}</h2>
                  {getStatusBadge(repair.status)}
                </div>
                <p className="text-sm text-gray-500">
                  {repair.id} • {repair.issue}
                </p>
              </div>

              {repair.vendor && (
                <button className="flex items-center gap-1 border px-3 py-1.5 rounded-lg text-sm hover:bg-gray-100">
                  <MessageSquare size={16} />
                  Chat
                </button>
              )}
            </div>

            {/* Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Progress</span>
                <span className="font-medium">{repair.progress}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all"
                  style={{ width: `${repair.progress}%` }}
                />
              </div>
            </div>

            {/* Vendor Info */}
            {repair.vendor && (
              <div className="bg-gray-100 rounded-lg p-4 flex justify-between">
                <div>
                  <p className="font-medium">{repair.vendor}</p>
                  <p className="text-sm text-gray-500">
                    {repair.vendorPhone}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Est. Completion</p>
                  <p className="font-medium">
                    {repair.estimatedCompletion}
                  </p>
                </div>
              </div>
            )}

            {/* Timeline */}
            <div>
              <h4 className="font-medium mb-4">Timeline</h4>
              <div className="relative space-y-4">
                {repair.timeline.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="relative">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          item.completed
                            ? "bg-blue-600"
                            : "bg-gray-300"
                        }`}
                      />
                      {index < repair.timeline.length - 1 && (
                        <div
                          className={`absolute left-1.5 top-3 w-0.5 h-full ${
                            item.completed
                              ? "bg-blue-600"
                              : "bg-gray-300"
                          }`}
                        />
                      )}
                    </div>
                    <div>
                      <p
                        className={`font-medium ${
                          item.completed
                            ? "text-gray-900"
                            : "text-gray-400"
                        }`}
                      >
                        {item.status}
                      </p>
                      <p className="text-sm text-gray-500">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RepairStatus;
