export const metadata = {
  title: "Admin — Bento Cafe",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-svh bg-ink text-ivory">{children}</div>;
}
