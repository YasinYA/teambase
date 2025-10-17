import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";
import { checkArcjet } from "@/lib/arcjet";

const authHandlers = toNextJsHandler(auth);

export const { GET } = authHandlers;

export async function POST(request: Request) {
  // request body is also read by better auth. So we need to clone it.
  const clonedReqest = request.clone();
  const decision = await checkArcjet(request);

  if (decision && decision.isDenied()) {
    if (decision.reason.isRateLimit()) {
      return new Response(null, { status: 429 });
    } else if (decision.reason.isEmail()) {
      let message: string;

      if (decision.reason.emailTypes.includes("DISPOSABLE")) {
        message = "Disposable email addresses are not allowed.";
      } else if (decision.reason.emailTypes.includes("INVALID")) {
        message = "The provided email address is invalid.";
      } else if (decision.reason.emailTypes.includes("NO_MX_RECORDS")) {
        message = "The provided email address has no MX records.";
      } else {
        message = "Email address is not allowed.";
      }

      return new Response(JSON.stringify({ message }), { status: 400 });
    } else {
      return new Response(null, { status: 403 });
    }
  }

  return authHandlers.POST(clonedReqest);
}
