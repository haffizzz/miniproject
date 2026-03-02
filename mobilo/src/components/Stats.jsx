const Stats = () => {
  return (
    <div className="py-20 bg-gray-100 text-center">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
        {[
          ["50,000+", "Happy Customers"],
          ["1,000+", "Expert Vendors"],
          ["24 hrs", "Avg Repair Time"],
          ["4.9/5", "Customer Rating"],
        ].map(([value, label]) => (
          <div key={label}>
            <h3 className="text-4xl font-bold text-blue-600">{value}</h3>
            <p className="mt-2 text-gray-600">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;
