import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Calendar, Tag } from "lucide-react";
import { blogPosts, getFeaturedPosts, getRecentPosts } from "@/lib/blog";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "AI工具博客 - QioAI",
  description: "AI工具使用教程、副业赚钱指南、工具对比评测 - 帮你用AI提效赚钱",
};

export default function BlogPage() {
  const featured = getFeaturedPosts();
  const recent = getRecentPosts(10);

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <Navigation />

      {/* Hero - 简洁干净 */}
      <section className="pt-36 pb-12 relative">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="container relative z-10 text-center px-4">
          <p className="text-xs text-[var(--color-accent)] font-semibold mb-3 tracking-widest uppercase">
            Blog & Tutorials
          </p>
          <h1 className="mb-4">
            AI工具<span className="gradient-text">博客</span>
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] max-w-md mx-auto leading-relaxed">
            深度教程 · 工具评测 · 副业指南
          </p>
        </div>
      </section>

      {/* Featured - 大卡片横排，视觉冲击力 */}
      {featured.length > 0 && (
        <section className="pb-16">
          <div className="container px-4">
            {/* 精选区标题 */}
            <div className="flex items-center gap-3 mb-8 max-w-5xl mx-auto">
              <div className="w-1 h-5 rounded-full bg-[var(--color-accent)]" />
              <h2 className="text-lg font-bold">精选推荐</h2>
              <span className="text-xs text-[var(--color-text-muted)]">{featured.length} 篇</span>
            </div>

            {/* 大卡片：左边大图/色块 + 右边内容 */}
            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-0 mb-2">
              {featured.slice(0, 1).map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="md:col-span-2">
                  <article className="card p-8 md:p-10 cursor-pointer group flex flex-col md:flex-row gap-8 relative overflow-hidden">
                    {/* 左侧装饰色块 */}
                    <div className="md:w-2/5 rounded-xl bg-gradient-to-br from-[#00d4ff]/15 via-transparent to-[#ff6b35]/10 border border-[var(--color-border)]/40 flex items-center justify-center min-h-[180px] shrink-0">
                      <div className="text-center">
                        <div className="text-4xl mb-2">
                          {post.category === "工具对比" ? "⚖️" :
                           post.category === "副业赚钱" ? "💰" :
                           post.category === "教程指南" ? "📚" : "🔥"}
                        </div>
                        <span className="tag text-xs">{post.category}</span>
                      </div>
                    </div>

                    {/* 右侧内容 */}
                    <div className="flex-1 flex flex-col justify-center min-w-0">
                      <h2 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-[var(--color-accent)] transition-colors leading-snug">
                        {post.title}
                      </h2>
                      <p className="text-sm text-[var(--color-text-secondary)] mb-6 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-6 text-xs text-[var(--color-text-muted)]">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={13} /> {post.date}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock size={13} /> {post.readTime}
                        </span>
                        <span className="flex items-center gap-1.5 text-[var(--color-ac)] group-hover:text-[var(--color-accent)] transition-colors">
                          阅读全文 <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}

              {/* 其余精选小卡片 */}
              {featured.slice(1).map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`}>
                  <article className="card p-7 cursor-pointer group h-full flex flex-col">
                    <div className="mb-4">
                      <span className="tag text-xs">{post.category}</span>
                    </div>
                    <h3 className="text-base font-bold mb-2 group-hover:text-[var(--color-accent)] transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs text-[var(--color-text-secondary)] mb-5 line-clamp-2 leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-[var(--color-text-muted)] pt-3 border-t border-[var(--color-border)]/50">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 分割线 */}
      <div className="container px-4"><div className="divider" /></div>

      {/* All Posts - 列表式，干净清爽 */}
      <section className="py-14 pb-28">
        <div className="container px-4">
          <div className="flex items-center gap-3 mb-10 max-w-4xl mx-auto">
            <div className="w-1 h-5 rounded-full bg-[var(--color-accent-secondary)]" />
            <h2 className="text-lg font-bold">全部文章</h2>
            <span className="text-xs text-[var(--color-text-muted)]">{recent.length} 篇</span>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {recent.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <article className="card p-6 cursor-pointer group hover:border-[var(--color-accent)]/20 transition-all">
                  <div className="flex items-start gap-5">
                    {/* 日期块 */}
                    <div className="shrink-0 w-12 h-12 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)]/60 flex flex-col items-center justify-center mt-0.5">
                      <span className="text-xs font-bold text-[var(--color-text)] leading-none">
                        {post.date.split("-")[2]}
                      </span>
                      <span className="text-[9px] text-[var(--color-text-muted)] mt-0.5 leading-none">
                        {post.date.split("-")[1]}月
                      </span>
                    </div>

                    {/* 内容 */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="text-[11px] font-medium text-[var(--color-accent)] bg-[var(--color-accent)]/8 px-2 py-0.5 rounded">
                          {post.category}
                        </span>
                        <span className="text-[11px] text-[var(--color-text-muted)] flex items-center gap-1">
                          <Clock size={11} /> {post.readTime}
                        </span>
                      </div>

                      <h3 className="text-base font-bold mb-1.5 group-hover:text-[var(--color-accent)] transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-xs text-[var(--color-text-muted)] line-clamp-1 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* 箭头 */}
                    <ArrowRight
                      size={16}
                      className="shrink-0 mt-2 text-[var(--color-border)] group-hover:text-[var(--color-accent)] group-hover:translate-x-1 transition-all"
                    />
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}