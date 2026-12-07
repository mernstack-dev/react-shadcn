import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  { title: "Fast", text: "Built with Vite + React." },
  { title: "Styled", text: "Tailwind CSS + shadcn/ui." },
  { title: "State", text: "Redux Toolkit for auth." },
];

export default function Features() {
  return (
    <div className="py-10 grid gap-4 sm:grid-cols-3">
      {features.map((f) => (
        <Card key={f.title}>
          <CardHeader>
            <CardTitle>{f.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{f.text}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
