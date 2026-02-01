import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Users, 
  Droplet, 
  ClipboardList, 
  Settings, 
  LogOut 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { auth } from "../../firebase/firebaseConfig";

const menuItems = [
  { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Manage Users", path: "/admin/users", icon: Users },
  { name: "Manage Donors", path: "/admin/donors", icon: Droplet },
  { name: "Blood Requests", path: "/admin/requests", icon: ClipboardList },
  { name: "Settings", path: "/admin/settings", icon: Settings },
];

const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await auth.signOut();
    navigate("/admin/login");
  };

  return (
    <div className="w-64 bg-slate-900 h-screen text-white flex flex-col p-4">
      <div className="mb-8 px-2">
        <h1 className="text-xl font-bold text-red-500">Admin Panel</h1>
        <p className="text-xs text-slate-400 font-mono">projectAyushhhhh</p>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
              location.pathname === item.path 
                ? "bg-red-600 text-white" 
                : "hover:bg-slate-800 text-slate-300"
            )}
          >
            <item.icon size={20} />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-3 py-2 mt-auto text-slate-400 hover:text-white transition-colors"
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </div>
  );
};

export default AdminSidebar;
