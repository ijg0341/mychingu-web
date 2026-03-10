import { createClient } from "@/lib/supabase/server";
import { Agent } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { redirect } from "next/navigation";
import DeleteButton from "@/components/admin/delete-button";
import LogoutButton from "@/components/admin/logout-button";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { data: agents } = await supabase
    .from("agents")
    .select("*")
    .order("sort_order", { ascending: true });

  const statusLabel = {
    live: "사용 가능",
    "coming-soon": "준비 중",
    hidden: "비공개",
  };

  const statusVariant = {
    live: "default" as const,
    "coming-soon": "secondary" as const,
    hidden: "outline" as const,
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <h1 className="text-xl font-bold">chingu admin</h1>
          <div className="flex items-center gap-3">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
              사이트 보기
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">에이전트 관리</h2>
          <Link href="/admin/new">
            <Button>새 에이전트 등록</Button>
          </Link>
        </div>

        {agents && agents.length > 0 ? (
          <div className="space-y-3">
            {(agents as Agent[]).map((agent) => (
              <div
                key={agent.id}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl">{agent.emoji}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{agent.name}</span>
                      <Badge variant={statusVariant[agent.status]}>
                        {statusLabel[agent.status]}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        순서: {agent.sort_order}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {agent.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/admin/${agent.id}/edit`}>
                    <Button variant="outline" size="sm">수정</Button>
                  </Link>
                  <DeleteButton agentId={agent.id} agentName={agent.name} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-10">
            등록된 에이전트가 없습니다.
          </p>
        )}
      </main>
    </div>
  );
}
