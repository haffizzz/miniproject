import { FaWrench, FaRegCommentDots, FaStar } from "react-icons/fa";

const VendorNotifications = () => {
  const notifications = [
    {
      id: 1,
      icon: <FaWrench />,
      title: "New Repair Request",
      message: "You've been assigned REP-001 - iPhone 14 Pro screen repair",
      time: "5 min ago",
      isNew: true,
    },
    {
      id: 2,
      icon: <FaRegCommentDots />,
      title: "New Message",
      message: "John Doe sent you a message about their repair",
      time: "1 hour ago",
      isNew: true,
    },
    {
      id: 3,
      icon: <FaStar />,
      title: "New Review",
      message: "Jane Smith left you a 5-star review!",
      time: "2 hours ago",
      isNew: true,
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6">Notifications</h1>

      <div className="bg-white rounded-2xl shadow border overflow-hidden">
        {notifications.map((n, index) => (
          <div
            key={n.id}
            className={`flex items-start gap-4 p-5 ${
              index !== notifications.length - 1
                ? "border-b"
                : ""
            } hover:bg-gray-50 transition`}
          >
            {/* Icon */}
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xl">
              {n.icon}
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h3 className="font-semibold text-gray-800">
                  {n.title}
                </h3>

                {n.isNew && (
                  <span className="text-xs bg-gray-800 text-white px-2 py-0.5 rounded-full">
                    New
                  </span>
                )}
              </div>

              <p className="text-gray-600 text-sm mt-1">
                {n.message}
              </p>

              <p className="text-gray-400 text-sm mt-2">
                {n.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VendorNotifications;
