import { createClient } from "@/lib/supabase/server";
import { redirect, notFound } from "next/navigation";
import { Agent } from "@/lib/types";
import AgentForm from "@/components/admin/agent-form";
import Link from "next/link";

type Props = { params: Promise<{ id: string }> };

export default async function EditAgentPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data } = await supabase
    .from("agents")
    .select("*")
    .eq("id", id)
    .single();

  if (!data) notFound();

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
        <h2 className="mb-8 text-2xl font-bold">에이전트 수정</h2>
        <AgentForm agent={data as Agent} />
      </main>
    </div>
  );
}
