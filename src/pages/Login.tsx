import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle>Welcome</CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            className="w-full"
            size="lg"
            onClick={() => {
              window.location.href = "/api/login";
            }}
          >
            Sign in
          </Button>
          <p className="mt-3 text-center text-sm text-muted-foreground">
            Continue with Google, Apple, GitHub, or email
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
