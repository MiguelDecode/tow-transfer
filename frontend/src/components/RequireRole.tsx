import { Navigate, Outlet } from "react-router";
import { useMe } from "../hooks/useAuth";
import type { Role } from "../lib/types";

// Only lets users with one of the given roles through.
export default function RequireRole({ roles }: { roles: Role[] }) {
  const me = useMe();

  if (!me.data || !roles.includes(me.data.role)) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}
