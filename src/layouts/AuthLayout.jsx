import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { Package2 } from "lucide-react";

export default function AuthLayout() {
  const token = useSelector((state) => state.auth.token);

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="flex min-h-screen">
      <div className="hidden w-1/2 flex-col justify-between bg-zinc-950 p-10 text-white lg:flex">
        <div className="flex items-center gap-2 text-lg font-bold">
          <Package2 className="h-6 w-6" />
          Acme Inc
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-bold leading-tight">
            Manage your business from one place.
          </h1>
          <p className="text-zinc-400">
            Sign in to access your dashboard, track analytics, and manage your
            team — all in a single platform.
          </p>
        </div>
        <p className="text-sm text-zinc-500">© {new Date().getFullYear()} Acme Inc</p>
      </div>

      <div className="flex w-full items-center justify-center p-6 lg:w-1/2">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
