import arcjet, {
  shield,
  BotOptions,
  SlidingWindowRateLimitOptions,
  EmailOptions,
  protectSignup,
  detectBot,
  slidingWindow,
} from "@arcjet/next";
import { auth } from "./auth";
import findIp from "@arcjet/ip";

const aj = arcjet({
  key: process.env.ARCJET_API_KEY!,
  characteristics: ["userIdOrIp"],
  rules: [
    shield({
      mode: "LIVE",
    }),
  ],
});

const botSettings = {
  mode: "LIVE",
  allow: [],
} satisfies BotOptions;

const restrictiveRateLimitSettings = {
  mode: "LIVE",
  max: 10,
  interval: "10m",
} satisfies SlidingWindowRateLimitOptions<[]>;

const laxRateLimitSettings = {
  mode: "LIVE",
  max: 60,
  interval: "1m",
} satisfies SlidingWindowRateLimitOptions<[]>;

const emailSettings = {
  mode: "LIVE",
  block: ["DISPOSABLE", "INVALID", "NO_MX_RECORDS"],
} satisfies EmailOptions;

export async function checkArcjet(request: Request) {
  const body = (await request.json()) as unknown;
  const session = await auth.api.getSession({ headers: request.headers });
  const userIdOrIp = (session?.user.id ?? findIp(request)) || "127.0.0.1";

  if (request.url.startsWith("/signup")) {
    if (
      body &&
      typeof body === "object" &&
      "email" in body &&
      typeof body.email === "string"
    ) {
      return aj
        .withRule(
          protectSignup({
            email: emailSettings,
            bots: botSettings,
            rateLimit: restrictiveRateLimitSettings,
          }),
        )
        .protect(request, { email: body.email, userIdOrIp });
    }
  } else {
    return aj
      .withRule(detectBot(botSettings))
      .withRule(slidingWindow(laxRateLimitSettings))
      .protect(request, { userIdOrIp });
  }
}
