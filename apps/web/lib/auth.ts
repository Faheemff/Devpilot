import { prismaAdapter } from "@better-auth/prisma-adapter";
import { type BetterAuthOptions, betterAuth } from "better-auth";
import { sendAuthEmail } from "@/lib/email";

type AuthInstance = ReturnType<typeof betterAuth>;
let authInstance: AuthInstance | undefined;

export async function getAuth(): Promise<AuthInstance> {
  if (authInstance) return authInstance;

  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32 || secret.startsWith("REPLACE_WITH_")) {
    throw new Error("AUTH_SECRET must contain at least 32 characters.");
  }

  const applicationUrl = process.env.APPLICATION_URL ?? "http://localhost:3000";
  const githubClientId = process.env.GITHUB_CLIENT_ID;
  const githubClientSecret = process.env.GITHUB_CLIENT_SECRET;
  const { prisma } = await import("@devpilot/database");

  const authOptions: BetterAuthOptions = {
    appName: "DevPilot AI",
    baseURL: applicationUrl,
    secret,
    trustedOrigins: [new URL(applicationUrl).origin],
    database: prismaAdapter(prisma, { provider: "postgresql" }),
    account: {
      encryptOAuthTokens: true,
      accountLinking: {
        enabled: true,
        disableImplicitLinking: true,
      },
    },
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      minPasswordLength: 8,
      maxPasswordLength: 128,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: async ({ user, url }) => {
        await sendAuthEmail({
          to: user.email,
          subject: "Reset your DevPilot AI password",
          title: "Reset your password",
          url,
        });
      },
    },
    emailVerification: {
      sendOnSignUp: true,
      sendOnSignIn: true,
      autoSignInAfterVerification: true,
      sendVerificationEmail: async ({ user, url }) => {
        await sendAuthEmail({
          to: user.email,
          subject: "Verify your DevPilot AI email",
          title: "Verify your email address",
          url,
        });
      },
    },
    rateLimit: {
      enabled: true,
      window: 60,
      max: 100,
      customRules: {
        "/sign-in/email": { window: 60, max: 5 },
        "/sign-up/email": { window: 60, max: 5 },
        "/request-password-reset": { window: 60, max: 3 },
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
    },
    ...(githubClientId && githubClientSecret
      ? {
          socialProviders: {
            github: {
              clientId: githubClientId,
              clientSecret: githubClientSecret,
              scope: ["read:user", "user:email"],
            },
          },
        }
      : {}),
  };
  const instance = betterAuth(authOptions);
  authInstance = instance;

  return instance;
}
