import "server-only";
import { createHmac } from "node:crypto";
import { betterAuth } from "better-auth";
import { APIError, getSessionFromCtx } from "better-auth/api";
import { ObjectId } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { getMongoClient, getMongoDb } from "@/lib/mongodb";
import { authConfigured, authOrigin, emailConfigured, googleConfigured } from "./config";
import { sendAccountEmail } from "./email";

type Realm = "account" | "studio";

function createAuth(realm: Realm) {
  const studio = realm === "studio";
  const delivery = emailConfigured();
  const baseURL = authOrigin();
  const secret = process.env.BETTER_AUTH_SECRET!;
  const db = getMongoDb();

  return betterAuth({
    appName: "Nishant Creations",
    baseURL,
    basePath: studio ? "/api/studio-auth" : "/api/auth",
    secret: studio ? createHmac("sha256", secret).update("nishant-studio-session").digest("hex") : secret,
    database: mongodbAdapter(db, { client: getMongoClient() }),
    emailAndPassword: {
      enabled: true,
      disableSignUp: studio,
      requireEmailVerification: studio || delivery,
      minPasswordLength: 12,
      maxPasswordLength: 128,
      revokeSessionsOnPasswordReset: true,
      async onPasswordReset({ user }) {
        const ids = ObjectId.isValid(user.id) ? [user.id, new ObjectId(user.id)] : [user.id];
        await db.collection(studio ? "studioSession" : "session").deleteMany({ userId: { $in: ids } });
      },
      async sendResetPassword({ user, url }) {
        if (!delivery) throw new APIError("SERVICE_UNAVAILABLE", { message: "Password reset email isn’t set up." });
        await sendAccountEmail(user.email, "Reset your Nishant Creations password", "Use this link to choose a new password.", url);
      },
    },
    emailVerification: {
      sendOnSignUp: !studio && delivery,
      sendOnSignIn: !studio && delivery,
      autoSignInAfterVerification: false,
      expiresIn: 60 * 60,
      async sendVerificationEmail({ user, url }) {
        await sendAccountEmail(user.email, "Verify your email for Nishant Creations", "Confirm your email address to finish creating your account.", url);
      },
    },
    socialProviders: !studio && googleConfigured() ? {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      },
    } : undefined,
    user: {
      ...(studio ? { modelName: "studioUser" } : {}),
      async validateUserInfo({ user, source }, context) {
        if (source.method !== "oauth" || source.oauth?.providerId !== "google") return;
        const profile = source.oauth.profile;
        if (profile?.email_verified !== true) return { error: "google_email_unverified" };
        if (source.action === "sign-in") return;

        const googleHostsEmail = typeof profile.hd === "string" && Boolean(profile.hd) ||
          typeof profile.email === "string" && profile.email.toLowerCase().endsWith("@gmail.com");
        if (googleHostsEmail) return;

        // For a third-party email, require an existing verified local session before linking Google.
        if (source.action === "link-account") {
          const session = await getSessionFromCtx(context);
          if (session?.user.id === user.id && session?.user.emailVerified) return;
        }
        return { error: "google_link_requires_account", errorDescription: "Sign in with your password and connect Google from your account." };
      },
    },
    verification: studio ? { modelName: "studioVerification" } : {},
    account: {
      ...(studio ? { modelName: "studioAccount" } : {}),
      encryptOAuthTokens: true,
      accountLinking: {
        enabled: !studio,
        requireLocalEmailVerified: true,
        allowDifferentEmails: false,
        updateUserInfoOnLink: false,
      },
    },
    session: studio ? { modelName: "studioSession", expiresIn: 8 * 60 * 60, updateAge: 60 * 60 } : {},
    advanced: {
      cookiePrefix: studio ? "nc-studio" : "nc",
      useSecureCookies: baseURL.startsWith("https://"),
    },
    rateLimit: {
      enabled: true,
      storage: "database",
      customRules: {
        "/sign-in/email": { window: 60, max: 8 },
        "/sign-up/email": { window: 60, max: 5 },
        "/send-verification-email": { window: 60, max: 4 },
        "/request-password-reset": { window: 60, max: 4 },
      },
    },
  });
}

const realms: Partial<Record<Realm, ReturnType<typeof createAuth>>> = {};

export function getAuth(realm: Realm = "account") {
  if (!authConfigured()) throw new Error("Account authentication is not configured");
  return realms[realm] ??= createAuth(realm);
}


let accountIndexes: Promise<unknown> | undefined;

export async function ensureAccountIndexes() {
  const db = getMongoDb();
  accountIndexes ??= Promise.all([
    db.collection("user").createIndex({ email: 1 }, { name: "user_email_uidx", unique: true }),
    db.collection("account").createIndex(
      { providerId: 1, accountId: 1 },
      { name: "account_provider_account_uidx", unique: true },
    ),
  ]).catch((error) => {
    accountIndexes = undefined;
    throw error;
  });
  await accountIndexes;
}
