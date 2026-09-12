import type { FetchCreateContextFnOptions } from "@trpc/server/adapters/fetch";
import type { User } from "@db/schema";
import type { SessionAuthObject } from "@clerk/backend";
import { authenticateClerkRequest } from "./auth/clerk";

export type TrpcContext = {
  req: Request;
  resHeaders: Headers;
  user?: User;
  auth?: SessionAuthObject;
};

export async function createContext(
  opts: FetchCreateContextFnOptions,
): Promise<TrpcContext> {
  const ctx: TrpcContext = { req: opts.req, resHeaders: opts.resHeaders };
  try {
    const authenticated = await authenticateClerkRequest(opts.req);
    if (authenticated) {
      ctx.user = authenticated.user;
      if (authenticated.auth) {
        ctx.auth = authenticated.auth;
      }
    }
  } catch {
    // Authentication is optional here
  }
  return ctx;
}
