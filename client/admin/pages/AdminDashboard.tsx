import React from "react";
import StatCard from "../components/StatCard";
import { Users, Droplets, MessageSquare } from "lucide-react";

const AdminDashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Donors" value="124" icon={<Droplets className="text-red-500" />} />
        <StatCard title="Active Requests" value="12" icon={<MessageSquare className="text-blue-500" />} />
        <StatCard title="Total Users" value="450" icon={<Users className="text-green-500" />} />
      </div>
      {/* Add a chart or recent activity list below */}
    </div>
  );
};

export default AdminDashboard;