import { redirect } from "next/navigation";
import { isAuthenticated, isAuthConfigured } from "@/lib/auth";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = { title: "Admin Login — Bento Cafe" };

export default async function LoginPage() {
  if (await isAuthenticated()) redirect("/admin");
  const authConfigured = isAuthConfigured();

  return (
    <div className="flex min-h-svh items-center justify-center bg-ink px-6">
      <div className="w-full max-w-sm">
        <p className="text-center font-jp text-xl tracking-[0.5em] text-gold">
          ベントウ・カフェ
        </p>
        <h1 className="mt-4 text-center font-serif text-2xl font-light tracking-[0.25em] text-ivory">
          ADMIN
        </h1>
        {!authConfigured && (
          <p className="mt-6 border border-shu/50 bg-shu/10 p-4 text-left text-xs font-light leading-relaxed text-ivory/90">
            <code className="text-gold">AUTH_SECRET</code> is not set on this
            deployment. Add it in Vercel environment variables before signing
            in.
          </p>
        )}
        <LoginForm />
      </div>
    </div>
  );
}
