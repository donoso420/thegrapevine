import Link from "next/link";
import AdminClient from "@/components/admin-client";

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#3b0764_0%,#09090b_45%,#000000_100%)] text-zinc-100">
      <div className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="text-3xl font-bold">TheGrapevine Admin</h1>
        <p className="mt-3 text-zinc-300">Manage shows and episodes for your public site.</p>

        <div className="mt-6">
          <AdminClient />
        </div>

        <Link href="/" className="mt-8 inline-block text-sm text-fuchsia-300 hover:text-fuchsia-200">
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
