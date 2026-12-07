import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, CheckCircle2, Lock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const highlights = [
  {
    icon: Zap,
    title: "Lightning fast",
    description: "Built with Vite and React for an instant development and production experience.",
  },
  {
    icon: BarChart3,
    title: "Analytics built in",
    description: "Track traffic, revenue, and engagement from a single dashboard.",
  },
  {
    icon: Lock,
    title: "Secure by default",
    description: "Session handling and protected routes are wired up out of the box.",
  },
];

export default function Home() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-20 text-center md:py-28">
        <Badge variant="secondary" className="mb-4">
          <CheckCircle2 className="mr-1 h-3 w-3" /> Now in public beta
        </Badge>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
          The complete platform for your business
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Acme gives you everything you need to launch, measure, and grow —
          dashboards, analytics, and team management in one place.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link to="/auth/register">
              Get started free <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/features">See features</Link>
          </Button>
        </div>
      </section>

      <section className="border-t bg-muted/40 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-3">
          {highlights.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <item.icon className="mb-2 h-8 w-8" />
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
