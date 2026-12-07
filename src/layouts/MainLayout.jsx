import { Link, NavLink, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { Button } from "@/components/ui/button";

export default function MainLayout() {
  const token = useSelector((state) => state.auth.token);

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <nav className="max-w-5xl mx-auto flex items-center gap-6 p-4">
          <Link to="/" className="font-bold">My App</Link>
          <NavLink to="/" className="text-sm text-muted-foreground">Home</NavLink>
          <NavLink to="/features" className="text-sm text-muted-foreground">Features</NavLink>
          <NavLink to="/pricing" className="text-sm text-muted-foreground">Pricing</NavLink>
          {token ? (
            <Button asChild className="ml-auto">
              <Link to="/dashboard">Dashboard</Link>
            </Button>
          ) : (
            <Button asChild className="ml-auto">
              <Link to="/auth/login">Login</Link>
            </Button>
          )}
        </nav>
      </header>

      <main className="max-w-5xl mx-auto p-4">
        <Outlet />
      </main>
    </div>
  );
}
