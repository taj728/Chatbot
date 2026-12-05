import React from "react";
import AuthContext from "../Context/AuthContext.js";
import { useContext } from "react";
import { Navigate } from "react-router";

function ProtectedRoutes({ children }) {
  const { user, loading } = useContext(AuthContext);
  // Wait Until Authentication is complete
  if (loading === true) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-black text-white">
        <p className="text-xl font-semibold">Loading...</p>
      </div>
    );
    // Redirect Unauthenticate Users
  } else if (user === null) {
    return <Navigate to="/login" replace></Navigate>;
    // Allow the autheticated Users
  } else {
    return children;
  }
}

export default ProtectedRoutes;
