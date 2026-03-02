

const HowItWorks = () => {
  return (
    <div className="py-20 px-6 bg-gray-100">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            How It Works
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Getting your device repaired is simple with Mobilo.
            Follow these easy steps.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {[
            {
              id: 1,
              title: "Submit Request",
              desc: "Describe your issue and upload photos of your device.",
            },
            {
              id: 2,
              title: "Get Matched",
              desc: "We assign a verified expert vendor to handle your repair.",
            },
            {
              id: 3,
              title: "Track Progress",
              desc: "Monitor your repair status in real-time through our platform.",
            },
            {
              id: 4,
              title: "Device Fixed",
              desc: "Get your device back, good as new with warranty.",
            },
          ].map((step) => (
            <div
              key={step.id}
              className="bg-gray-50 border border-gray-200 rounded-3xl p-8 text-center
                         hover:shadow-xl transition-all duration-300"
            >
              {/* Number */}
              <div className="mx-auto w-16 h-16 rounded-2xl bg-blue-600 text-white
                              flex items-center justify-center text-2xl font-bold shadow-md">
                {step.id}
              </div>

              {/* Title */}
              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm text-gray-500">
                {step.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
  );
};

export default HowItWorks;
