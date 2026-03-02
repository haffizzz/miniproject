import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import About from "./pages/About";
import UserLayout from "./layouts/UserLayout";

import UserDashboard from "./pages/user/UserDashboard";
import NewRequest from "./pages/user/NewRequest";
import RepairStatus from "./pages/user/RepairStatus";
import RepairHistory from "./pages/user/RepairHistory";
import Messages from "./pages/user/Messages";
import VendorLayout from "./layouts/VendorLayout";
import VendorDashboard from "./pages/vendor/VendorDashboard";
import AssignedRequests from "./pages/vendor/AssignedRequests";
import VendorUpdateStatus from "./pages/vendor/VendorUpdateStatus";
import VendorCompletedJobs from "./pages/vendor/VendorCompletedJobs";
import VendorChat from "./pages/vendor/VendorChat";
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminVendors from "./pages/admin/AdminVendors";
import { ToastContainer } from "react-toastify";
import AcceptReq from "./pages/vendor/AcceptReq";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/about" element={<About />} />
        

        {/* USER */}
        <Route path="/dashboard" element={<UserLayout />}>
          <Route index element={<UserDashboard />} />
          <Route path="newrequest" element={<NewRequest/>}/>
          <Route path="repairstatus" element={<RepairStatus/>}/>
          <Route path="history" element={<RepairHistory/>}/>
          <Route path="messages" element={<Messages/>}/>
        </Route>

        {/* VENDOR */}
        <Route path="/vendor" element={<VendorLayout />}>
          <Route index element={<VendorDashboard/>} />
          <Route path="assigned" element={<AssignedRequests />} />
          <Route path="update" element={<VendorUpdateStatus />} />
          <Route path="completed" element={<VendorCompletedJobs />} />
          <Route path="chat" element={<VendorChat />} />
        </Route>

        {/* ADMIN */}
        <Route path="/admin" element={<AdminLayout />} >
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers/>} />
          <Route path="vendors" element={<AdminVendors/>} />
        </Route>
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
};

export default App;
