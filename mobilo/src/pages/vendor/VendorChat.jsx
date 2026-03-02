import React, { useState } from "react";

const VendorChat = () => {
  const [selectedVendor, setSelectedVendor] = useState("Vendor One");
  const [message, setMessage] = useState("");

  const vendors = [
    {
      name: "Vendor One",
      lastMessage: "Your order has been shipped.",
      chat: [
        { sender: "vendor", text: "Hello! Your order is confirmed.", time: "9:00 AM" },
        { sender: "user", text: "Great, when will it arrive?", time: "9:05 AM" },
        { sender: "vendor", text: "It will arrive tomorrow.", time: "9:07 AM" },
      ],
    },
    {
      name: "Vendor Two",
      lastMessage: "Can you share the invoice?",
      chat: [
        { sender: "vendor", text: "Please share the invoice copy.", time: "8:30 AM" },
      ],
    },
  ];

  const currentChat = vendors.find(v => v.name === selectedVendor);

  const handleSend = () => {
    if (!message.trim()) return;

    currentChat.chat.push({
      sender: "user",
      text: message,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });

    setMessage("");
  };

  return (
    <div className="flex h-[90vh] bg-gray-100 rounded-xl overflow-hidden shadow-lg px-24 ">

      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 p-5">
        <h2 className="text-xl font-semibold mb-6">Vendors</h2>

        {vendors.map((vendor, index) => (
          <div
            key={index}
            onClick={() => setSelectedVendor(vendor.name)}
            className={`flex items-center p-3 rounded-lg cursor-pointer mb-3 transition 
              ${selectedVendor === vendor.name 
                ? "bg-blue-100" 
                : "hover:bg-gray-100"}`}
          >
            <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold mr-3">
              {vendor.name.charAt(0)}
            </div>

            <div>
              <div className="font-medium">{vendor.name}</div>
              <div className="text-sm text-gray-500 truncate w-48">
                {vendor.lastMessage}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chat Section */}
      <div className="flex flex-col flex-1 bg-gray-50">

        {/* Header */}
        <div className="bg-white px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">{selectedVendor}</h3>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {currentChat.chat.map((msg, index) => (
            <div
              key={index}
              className={`max-w-xs md:max-w-md px-4 py-2 rounded-2xl text-sm 
                ${msg.sender === "user"
                  ? "ml-auto bg-blue-500 text-white rounded-br-none"
                  : "bg-gray-200 text-gray-800 rounded-bl-none"
                }`}
            >
              <div>{msg.text}</div>
              <div className="text-[10px] mt-1 opacity-70 text-right">
                {msg.time}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="bg-white p-4 border-t border-gray-200 flex items-center">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 border border-gray-300 rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            className="ml-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-md transition"
          >
            ➤
          </button>
        </div>

      </div>
    </div>
  );
};

export default VendorChat;
