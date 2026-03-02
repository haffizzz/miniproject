const CTA = () => {
  return (
     <div className=" text-center px-6 bg-gray-800 py-20 ">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Ready to Get Your Device Fixed?
        </h2>

        {/* Subtitle */}
        <p className="mt-5 text-gray-300 text-lg">
          Join thousands of satisfied customers. Start your repair request today.
        </p>

        {/* Single Button */}
        <div className="mt-10">
          <button className="inline-flex items-center gap-2 px-8 py-4
                             bg-blue-600 hover:bg-blue-700
                             text-white text-lg font-semibold
                             rounded-xl shadow-lg transition-all ease-in-out hover:-translate-y-1">
            Get Started Now
            <span className="text-xl">→</span>
          </button>
        </div>

      </div>
  );
};

export default CTA;
