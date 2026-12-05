import React from "react";
import AuthContext from "../Context/AuthContext.js";
import { useContext } from "react";
import { Navigate } from "react-router";

function ProtectedRoutes({ children }) {
  const { user, loading } = useContext(AuthContext);
  // Wait Until Authentication is complete
  if (loading === true) {
    return <div>Loading ....</div>;
    // Redirect Unauthenticate Users
  } else if (user === null) {
    return <Navigate to="/login" replace></Navigate>;
    // Allow the autheticated Users
  } else {
    return children;
  }
}

export default ProtectedRoutes;
