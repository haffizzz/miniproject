const Hero = () => {
  return (
    <section
      id="home"
      className="pt-32 pb-24 bg-gradient-to-br from-blue-50 via-white to-blue-100 text-center"
    >
      <div className="max-w-4xl mx-auto px-6 font-sarif">
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-6">
          📱 #1 Mobile Repair Platform
        </span>

        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Professional Mobile <br />
          <span className="text-blue-600">Repair Services</span>
        </h1>

        <p className="mt-6 text-gray-600 text-lg">
          Connect with verified repair experts. Track your repair in real-time.
          Get your device fixed fast.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <button className="px-8 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all duration-300 ease-out hover:-translate-y-1">
            Start Repair Request →
          </button>
          <button className="px-8 py-3 rounded-xl border border-gray-300 font-semibold hover:bg-gray-100 transition-all duration-300 ease-out hover:-translate-y-1">
            View Services
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
