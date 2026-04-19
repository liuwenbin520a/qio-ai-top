import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { tools, categories } from "@/lib/data";
import Link from "next/link";
import { Star } from "lucide-react";

export const metadata: Metadata = {
  title: "AI工具大全 - QioAI",
  description: `收录${tools.length}款精选AI工具，覆盖对话、绘画、视频、编程、音频等分类，帮你找到最适合的AI助手。`,
};

function PricingBadge({ pricing }: { pricing: string }) {
  const map: Record<string, { label: string; className: string }> = {
    free: { label: "免费", className: "tag-free" },
    freemium: { label: "免费+", className: "tag-freemium" },
    paid: { label: "付费", className: "tag-paid" },
  };
  const cfg = map[pricing] || map.paid;
  return <span className={`text-[11px] px-2 py-0.5 rounded-md font-semibold ${cfg.className}`}>{cfg.label}</span>;
}

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <Navigation />

      {/* Header - 顶部留白更多 */}
      <section className="pt-36 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#00d4ff] rounded-full blur-[200px] opacity-[0.06]" />

        <div className="container relative z-10 text-center px-4">
          <p className="text-xs text-[var(--color-accent)] font-semibold mb-3 tracking-widest uppercase">
            AI Toolbox
          </p>
          <h1 className="mb-6 font-bold tracking-tight" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#fff", lineHeight: "1.2" }}>
            全部工具
          </h1>
          <p className="text-base text-[var(--color-text-secondary)] max-w-lg mx-auto leading-relaxed mt-1">
            精心筛选 {tools.length} 款AI工具，持续更新中
          </p>
        </div>
      </section>

      {/* Tools Grid - 更大间距 */}
      <section className="pb-24">
        <div className="container px-4 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {tools.map((tool) => {
              const category = categories.find(c => c.id === tool.category);
              return (
                <Link key={tool.id} href={`/tools/${tool.id}`}>
                  <div className="card p-8 h-full cursor-pointer group flex flex-col">
                    {/* 顶部：logo + 名字 + 标签 */}
                    <div className="flex items-start gap-4 mb-5">
                      <div className="w-16 h-16 rounded-xl bg-[var(--color-bg-secondary)] border border-[var(--color-border)] flex items-center justify-center text-2xl flex-shrink-0 group-hover:border-[var(--color-accent)]/30 transition-colors">
                        {tool.logo}
                      </div>
                      <div className="flex-1 min-w-0 pt-1">
                        <div className="flex items-center gap-2.5 mb-2">
                          <h3 className="font-bold text-lg truncate group-hover:text-[var(--color-accent)] transition-colors leading-snug">
                            {tool.name}
                          </h3>
                          <PricingBadge pricing={tool.pricing} />
                        </div>
                        <div className="flex items-center gap-3 text-sm text-[var(--color-text-muted)]">
                          <span className="flex items-center gap-1">
                            <Star size={13} className="text-yellow-500 fill-yellow-500" />
                            <span>{tool.rating}</span>
                          </span>
                          {category && (
                            <>
                              <span>·</span>
                              <span>{category.name}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* 描述 - 更短，一行就够 */}
                    <p className="text-sm text-[var(--color-text-secondary)] mb-6 line-clamp-1 leading-relaxed">
                      {tool.description}
                    </p>

                    {/* 标签 - 底部留白 */}
                    <div className="mt-auto pt-4 border-t border-[var(--color-border)]/40 flex flex-wrap gap-2">
                      {tool.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[11px] px-3 py-1 rounded-md bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] border border-[var(--color-border)]/30">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}