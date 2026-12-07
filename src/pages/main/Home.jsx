import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-4xl font-bold">Welcome to My App</h1>
      <p className="mt-4 text-muted-foreground">A simple React + Tailwind + Redux project.</p>
      <Button asChild className="mt-6">
        <Link to="/auth/register">Get Started</Link>
      </Button>
    </div>
  );
}
