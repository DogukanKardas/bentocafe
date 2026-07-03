import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "bento_admin";
const SESSION_HOURS = 12;

/** Returns the signing secret, or null when it is not configured. */
function signingSecret(): string | null {
  const value = process.env.AUTH_SECRET?.trim();
  if (value) return value;

  if (process.env.NODE_ENV === "production") return null;

  // Local development fallback only.
  return "bentocafe-dev-secret";
}

/** Throws when a secret is required but missing (login / cookie creation). */
function requireSigningSecret(): string {
  const value = signingSecret();
  if (!value) {
    throw new Error(
      "AUTH_SECRET is not set. Add it in Vercel → Project → Settings → Environment Variables.",
    );
  }
  return value;
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

/** Constant-time string comparison to prevent timing attacks. */
function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function checkCredentials(user: string, pass: string): boolean {
  const expectedUser = process.env.ADMIN_USER ?? "admin";
  const expectedPass = process.env.ADMIN_PASS ?? "bentocafe";
  const userOk = safeEqual(user, expectedUser);
  const passOk = safeEqual(pass, expectedPass);
  return userOk && passOk;
}

export function createSessionToken(): string {
  const secret = requireSigningSecret();
  const expires = Date.now() + SESSION_HOURS * 3600 * 1000;
  const payload = `admin.${expires}`;
  return `${payload}.${sign(payload, secret)}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;

  const secret = signingSecret();
  // Never crash page renders when the secret is missing — treat as logged out.
  if (!secret) return false;

  const lastDot = token.lastIndexOf(".");
  if (lastDot < 0) return false;

  const payload = token.slice(0, lastDot);
  const signature = token.slice(lastDot + 1);

  if (!safeEqual(signature, sign(payload, secret))) return false;

  const expires = Number(payload.split(".")[1]);
  return Number.isFinite(expires) && Date.now() < expires;
}

export async function setSessionCookie() {
  const store = await cookies();
  store.set(COOKIE_NAME, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifySessionToken(store.get(COOKIE_NAME)?.value);
}

export function isAuthConfigured(): boolean {
  return Boolean(signingSecret());
}
