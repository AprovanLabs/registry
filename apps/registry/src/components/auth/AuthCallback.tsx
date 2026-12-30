/**
 * Standalone OIDC PKCE callback at `/auth/callback`.
 */

import { XCircleIcon } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { completeStandaloneOidcSignIn } from "@/lib/session/standalone";
import { withBasePath } from "@/lib/site";

type Status = "processing" | "error";

export function AuthCallback() {
  const [status, setStatus] = React.useState<Status>("processing");
  const [message, setMessage] = React.useState("");

  React.useEffect(() => {
    void (async () => {
      try {
        await completeStandaloneOidcSignIn();
        const fallback = withBasePath("/account/");
        window.location.replace(fallback);
      } catch (err) {
        setStatus("error");
        setMessage(err instanceof Error ? err.message : "Sign-in failed.");
      }
    })();
  }, []);

  if (status === "error") return <ErrorCard message={message} />;
  return <SigningInCard />;
}

function SigningInCard() {
  return (
    <div className="mx-auto max-w-sm">
      <Card>
        <CardHeader>
          <CardTitle>Signing in…</CardTitle>
          <CardDescription>Completing authentication.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-2 w-full animate-pulse rounded bg-muted" />
        </CardContent>
      </Card>
    </div>
  );
}

function ErrorCard({ message }: { message: string }) {
  return (
    <div className="mx-auto max-w-sm">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <XCircleIcon className="size-5 text-destructive" />
            <CardTitle>Sign-in failed</CardTitle>
          </div>
          <CardDescription>{message}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild variant="outline">
            <a href={withBasePath("/account/")}>Back to account</a>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
