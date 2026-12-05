import { Routes, Route, Navigate } from "react-router";
import Login from "./Pages/Login.jsx";
import Register from "./Pages/Register.jsx";
import Chat from "./Pages/Chat.jsx";
import PublicRoutes from "./Pages/PublicRoutes.jsx";
import ProtectedRoutes from "./Pages/ProtectedRoutes.jsx";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/chat" replace />} />
      <Route
        path="register"
        element={
          <PublicRoutes>
            <Register></Register>
          </PublicRoutes>
        }
      ></Route>
      <Route
        path="/login"
        element={
          <PublicRoutes>
            <Login />
          </PublicRoutes>
        }
      />

      <Route
        path="/chat"
        element={
          <ProtectedRoutes>
            <Chat />
          </ProtectedRoutes>
        }
      />
    </Routes>
  );
}

export default App;
