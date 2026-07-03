import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = { title: "Admin Login — Bento Cafe" };

export default async function LoginPage() {
  if (await isAuthenticated()) redirect("/admin");

  return (
    <div className="flex min-h-svh items-center justify-center bg-ink px-6">
      <div className="w-full max-w-sm">
        <p className="text-center font-jp text-xl tracking-[0.5em] text-gold">
          ベントウ・カフェ
        </p>
        <h1 className="mt-4 text-center font-serif text-2xl font-light tracking-[0.25em] text-ivory">
          ADMIN
        </h1>
        <LoginForm />
      </div>
    </div>
  );
}
