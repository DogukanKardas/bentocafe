"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  checkCredentials,
  clearSessionCookie,
  isAuthenticated,
  setSessionCookie,
} from "@/lib/auth";
import {
  CONTENT_KEYS,
  saveContent,
  seedMissingContent,
  type ContentKey,
} from "@/lib/content";

export type ActionState = { error?: string; ok?: boolean };

/* ---- simple in-memory login rate limiter (per serverless instance) ---- */
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const attempts = new Map<string, { count: number; first: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now - entry.first > WINDOW_MS) return false;
  return entry.count >= MAX_ATTEMPTS;
}

function recordFailure(ip: string) {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now - entry.first > WINDOW_MS) {
    attempts.set(ip, { count: 1, first: now });
  } else {
    entry.count += 1;
  }
  // Keep the map from growing unboundedly.
  if (attempts.size > 1000) {
    for (const [key, value] of attempts) {
      if (now - value.first > WINDOW_MS) attempts.delete(key);
    }
  }
}

async function clientIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    h.get("x-real-ip") ??
    "unknown"
  );
}

export async function loginAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const ip = await clientIp();
  if (isRateLimited(ip)) {
    return { error: "Too many failed attempts. Try again in 15 minutes." };
  }

  const user = String(formData.get("username") ?? "");
  const pass = String(formData.get("password") ?? "");

  if (!checkCredentials(user, pass)) {
    recordFailure(ip);
    return { error: "Invalid username or password." };
  }

  if (!process.env.AUTH_SECRET?.trim()) {
    return {
      error:
        "AUTH_SECRET is not configured on the server. Add it in Vercel environment variables and redeploy.",
    };
  }

  attempts.delete(ip);
  await setSessionCookie();
  await seedMissingContent();
  redirect("/admin");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/admin/login");
}

// Serialized payloads larger than this are rejected (jsonb sanity limit).
const MAX_PAYLOAD_BYTES = 256 * 1024;

export async function saveSectionAction(
  key: ContentKey,
  value: unknown,
): Promise<ActionState> {
  if (!(await isAuthenticated())) {
    return { error: "Session expired. Please sign in again." };
  }

  // `key` is typed, but server actions can be called with arbitrary
  // arguments by any authenticated client — validate at runtime.
  if (!(CONTENT_KEYS as readonly string[]).includes(key)) {
    return { error: "Invalid content key." };
  }

  let serialized: string;
  try {
    serialized = JSON.stringify(value);
  } catch {
    return { error: "Content is not serializable." };
  }
  if (!serialized || serialized === "null") {
    return { error: "Content cannot be empty." };
  }
  if (Buffer.byteLength(serialized) > MAX_PAYLOAD_BYTES) {
    return { error: "Content is too large (max 256 KB)." };
  }

  const error = await saveContent(key, value);
  if (error) return { error };

  revalidatePath("/");
  revalidatePath("/admin");
  return { ok: true };
}
