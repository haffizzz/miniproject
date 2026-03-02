import React from "react";
import img from "../images/logo.png";
import img1 from "../images/logo2.png";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../api/api";
import { toast } from "react-toastify";




const Login = () => {
  const[FormData,setFormData] = useState({
    email:"",
    password:""
  })
  const navigate = useNavigate();

  const handlechange = (e) => {
    setFormData({
      ...FormData,
      [e.target.name]:e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await loginUser(FormData);
      console.log("Login successful:", response.data);
      toast.success("Login successful!");
      const user = response.data;

      localStorage.setItem("token", user.token);
      localStorage.setItem("userId", user._id);
      localStorage.setItem("user", JSON.stringify(user));
      setTimeout(() => {
        if(user.usertype === "vendor") {
          navigate("/vendor");

        }else {
          navigate("/dashboard");
        }
      },100);
    } catch (e) {
      console.error("Login failed:", e);
      toast.error("Login Failed: " + (e.response?.data?.message || e.message));
    }
  }

  return (
    <div className="min-h-screen flex">
      
      {/* LEFT SIDE */}
      <div className="w-full md:w-1/2 bg-white flex flex-col justify-center px-10 md:px-20">


        <div className="flex items-center gap-3 mb-10">
          <img src={img} alt="logo" className="w-10 h-10 rounded-xl" />
          <span className="text-xl font-bold text-gray-900">Mobilo</span>
        </div>


        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Welcome back
        </h1>
        <p className="text-gray-500 mb-8">
          Sign in to your account to continue
        </p>


        <form className="space-y-5 max-w-md text-gray-700" onSubmit={handleSubmit}>

          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={FormData.email}
              onChange={handlechange}
              placeholder="Enter your email"
              className="w-full px-4 py-3 text-gray-600 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={FormData.password}
              onChange={handlechange}
              placeholder="Enter your password"
              className="w-full px-4 py-3 text-gray-600 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>


          <div className="flex items-center justify-between bg-white">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" className="w-4 h-4 bg-white" />
              Remember me
            </label>
            <a href="#" className="text-sm text-blue-600 cursor-pointer hover:underline">
              Forgot password?
            </a>
          </div>


          <button
            type="submit"
            className="bg-blue-600 w-full text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all ease-in-out">
            Sign In
          </button>
        </form>


        <h2 className="flex mt-6 text-m text-gray-600 justify-center mr-44 gap-2">
          Don’t have an account?{" "}
        <Link to="/signup"><span className="text-blue-600 font-medium cursor-pointer hover:underline">
            Sign up
          </span>
        </Link>
        </h2>
      </div>

      {/* RIGHT SIDE */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-slate-900 to-slate-800 items-center justify-center text-white px-20">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-white/10 flex items-center justify-center">
            <img className="rounded-3xl h-20" src={img1} alt="" />
          </div>
          <h2 className="text-3xl font-bold mb-4">
            Manage Your Repairs
          </h2>
          <p className="text-gray-300">
            Track your repair requests, communicate with vendors, and manage
            everything from one dashboard.
          </p>
          
        </div>
      </div> 
    </div>
  );
};

export default Login;
