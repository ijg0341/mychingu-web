import { createClient } from "@/lib/supabase/server";
import { Agent } from "@/lib/types";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Mail, Phone, ArrowRight, Users } from "lucide-react";

export default async function Home() {
  const supabase = await createClient();
  const { data: agents } = await supabase
    .from("agents")
    .select("*")
    .neq("status", "hidden")
    .order("sort_order", { ascending: true });

  return (
    <div className="grain min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 z-40 w-full backdrop-blur-md bg-background/80 border-b border-border/50">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="font-display text-lg font-bold tracking-tight text-foreground">
            chingu<span className="text-primary">.</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs font-medium tracking-widest uppercase text-muted-foreground">
              좀 아는 친구
            </span>
            <div className="h-4 w-px bg-border hidden sm:block" />
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-14">
        <div className="absolute top-20 left-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute top-40 right-1/4 h-56 w-56 rounded-full bg-primary/5 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-24 sm:pt-32">
          <div className="max-w-3xl">
            <p className="animate-text-reveal text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              AI Friends Directory
            </p>
            <h1 className="animate-text-reveal mt-5 font-display text-4xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-6xl"
                style={{ animationDelay: "0.1s" }}>
              뭐든 좀 아는 친구,
              <br />
              <span className="text-primary">한 명쯤</span> 있으면
              <br className="sm:hidden" /> 좋잖아요
            </h1>
            <p className="animate-text-reveal mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg"
               style={{ animationDelay: "0.2s" }}>
              전문가한테 물어보기엔 부담스럽고, 검색하기엔 너무 복잡할 때.
              각 분야를 좀 아는 AI 친구들을 만나보세요.
            </p>
          </div>

          {agents && agents.length > 0 && (
            <div className="animate-text-reveal mt-14 flex items-center gap-3 text-xs text-muted-foreground"
                 style={{ animationDelay: "0.4s" }}>
              <div className="h-px w-12 bg-border" />
              <span className="uppercase tracking-widest">{agents.length}명의 친구</span>
            </div>
          )}
        </div>
      </section>

      {/* Agent Cards */}
      <section className="relative mx-auto max-w-6xl px-6 pb-24">
        {agents && agents.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(agents as Agent[]).map((agent, i) => (
              <Link
                key={agent.id}
                href={`/agents/${agent.id}`}
                className="animate-card-up hover-lift group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card p-6 sm:p-7"
                style={{ animationDelay: `${0.1 + i * 0.08}s` }}
              >
                <div className="flex items-start justify-between">
                  <span className="text-4xl leading-none">{agent.emoji}</span>
                  <span className={`mt-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    agent.status === "live"
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}>
                    <span className={`inline-block h-1.5 w-1.5 rounded-full ${
                      agent.status === "live" ? "bg-primary" : "bg-muted-foreground/50"
                    }`} />
                    {agent.status === "live" ? "Live" : "Soon"}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-card-foreground group-hover:text-primary transition-colors">
                  {agent.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {agent.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {agent.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                  {agent.tags.length > 4 && (
                    <span className="tag-pill">+{agent.tags.length - 4}</span>
                  )}
                </div>

                <div className="mt-6 flex items-center gap-2 text-xs font-medium text-primary opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  {agent.status === "live" ? "만나러 가기" : "자세히 보기"}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Users className="h-12 w-12 text-muted-foreground/40" />
            <p className="mt-4 font-display text-lg font-medium text-foreground">
              아직 등록된 친구가 없어요
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              곧 다양한 분야의 친구들을 만나볼 수 있을 거예요!
            </p>
          </div>
        )}
      </section>

      {/* Contact / About */}
      <section className="relative border-t border-border/50">
        {/* Subtle background accent */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.02] to-transparent" />

        <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-28">
          {/* Top row: Title left, Contact right */}
          <div className="flex flex-col gap-12 sm:flex-row sm:items-start sm:justify-between">
            {/* Left - Title block */}
            <div className="max-w-md">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Let&apos;s work together
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.1]">
                협업 문의
              </h2>
              <p className="mt-2 font-display text-lg text-muted-foreground sm:text-xl">
                Work with me<span className="text-primary">.</span>
              </p>

              {/* Tags inline */}
              <div className="mt-6 flex flex-wrap gap-1.5">
                <span className="tag-pill">Frontend</span>
                <span className="tag-pill">Backend</span>
                <span className="tag-pill">Fullstack</span>
                <span className="tag-pill">6년 경력</span>
                <span className="tag-pill">Vibe Coding</span>
                <span className="tag-pill">Claude Code</span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                개발 경력 6년차 풀스택 엔지니어.
                Claude Code를 활용한 바이브코딩으로 빠르고 퀄리티 있는 결과물을 만듭니다.
              </p>
            </div>

            {/* Right - Contact cards side by side */}
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 sm:pt-14">
              <a href="mailto:ijg0341@gmail.com"
                 className="hover-lift group flex items-center gap-4 rounded-2xl border border-border/60 bg-card px-6 py-5 transition-colors hover:border-primary/30">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/8 border border-primary/10 transition-colors group-hover:bg-primary/15">
                  <Mail className="h-5 w-5 text-primary" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">Email</p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-foreground">ijg0341@gmail.com</p>
                </div>
                <ArrowRight className="ml-2 h-4 w-4 shrink-0 text-muted-foreground/0 transition-all group-hover:text-primary group-hover:translate-x-0.5" />
              </a>

              <a href="tel:010-4586-1520"
                 className="hover-lift group flex items-center gap-4 rounded-2xl border border-border/60 bg-card px-6 py-5 transition-colors hover:border-primary/30">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/8 border border-primary/10 transition-colors group-hover:bg-primary/15">
                  <Phone className="h-5 w-5 text-primary" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">Phone</p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">010-4586-1520</p>
                </div>
                <ArrowRight className="ml-2 h-4 w-4 shrink-0 text-muted-foreground/0 transition-all group-hover:text-primary group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8">
          <div>
            <span className="font-display text-sm font-bold text-foreground">
              chingu<span className="text-primary">.</span>
            </span>
            <p className="mt-1 text-xs text-muted-foreground">
              좀 아는 친구들을 모아놓은 곳
            </p>
          </div>
          <p className="text-xs text-muted-foreground">
            &copy; 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
