"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, ChevronRight, ArrowLeft } from "lucide-react";

interface CategoryPageContentProps {
  category: {
    id: string;
    name: string;
    description: string;
    icon: string;
    color: string;
  };
  tools: Array<{
    id: string;
    name: string;
    description: string;
    logo: string;
    rating: number;
    tags: string[];
    pricing: string;
  }>;
}

const iconEmoji: Record<string, string> = {
  MessageSquare: "💬", Image: "🖼️", Video: "🎬", Music: "🎵",
  PenTool: "✏️", Code: "💻", Zap: "⚡", Search: "🔍",
};

const pricingConfig = {
  free: { label: "免费", className: "tag-free" },
  freemium: { label: "免费+", className: "tag-freemium" },
  paid: { label: "付费", className: "tag-paid" },
};

export function CategoryPageContent({ category, tools }: CategoryPageContentProps) {
  return (
    <main className="min-h-screen">
      {/* ── Header ── */}
      <div className="border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <div className="container py-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] mb-7">
            <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">首页</Link>
            <ChevronRight size={14} />
            <Link href="/categories" className="hover:text-[var(--color-accent)] transition-colors">分类</Link>
            <ChevronRight size={14} />
            <span style={{ color: category.color }}>{category.name}</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-5"
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${category.color}18`, border: `1px solid ${category.color}30` }}
            >
              <span style={{ fontSize: "30px" }}>{iconEmoji[category.icon]}</span>
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{category.name}</h1>
              <p className="text-base text-[var(--color-text-secondary)] mt-1">{category.description}</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Tools Grid ── */}
      <section className="py-10">
        <div className="container">
          {tools.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-xl text-[var(--color-text-muted)]">该分类暂无工具，敬请期待</p>
              <Link href="/categories" className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--color-accent)] hover:underline">
                <ArrowLeft size={14} /> 返回分类
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tools.map((tool, i) => {
                const cfg = pricingConfig[tool.pricing as keyof typeof pricingConfig] || pricingConfig.paid;
                return (
                  <motion.div
                    key={tool.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.35 }}
                  >
                    <Link href={`/tools/${tool.id}`}>
                      <div className="card p-5 h-full cursor-pointer group">
                        {/* Logo + Name + Pricing */}
                        <div className="flex items-start gap-3.5 mb-3">
                          <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-secondary)] border border-[var(--color-border)] flex items-center justify-center text-2xl group-hover:border-[var(--color-accent)]/30 transition-colors flex-shrink-0">
                            {tool.logo}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-bold text-[15px] truncate group-hover:text-[var(--color-accent)] transition-colors">
                                {tool.name}
                              </h3>
                              <span className={`tag text-[10px] px-2 py-0.5 ${cfg.className}`}>
                                {cfg.label}
                              </span>
                            </div>
                            <div className="flex items-center gap-0.5">
                              <Star size={11} className="text-yellow-500 fill-yellow-500" />
                              <span className="text-xs text-[var(--color-text-muted)]">{tool.rating}</span>
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-[var(--color-text-secondary)] mb-3.5 line-clamp-2 leading-relaxed">
                          {tool.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {tool.tags.slice(0, 3).map((tag) => (
                            <span key={tag} className="text-[11px] px-2 py-0.5 rounded-md bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] border border-[var(--color-border)]/50">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}