import { Navigate, useLocation } from "react-router-dom";
import { getUser } from "../utils/auth.js";

export default function RequireAuth({ children }) {
  const user = getUser();
  const loc = useLocation();

  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  return children;
}
