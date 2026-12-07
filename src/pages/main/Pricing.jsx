import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  { name: "Free", price: "$0" },
  { name: "Pro", price: "$10" },
  { name: "Team", price: "$25" },
];

export default function Pricing() {
  return (
    <div className="py-10 grid gap-4 sm:grid-cols-3">
      {plans.map((p) => (
        <Card key={p.name}>
          <CardHeader>
            <CardTitle>{p.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{p.price}/mo</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
