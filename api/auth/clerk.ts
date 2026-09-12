import { createClerkClient } from "@clerk/backend";
import { publishableKeyFromHost } from "@clerk/shared/keys";
import type { User } from "@db/schema";
import { env } from "../lib/env";
import { findOrCreateUserFromClerkClaims } from "../queries/users";

const clerkClient = createClerkClient({
  secretKey: env.clerkSecretKey,
  publishableKey: env.clerkPublishableKey,
});

function clerkClientForRequest(request: Request) {
  return createClerkClient({
    secretKey: env.clerkSecretKey,
    publishableKey: publishableKeyFromHost(
      new URL(request.url).hostname,
      env.clerkPublishableKey,
    ),
  });
}

export type ClerkRequestAuth = {
  auth: ReturnType<Awaited<ReturnType<typeof clerkClient.authenticateRequest>>["toAuth"]>;
  user: User;
};

export async function authenticateClerkRequest(
  request: Request,
): Promise<ClerkRequestAuth | undefined> {
  const state = await clerkClientForRequest(request).authenticateRequest(request, {
    acceptsToken: "session_token",
  });

  if (!state.isAuthenticated) return undefined;

  const auth = state.toAuth();
  if (!auth.isAuthenticated) return undefined;

  const claims = auth.sessionClaims as Record<string, unknown> | null;
  const unionId = typeof claims?.userId === "string" ? claims.userId : "";
  if (!unionId) {
    throw new Error("Authenticated Clerk session is missing sessionClaims.userId");
  }

  const user = await findOrCreateUserFromClerkClaims({
    unionId,
    email: typeof claims?.email === "string" ? claims.email : null,
    firstName: typeof claims?.firstName === "string" ? claims.firstName : null,
    lastName: typeof claims?.lastName === "string" ? claims.lastName : null,
  });

  return { auth, user };
}