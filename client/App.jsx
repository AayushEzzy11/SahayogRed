import { BrowserRouter, Routes, Route } from "react-router-dom";

/* USER PAGES */
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import DonorSearch from "./pages/DonorSearch";
import BloodRequest from "./pages/BloodRequest";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

/* ADMIN */
import AdminLogin from "./admin/pages/AdminLogin";
import AdminDashboard from "./admin/pages/AdminDashboard";
import ManageDonors from "./admin/pages/ManageDonors";
import ManageRequests from "./admin/pages/ManageRequests";
import ManageUsers from "./admin/pages/ManageUsers";
import AdminSettings from "./admin/pages/AdminSettings";
import AdminLayout from "./admin/layout/AdminLayout";
import ProtectedAdminRoute from "./admin/components/ProtectedAdminRoutes";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= USER ROUTES ================= */}
        <Route path="/" element={<Index />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/donors" element={<DonorSearch />} />
        <Route path="/request" element={<BloodRequest />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* ================= ADMIN ROUTES ================= */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminLayout />
            </ProtectedAdminRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="donors" element={<ManageDonors />} />
          <Route path="requests" element={<ManageRequests />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* ================= 404 ================= */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}
