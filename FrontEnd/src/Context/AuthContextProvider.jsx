import { useState, useEffect } from "react";
import AuthContext from "./AuthContext.js";

function AuthContextProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_URL = import.meta.env.VITE_API_URL;
  const fetchUser = async () => {
    try {
      // Send the request get information
      const response = await fetch(`${API_URL}/api/auth/me`, {
        credentials: "include",
      });
      const data = await response.json();
      // If user not logged in we set this
      if (!response.ok) {
        setUser(null);
        return;
      }
      // If user logged in and token is still valid

      setUser({
        id: data.user.userId,
        name: data.user.name,
        email: data.user.email,
      });
    } catch (err) {
      console.error("Failed to fetch user:", err.message);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchUser();
  }, []);
  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContextProvider;
