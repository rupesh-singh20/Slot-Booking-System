import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import ProtectedRoute from "../components/ProtectedRoute.jsx";

import Home from "../pages/Home.jsx";
import Services from "../pages/Services.jsx";
import ServiceDetails from "../pages/ServiceDetails.jsx";
import SlotSelection from "../pages/SlotSelection.jsx";
import BookingConfirmation from "../pages/BookingConfirmation.jsx";
import Payment from "../pages/Payment.jsx";
import BookingSuccess from "../pages/BookingSuccess.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import BookingDetails from "../pages/BookingDetails.jsx";
import Profile from "../pages/Profile.jsx";
import NotFound from "../pages/NotFound.jsx";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetails />} />
        <Route path="/book/:serviceId/slots" element={<SlotSelection />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes — requires login */}
        <Route element={<ProtectedRoute />}>
          <Route path="/book/:serviceId/confirm" element={<BookingConfirmation />} />
          <Route path="/book/payment" element={<Payment />} />
          <Route path="/booking/success" element={<BookingSuccess />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/bookings/:id" element={<BookingDetails />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
