import img from "../images/logo.png";
import img2 from "../images/logo2.png";
import { useState } from "react";
import { registerUser } from "../api/api";
import { useNavigate } from "react-router-dom";
import { toast } from  "react-toastify";

const SignUp = () => {
  const[FormData,setFormData]=useState({
    name:"",
    email:"",
    password:"",
    phone:"",
    confirmPassword:""
  });
  const navigate = useNavigate();


  const handleChange = (e) => {
    setFormData({
      ...FormData,
      [e.target.name]: e.target.value
    });
  };

  const datawithusertype = {
    ...FormData,
    usertype: "user",
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(FormData.password !== FormData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const response = await registerUser(datawithusertype)
      console.log("Registration successful:", response.data);
      toast.success("Registration successful! Please login to continue.");
      setTimeout(() => {
        navigate("/login");
      },100);

    }catch (e) {
      console.error("Registration failed:", e);
      toast.error("Registration Failed: " + (e.response?.data?.message || e.message));
    }
  }





  return (
    <div className="min-h-screen flex">

      {/* LEFT SECTION */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-slate-900 to-slate-800 items-center justify-center text-white px-20">
        <div className="text-center max-w-md">
          <div className="w-32 h-32 mx-auto mb-6 rounded-4xl bg-white/1 flex items-center justify-center">
            <img src={img2} alt="" />
          </div>
          <h2 className="text-3xl font-bold mb-4">
            Join Mobilo Today
          </h2>
          <p className="text-gray-300">
            Get your devices repaired by verified professionals. Fast,
            reliable, and affordable service guaranteed.
          </p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="w-full md:w-1/2 text-black bg-white flex flex-col justify-center px-10 md:px-40 pt-10">

        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <img src={img} alt="logo" className="w-10 h-10 rounded-xl" />
          <span className="text-xl text-black font-bold">Mobilo</span>
        </div>

        <h2 className="text-3xl font-bold mb-1">Create an account</h2>
        <p className="text-gray-500 mb-8">
          Start your repair journey with us
        </p>

        {/* FORM */}
        <form className="space-y-4 max-w-md text-gray-700" onSubmit={handleSubmit}>
          <label htmlFor="">Full name</label>
          <input
            type="text"
            name="name"
            value={FormData.name}
            placeholder="Enter your Full Name"
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <label htmlFor="">Email</label>
          <input
            type="email"
            name="email"
            value={FormData.email}
            placeholder="Enter your Email"
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <label htmlFor="">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={FormData.phone}
            placeholder="Enter your Phone Number"
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <label htmlFor="">Password</label>
          <input
            type="password"
            name="password"
            value={FormData.password}
            placeholder="Create a Password"
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <label htmlFor="">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={FormData.confirmPassword}
            placeholder="Confirm your Password"
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* TERMS */}
          <label className="flex items-start gap-2 text-sm text-gray-600">
            <input type="checkbox" className="mt-1" />
            <span>
              I agree to the{" "}
              <span className="text-blue-600 cursor-pointer hover:underline">Terms of Service</span>{" "}
              and{" "}
              <span className="text-blue-600 cursor-pointer hover:underline">Privacy Policy</span>
            </span>
          </label>
          

          {/* BUTTONS */}
          <button
            type="submit"
            className="
              w-full bg-blue-600 text-white py-3 rounded-lg font-semibold
              hover:bg-blue-700 transition active:scale-95
            "
          >
            Create Account
          </button>

            <h2 className="mt-4 text-m text-gray-600 justify-center flex pb-11"> 
                Already have an account?{" "}
                <span className="text-blue-600 font-medium cursor-pointer hover:underline">
                  Sign in
                </span>
            </h2>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
