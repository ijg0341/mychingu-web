import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import AgentForm from "@/components/admin/agent-form";
import Link from "next/link";

export default async function NewAgentPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-5xl items-center px-6">
          <Link href="/admin" className="text-xl font-bold">
            chingu admin
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-10">
        <h2 className="mb-8 text-2xl font-bold">새 에이전트 등록</h2>
        <AgentForm />
      </main>
    </div>
  );
}
