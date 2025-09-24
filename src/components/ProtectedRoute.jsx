// ProtectedRoute.js
import { Navigate } from "react-router";
import { useAuth } from "../AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
   if (user === undefined) {
    return null; // or a loader
  }

  return user ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;