"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, ExternalLink, Check, X, ChevronRight } from "lucide-react";
import Navigation from "@/components/Navigation";

interface Tool {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  category: string;
  tags: string[];
  pricing: "free" | "freemium" | "paid";
  rating: number;
  logo: string;
  website: string;
  pros: string[];
  cons: string[];
}

const pricingConfig = {
  free: { label: "免费", bg: "rgba(34,197,94,0.1)", color: "#4ade80", border: "rgba(34,197,94,0.2)" },
  freemium: { label: "免费+付费", bg: "rgba(255,107,53,0.1)", color: "#ff8c5a", border: "rgba(255,107,53,0.2)" },
  paid: { label: "付费", bg: "rgba(168,85,247,0.1)", color: "#c084fc", border: "rgba(168,85,247,0.2)" },
};

export function ToolDetailContent({ tool, category, relatedTools }: {
  tool: Tool;
  category?: { id: string; name: string };
  relatedTools: Array<{ id: string; name: string; description: string; logo: string; rating: number }>;
}) {
  const pricing = pricingConfig[tool.pricing];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Breadcrumb */}
      <div className="border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <div className="container py-4">
          <nav className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
            <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">首页</Link>
            <ChevronRight size={14} />
            <Link href="/tools" className="hover:text-[var(--color-accent)] transition-colors">全部工具</Link>
            {category && (
              <>
                <ChevronRight size={14} />
                <Link href={`/categories/${category.id}`} className="hover:text-[var(--color-accent)] transition-colors">
                  {category.name}
                </Link>
              </>
            )}
            <ChevronRight size={14} />
            <span className="text-[var(--color-text)]">{tool.name}</span>
          </nav>
        </div>
      </div>

      {/* ── Hero：Logo + 基本信息 ── */}
      <section className="pt-10 pb-10">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row gap-8 items-start"
          >
            {/* Logo */}
            <div className="w-24 h-24 rounded-2xl bg-[var(--color-bg-card)] border border-[var(--color-border)] flex items-center justify-center text-5xl flex-shrink-0">
              {tool.logo}
            </div>

            {/* 核心信息 */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{tool.name}</h1>
                <span
                  className="tag text-xs px-3 py-1 font-semibold"
                  style={{ background: pricing.bg, color: pricing.color, borderColor: pricing.border }}
                >
                  {pricing.label}
                </span>
              </div>

              {/* 评分 + 分类 */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-1.5">
                  <div className="flex">
                    {[1,2,3,4,5].map(i => (
                      <Star
                        key={i}
                        size={16}
                        className={i <= Math.round(tool.rating) ? "text-yellow-500 fill-yellow-500" : "text-[var(--color-border)]"}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-[var(--color-text)]">{tool.rating}</span>
                </div>
                {category && (
                  <>
                    <span className="text-[var(--color-border)]">·</span>
                    <span className="text-sm text-[var(--color-text-secondary)]">{category.name}</span>
                  </>
                )}
              </div>

              {/* 详细描述 */}
              <p className="text-base text-[var(--color-text-secondary)] max-w-2xl leading-relaxed mb-8">
                {tool.longDescription}
              </p>

              {/* 行动按钮 */}
              <a href={tool.website} target="_blank" rel="noopener noreferrer">
                <button className="btn-primary text-sm px-7 py-3 flex items-center gap-2">
                  访问官网 <ExternalLink size={15} />
                </button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container">
        <div className="h-px bg-[var(--color-border)]" />
      </div>

      {/* ── 优缺点 ── */}
      <section className="py-10">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-6">
            {/* 优点 */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div className="card p-7 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                    <Check size={16} className="text-green-400" />
                  </div>
                  <h2 className="text-lg font-bold">优点</h2>
                </div>
                <ul className="space-y-3">
                  {tool.pros.map((pro, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2 flex-shrink-0" />
                      <span className="text-[var(--color-text-secondary)] leading-relaxed">{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* 缺点 */}
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div className="card p-7 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <X size={16} className="text-red-400" />
                  </div>
                  <h2 className="text-lg font-bold">缺点</h2>
                </div>
                <ul className="space-y-3">
                  {tool.cons.map((con, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                      <span className="text-[var(--color-text-secondary)] leading-relaxed">{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 标签 ── */}
      <section className="pb-10">
        <div className="container">
          <div className="card p-7">
            <h2 className="text-base font-bold mb-4 text-[var(--color-text-secondary)] uppercase tracking-wider">
              标签
            </h2>
            <div className="flex flex-wrap gap-2">
              {tool.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] border border-[var(--color-border)]/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 相关工具 ── */}
      {relatedTools.length > 0 && (
        <section className="pb-20">
          <div className="container">
            <h2 className="text-xl font-bold mb-6">相关工具</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedTools.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                >
                  <Link href={`/tools/${t.id}`}>
                    <div className="card p-5 h-full cursor-pointer group">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-[var(--color-bg-secondary)] border border-[var(--color-border)] flex items-center justify-center text-xl group-hover:border-[var(--color-accent)]/30 transition-colors">
                          {t.logo}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-bold text-sm truncate group-hover:text-[var(--color-accent)] transition-colors">
                            {t.name}
                          </h3>
                          <div className="flex items-center gap-0.5 mt-0.5">
                            <Star size={11} className="text-yellow-500 fill-yellow-500" />
                            <span className="text-xs text-[var(--color-text-muted)]">{t.rating}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-[var(--color-text-secondary)] line-clamp-2 leading-relaxed">
                        {t.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer 缺失提醒 */}
    </div>
  );
}