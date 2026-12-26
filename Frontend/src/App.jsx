import { Routes, Route } from "react-router-dom";
import React from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import DonorDashboard from "./pages/DonorDashboard";
import BeneficiaryDashboard from "./pages/BeneficiaryDashboard";
import VolunteerDashboard from "./pages/VolunteerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminDonations from "./pages/AdminDonations";
import AdminRequests from "./pages/AdminRequests";

import AddDonation from "./pages/AddDonation";
import BrowseDonations from "./pages/BrowseDonations";
import RequestFood from "./pages/RequestFood";
import Reports from "./pages/Reports";

import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/donor"
          element={
            <PrivateRoute>
              <DonorDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/beneficiary"
          element={
            <PrivateRoute>
              <BeneficiaryDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/volunteer"
          element={
            <PrivateRoute>
              <VolunteerDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <AdminDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <PrivateRoute>
              <AdminUsers />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/donations"
          element={
            <PrivateRoute>
              <AdminDonations />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/requests"
          element={
            <PrivateRoute>
              <AdminRequests />
            </PrivateRoute>
          }
        />

        <Route
          path="/add-donation"
          element={
            <PrivateRoute>
              <AddDonation />
            </PrivateRoute>
          }
        />

        <Route
          path="/browse-donations"
          element={
            <PrivateRoute>
              <BrowseDonations />
            </PrivateRoute>
          }
        />

        <Route
          path="/request-food"
          element={
            <PrivateRoute>
              <RequestFood />
            </PrivateRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <PrivateRoute>
              <Reports />
            </PrivateRoute>
          }
        />

      </Routes>

    </>
  );
}

export default App;