import React, { useEffect, useState, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { auth } from "../../firebase/firebaseConfig";
import { checkAdminPrivileges } from "../adminAuth";

interface ProtectedAdminRoutesProps {
  children: ReactNode;
}

const ProtectedAdminRoutes = ({ children }: ProtectedAdminRoutesProps) => {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        const adminStatus = await checkAdminPrivileges(user.uid);
        setIsAdmin(adminStatus);
      } else {
        setIsAdmin(false);
      }
    });
    return () => unsubscribe();
  }, []);

  if (isAdmin === null) {
    return (
      <div className="w-full h-screen flex items-center justify-center text-sm text-slate-500">
        Checking admin access...
      </div>
    );
  }

  return isAdmin ? <>{children}</> : <Navigate to="/admin/login" replace />;
};

export default ProtectedAdminRoutes;
