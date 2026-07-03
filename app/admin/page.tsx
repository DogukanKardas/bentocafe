import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { getSupabase } from "@/lib/supabase";
import AdminDashboard from "@/components/admin/AdminDashboard";

export default async function AdminPage() {
  if (!(await isAuthenticated())) redirect("/admin/login");

  const content = await getContent();
  const supabaseConfigured = getSupabase() !== null;

  return (
    <AdminDashboard
      initialContent={content}
      supabaseConfigured={supabaseConfigured}
    />
  );
}
