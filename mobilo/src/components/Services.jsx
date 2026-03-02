import { FaDisplay } from "react-icons/fa6";
import { IoIosBatteryDead } from "react-icons/io";
import { BsMotherboard } from "react-icons/bs";
import { GiGroupedDrops } from "react-icons/gi";
import { GiAutoRepair } from "react-icons/gi";
import { FaShield } from "react-icons/fa6";


const Services = () => {
  return (
    <section id="services" className="py-20 bg-white space-y-10">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-5 text-black">
          Our Repair Services
        </h2>
        <p className="text-gray-500 text-center">
          From screen repairs to water damage recovery, we've got all your 
          mobile repair needs <br />
          covered.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4  text-black px-16">
        <div className="border border-gray-200 p-7 space-y-3 rounded-2xl hover:shadow-lg  transition group">
          <h2 className="text-2xl text-blue-400 bg-blue-100 w-fit p-4 rounded-2xl group-hover:bg-blue-200"><FaDisplay /></h2>
          <h2 className="text-2xl font-bold">Screen Repair</h2>
          <p className="text-gray-500 ">Cracked or damaged screen? We'll fix it like new.</p>
        </div>
        <div className="border border-gray-200 p-7 space-y-3 rounded-2xl hover:shadow-lg  transition group">
          <h2 className="text-2xl text-blue-400 bg-blue-100 w-fit p-4 rounded-2xl group-hover:bg-blue-200"><IoIosBatteryDead /></h2>
          <h2 className="text-2xl font-bold">Mobile Repair</h2>
          <p className="text-gray-500 ">Comprehensive mobile device repairs.</p>
        </div>
        <div className="border border-gray-200 p-7 space-y-3 rounded-2xl hover:shadow-lg  transition group">
          <h2 className="text-2xl text-blue-400 bg-blue-100 w-fit p-4 rounded-2xl group-hover:bg-blue-200"><BsMotherboard /></h2>
          <h2 className="text-2xl font-bold">Screen Replacement</h2>
          <p className="text-gray-500 ">Replace your screen with a new one.</p>
        </div>
        <div className="border border-gray-200 p-7 space-y-3 rounded-2xl hover:shadow-lg  transition group">
          <h2 className="text-2xl text-blue-400 bg-blue-100 w-fit p-4 rounded-2xl group-hover:bg-blue-200"><GiGroupedDrops /></h2>
          <h2 className="text-2xl font-bold">Battery Issues</h2>
          <p className="text-gray-500 ">Fix battery problems and restore performance.</p>
        </div>
        <div className="border border-gray-200 p-7 space-y-3 rounded-2xl hover:shadow-lg  transition group">
          <h2 className="text-2xl text-blue-400 bg-blue-100 w-fit p-4 rounded-2xl group-hover:bg-blue-200"><GiAutoRepair /></h2>
          <h2 className="text-2xl font-bold">Software Fixes</h2>
          <p className="text-gray-500 ">Resolve software bugs and crashes.</p>
        </div>
        <div className="border border-gray-200 p-7 space-y-3 rounded-2xl hover:shadow-lg  transition group">
          <h2 className="text-2xl text-blue-400 bg-blue-100 w-fit p-4 rounded-2xl group-hover:bg-blue-200"><FaShield /></h2>
          <h2 className="text-2xl font-bold">Data Recovery</h2>
          <p className="text-gray-500 ">Recover lost or deleted data safely.</p>
        </div>
      </div>
      <button className="flex items-center  mx-auto gap-2 px-12 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all duration-300 ease-out hover:-translate-y-1">
        View All Services →</button>
    </section>
    );
};

export default Services;
