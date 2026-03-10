import { createClient } from "@/lib/supabase/server";
import { Agent } from "@/lib/types";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import type { Metadata } from "next";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const { data: agent } = await supabase
    .from("agents")
    .select("*")
    .eq("id", id)
    .neq("status", "hidden")
    .single();

  if (!agent) return { title: "chingu" };

  return {
    title: `${agent.name} | chingu`,
    description: agent.description,
    openGraph: {
      title: `${agent.name} | chingu`,
      description: agent.description,
      ...(agent.image_url && { images: [agent.image_url] }),
    },
  };
}

export default async function AgentDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("agents")
    .select("*")
    .eq("id", id)
    .neq("status", "hidden")
    .single();

  if (!data) notFound();
  const agent = data as Agent;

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

      <main className="relative pt-14">
        {/* Decorative blob */}
        <div className="absolute top-20 right-1/4 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />

        <div className="relative mx-auto max-w-3xl px-6 pb-24 pt-12 sm:pt-16">
          {/* Back link */}
          <Link
            href="/"
            className="animate-text-reveal group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform group-hover:-translate-x-0.5">
              <path d="M10 4L6 8L10 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            전체 친구 보기
          </Link>

          {/* Agent Header */}
          <div className="animate-text-reveal mt-10" style={{ animationDelay: "0.1s" }}>
            <div className="flex items-start gap-5">
              {/* Emoji avatar */}
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-primary/8 border border-primary/10 text-5xl">
                {agent.emoji}
              </div>
              <div className="min-w-0 pt-1">
                <div className="flex items-center gap-3">
                  <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {agent.name}
                  </h1>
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
                <p className="mt-2 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {agent.description}
                </p>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="animate-text-reveal mt-6 flex flex-wrap gap-2" style={{ animationDelay: "0.15s" }}>
            {agent.tags.map((tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div className="animate-text-reveal my-10 h-px bg-border" style={{ animationDelay: "0.2s" }} />

          {/* Image */}
          {agent.image_url && (
            <div className="animate-card-up overflow-hidden rounded-2xl border border-border/60" style={{ animationDelay: "0.25s" }}>
              <Image
                src={agent.image_url}
                alt={agent.name}
                width={800}
                height={450}
                className="w-full object-cover"
              />
            </div>
          )}

          {/* Detail */}
          {agent.detail && (
            <div className="animate-text-reveal mt-10 whitespace-pre-wrap text-base leading-[1.85] text-foreground/85"
                 style={{ animationDelay: "0.3s" }}>
              {agent.detail}
            </div>
          )}

          {/* CTA */}
          <div className="animate-text-reveal mt-12 flex items-center gap-4" style={{ animationDelay: "0.35s" }}>
            {agent.status === "live" && agent.link ? (
              <a href={agent.link} target="_blank" rel="noopener noreferrer" className="group">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-8 py-6 text-base font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                  친구 만나러 가기
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="ml-2 transition-transform group-hover:translate-x-0.5">
                    <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Button>
              </a>
            ) : (
              <Button variant="outline" size="lg" disabled className="rounded-xl px-8 py-6 text-base">
                곧 만날 수 있어요
              </Button>
            )}
          </div>
        </div>
      </main>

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
