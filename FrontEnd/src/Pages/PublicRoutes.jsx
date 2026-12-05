import React from "react";
import AuthContext from "../Context/AuthContext.js";
import { useContext } from "react";
import { Navigate } from "react-router";

function PublicRoutes({ children }) {
  const { user, loading } = useContext(AuthContext);

  // Wait until authentication check is complete
  if (loading === true) {
    return <div>Loading ....</div>;
  }

  // Redirect authenticated users to Chat
  else if (user !== null) {
    return <Navigate to="/chat" replace />;
  }

  // Allow unauthenticated users
  else {
    return children;
  }
}

export default PublicRoutes;
