import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { auth } from "../../firebase/firebaseConfig";
import { checkAdminPrivileges } from "../adminAuth";

const ProtectedAdminRoutes = () => {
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

  if (isAdmin === null) return <div>Loading...</div>;

  return isAdmin ? <Outlet /> : <Navigate to="/admin/login" />;
};

export default ProtectedAdminRoutes;