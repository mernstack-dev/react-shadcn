import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const values = [
  { title: "Simplicity", description: "We obsess over removing complexity so our users can focus on their work." },
  { title: "Reliability", description: "Uptime and trust come first. We build things that just work." },
  { title: "Transparency", description: "Honest pricing, honest communication, and an open roadmap." },
];

export default function About() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">About us</h1>
        <p className="mt-4 text-muted-foreground">
          We are a small team building tools that help businesses move faster.
          Founded in 2024, Acme Inc serves thousands of customers worldwide.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {values.map((value) => (
          <Card key={value.title}>
            <CardHeader>
              <CardTitle>{value.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
