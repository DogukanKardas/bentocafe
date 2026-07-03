"use client";

import { useActionState } from "react";
import { loginAction, type ActionState } from "@/app/admin/actions";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    loginAction,
    {},
  );

  return (
    <form action={formAction} className="mt-12 flex flex-col gap-8">
      <label className="flex flex-col gap-3">
        <span className="text-[10px] uppercase tracking-[0.35em] text-ivory-dim">
          Username
        </span>
        <input
          type="text"
          name="username"
          required
          autoComplete="username"
          className="border-b border-ivory/20 bg-transparent pb-3 text-base font-light text-ivory outline-none transition-colors duration-500 focus:border-gold"
        />
      </label>

      <label className="flex flex-col gap-3">
        <span className="text-[10px] uppercase tracking-[0.35em] text-ivory-dim">
          Password
        </span>
        <input
          type="password"
          name="password"
          required
          autoComplete="current-password"
          className="border-b border-ivory/20 bg-transparent pb-3 text-base font-light text-ivory outline-none transition-colors duration-500 focus:border-gold"
        />
      </label>

      {state.error && (
        <p className="text-sm font-light text-shu" role="alert">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="border border-gold/60 px-8 py-3.5 text-[11px] uppercase tracking-[0.4em] text-gold transition-colors duration-500 hover:bg-gold hover:text-ink disabled:opacity-50"
      >
        {pending ? "Signing in…" : "Sign In"}
      </button>
    </form>
  );
}
