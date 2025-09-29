// ProtectedRoute.js
import { type JSX } from "react";
import { Navigate } from "react-router";
import { useAuth } from "../AuthContext";

type ProtectedProps = {
  children: JSX.Element;
};

const ProtectedRoute = ({ children }: ProtectedProps): JSX.Element | null=> {
  const { user } = useAuth();
  if (user === undefined) {
    return null; // or a loader
  }

  return user ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
