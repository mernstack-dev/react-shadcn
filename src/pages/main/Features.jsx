import {
  Bell,
  ChartPie,
  FileText,
  Globe,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  { icon: ChartPie, title: "Real-time analytics", description: "Live charts and KPIs so you always know how the business is doing." },
  { icon: Users, title: "Team management", description: "Invite teammates, assign roles, and control access per project." },
  { icon: ShieldCheck, title: "Role-based access", description: "Protected routes and granular permissions out of the box." },
  { icon: Bell, title: "Notifications", description: "Email and in-app alerts for the events that matter to you." },
  { icon: FileText, title: "Exportable reports", description: "Generate and export reports in CSV or PDF with one click." },
  { icon: Globe, title: "Global CDN", description: "Fast performance anywhere in the world, on any device." },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Features</h1>
        <p className="mt-3 text-muted-foreground">
          Everything you need to run and grow your product.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <feature.icon className="mb-2 h-8 w-8" />
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
