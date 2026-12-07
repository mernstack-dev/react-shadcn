import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { Button } from "@/components/ui/button";

export default function DashboardLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth/login");
  };

  return (
    <div className="min-h-screen flex">
      <aside className="w-56 border-r p-4">
        <Link to="/" className="font-bold">My App</Link>
        <nav className="mt-6 space-y-1">
          <NavLink to="/dashboard" end className="block px-3 py-2 rounded text-sm">Overview</NavLink>
          <NavLink to="/dashboard/profile" className="block px-3 py-2 rounded text-sm">Profile</NavLink>
          <NavLink to="/dashboard/settings" className="block px-3 py-2 rounded text-sm">Settings</NavLink>
        </nav>
      </aside>

      <main className="flex-1">
        <header className="border-b p-4 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{user?.email}</span>
          <Button variant="outline" size="sm" onClick={handleLogout}>Logout</Button>
        </header>
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
