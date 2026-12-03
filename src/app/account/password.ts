"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { getAuth, ensureAccountIndexes } from "@/lib/auth/server";
import { getUserSession } from "@/lib/auth/session";

export async function setAccountPassword(password: string) {
  const session = await getUserSession();
  if (!session?.user.emailVerified) return { error: "Sign in with your verified account before setting a password." };
  if (typeof password !== "string" || password.length < 12 || password.length > 128) {
    return { error: "Use a password with 12 to 128 characters." };
  }

  try {
    await ensureAccountIndexes();
    await getAuth().api.setPassword({ headers: await headers(), body: { newPassword: password } });
    revalidatePath("/account");
    return { saved: true };
  } catch {
    return { error: "The password couldn’t be set. Sign in again if your session is old. Existing passwords use the reset flow." };
  }
}
