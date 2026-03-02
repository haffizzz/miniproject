import { Star } from "lucide-react";

const VendorCompletedJobs = () => {
  const jobs = [
    {
      id: "REP-090",
      customer: "Alice Brown",
      device: "iPhone 13",
      issue: "Screen",
      date: "Dec 20, 2025",
      cost: "$149",
      rating: 5,
    },
    {
      id: "REP-085",
      customer: "Bob Wilson",
      device: "Pixel 7",
      issue: "Battery",
      date: "Dec 18, 2025",
      cost: "$79",
      rating: 4,
    },
    {
      id: "REP-080",
      customer: "Carol Davis",
      device: "Galaxy S22",
      issue: "Camera",
      date: "Dec 15, 2025",
      cost: "$129",
      rating: 5,
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen px-24">
      {/* TITLE */}
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">
        Completed Jobs
      </h1>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Total Completed */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-gray-900">3</div>
          <div className="text-gray-600 mt-1">Total Completed</div>
        </div>

        {/* Earnings */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="text-2xl font-bold text-gray-900">$357</div>
          <div className="text-gray-600 mt-1">Total Earnings</div>
        </div>

        {/* Rating */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-1 text-2xl font-bold text-gray-900">
            4.7 <Star size={20} className="text-yellow-500 fill-yellow-500" />
          </div>
          <div className="text-gray-600 mt-1">Avg Rating</div>
        </div>
      </div>

      {/* TABLE CARD */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          {/* HEADER */}
          <thead className="text-left text-gray-600">
            <tr className="border-b border-gray-200">
              <th className="p-5 font-medium">ID</th>
              <th className="p-5 font-medium">Customer</th>
              <th className="p-5 font-medium">Device</th>
              <th className="p-5 font-medium">Issue</th>
              <th className="p-5 font-medium">Date</th>
              <th className="p-5 font-medium">Cost</th>
              <th className="p-5 font-medium">Rating</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {jobs.map((job) => (
              <tr
                key={job.id}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="p-5 text-gray-900">{job.id}</td>
                <td className="p-5 text-gray-900">{job.customer}</td>
                <td className="p-5 text-gray-900">{job.device}</td>
                <td className="p-5 text-gray-900">{job.issue}</td>
                <td className="p-5 text-gray-900">{job.date}</td>
                <td className="p-5 text-gray-900">{job.cost}</td>

                <td className="p-5 flex items-center gap-1 text-gray-900">
                  {job.rating}
                  <Star
                    size={16}
                    className="text-yellow-500 fill-yellow-500"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VendorCompletedJobs;
