import { useSelector } from "react-redux";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Profile() {
  const user = useSelector((state) => state.auth.user);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle>Your Info</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Name: {user?.name}</p>
          <p>Email: {user?.email}</p>
        </CardContent>
      </Card>
    </div>
  );
}
