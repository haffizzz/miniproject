import { FaSearch, FaPhoneAlt, FaEllipsisV, FaPaperPlane } from "react-icons/fa";

const Messages = () => {
  return (
    <div className="bg-[#f5f6f8] min-h-screen px-24">
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[28px] font-semibold text-[#1f2937]">
          Messages
        </h1>
        <p className="text-[#6b7280] text-[15px] mt-1">
          Chat with your assigned vendors
        </p>
      </div>

      {/* Main Container */}
      <div className="bg-white border border-gray-200 rounded-[14px] flex h-[620px] overflow-hidden">

        {/* LEFT SIDEBAR */}
        <div className="w-[35%] border-r border-gray-200">

          {/* Search */}
          <div className="p-5 border-b border-gray-200">
            <div className="relative">
              <FaSearch className="absolute left-4 top-3.5 text-[#9ca3af] text-sm" />
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-[14px] focus:outline-none"
              />
            </div>
          </div>

          {/* Conversation 1 */}
          <div className="flex items-center gap-4 p-5 border-b border-gray-200">
            <div className="w-12 h-12 rounded-full bg-[#e5e7eb] flex items-center justify-center text-blue-500 font-semibold">
              TF
            </div>

            <div className="flex-1">
              <div className="flex justify-between">
                <h3 className="font-semibold text-[#111827]">
                  TechFix Pro
                </h3>
                <span className="text-[13px] text-[#6b7280]">
                  2 min ago
                </span>
              </div>

              <div className="flex justify-between items-center mt-1">
                <p className="text-[#6b7280] text-[14px]">
                  Your device is ready for pickup
                </p>

                <span className="bg-blue-500 text-white text-[12px] px-2 py-0.5 rounded-full">
                  2
                </span>
              </div>
            </div>
          </div>

          {/* Conversation 2 (Active) */}
          <div className="flex items-center gap-4 p-5 bg-[#f3f4f6]">
            <div className="w-12 h-12 rounded-full bg-[#e5e7eb] flex items-center justify-center text-blue-500 font-semibold">
              MC
            </div>

            <div className="flex-1">
              <div className="flex justify-between">
                <h3 className="font-semibold text-[#111827]">
                  Mobile Care Hub
                </h3>
                <span className="text-[13px] text-[#6b7280]">
                  Yesterday
                </span>
              </div>

              <p className="text-[#6b7280] text-[14px] mt-1">
                Thanks for your business!
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT CHAT AREA */}
        <div className="flex-1 flex flex-col">

          {/* Chat Header */}
          <div className="flex items-center justify-between p-5 border-b border-gray-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#e5e7eb] flex items-center justify-center text-blue-500 font-semibold">
                MC
              </div>
              <div>
                <h3 className="font-semibold text-[#111827]">
                  Mobile Care Hub
                </h3>
                <p className="text-[14px] text-[#6b7280]">Online</p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-[#374151]">
              <FaPhoneAlt />
              <FaEllipsisV />
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-white">

            {/* Incoming */}
            <div className="max-w-[60%] bg-[#f3f4f6] p-4 rounded-xl">
              <p>Thank you for choosing Mobile Care Hub!</p>
              <span className="text-[13px] text-[#6b7280] block mt-2">
                Yesterday
              </span>
            </div>

            {/* Outgoing */}
            <div className="flex justify-end">
              <div className="max-w-[60%] bg-blue-500 text-white p-4 rounded-xl">
                <p>Thanks for the quick service!</p>
                <span className="text-[13px] text-blue-100 block mt-2">
                  Yesterday
                </span>
              </div>
            </div>

            {/* Incoming */}
            <div className="max-w-[60%] bg-[#f3f4f6] p-4 rounded-xl">
              <p>Thanks for your business!</p>
              <span className="text-[13px] text-[#6b7280] block mt-2">
                Yesterday
              </span>
            </div>

          </div>

          {/* Bottom Input Area */}
          <div className="border-t border-gray-200 p-4 flex items-center gap-4">
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-[14px] focus:outline-none"
            />
            <button className="bg-blue-500 text-white p-4 rounded-xl">
              <FaPaperPlane />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Messages;
