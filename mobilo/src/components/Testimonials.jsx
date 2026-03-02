const Testimonials = () => {
  return (
      <div className="max-w-7xl mx-auto px-6 py-28">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our happy customers have to say.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {[
            {
              text: `"Mobilo saved my phone when I thought all was lost! Fast, professional, and affordable. Highly recommend!"`,
              name: "Sarah Johnson",
              role: "Business Owner",
            },
            {
              text: `"The tracking feature is amazing. I could see exactly what was happening with my repair in real-time."`,
              name: "Michael Chen",
              role: "Software Developer",
            },
            {
              text: `"Great prices and the vendor was super friendly. My screen looks brand new!"`,
              name: "Emily Rodriguez",
              role: "Student",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-3xl p-8 bg-white
                         hover:shadow-xl transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 text-yellow-400 mb-4">
                ★ ★ ★ ★ ★
              </div>

              {/* Review */}
              <p className="text-gray-700 leading-relaxed mb-6">
                {item.text}
              </p>

              {/* User */}
              <div>
                <h4 className="font-semibold text-gray-900">
                  {item.name}
                </h4>
                <p className="text-sm text-gray-500">
                  {item.role}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
  );
};

export default Testimonials;
