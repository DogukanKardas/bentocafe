"use client";

import Link from "next/link";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const isAuthConfig = error.message.includes("AUTH_SECRET");

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-ink px-6 text-center">
      <p className="font-jp text-sm tracking-[0.4em] text-gold">ベントウ・カフェ</p>
      <h1 className="mt-6 font-serif text-3xl font-light text-ivory">
        {isAuthConfig ? "Admin not configured" : "Something went wrong"}
      </h1>
      <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-ivory-dim">
        {isAuthConfig ? (
          <>
            Set <code className="text-gold">AUTH_SECRET</code> in Vercel →
            Project → Settings → Environment Variables, then redeploy.
          </>
        ) : (
          error.message || "An unexpected error occurred."
        )}
      </p>
      <div className="mt-10 flex gap-4">
        <button
          type="button"
          onClick={reset}
          className="border border-gold/60 px-6 py-3 text-[11px] uppercase tracking-[0.3em] text-gold transition-colors hover:bg-gold hover:text-ink"
        >
          Try Again
        </button>
        <Link
          href="/admin/login"
          className="border border-ivory/30 px-6 py-3 text-[11px] uppercase tracking-[0.3em] text-ivory/80 transition-colors hover:border-gold hover:text-gold"
        >
          Back to Login
        </Link>
      </div>
    </div>
  );
}
