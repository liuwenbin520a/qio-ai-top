"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star, Zap, Search, TrendingUp, Shield, Users, Globe } from "lucide-react";
import { tools, categories, getFeaturedTools } from "@/lib/data";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// Hero Section
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute inset-0 noise-overlay" />
      
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#00d4ff] rounded-full blur-[180px] animate-pulse-glow" />
      <div className="absolute bottom-1/3 right-1/5 w-[400px] h-[400px] bg-[#ff6b35] rounded-full blur-[150px] opacity-10" />

      <div className="container relative z-10 text-center pt-36 pb-16">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--color-bg-card)]/70 border border-[var(--color-border)] backdrop-blur-sm mb-8">
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-[var(--color-text-secondary)]">
              已收录 <strong className="text-[var(--color-text)] font-semibold">{tools.length}+</strong> 款AI工具
            </span>
          </div>

          <h1 className="mb-7 tracking-tight">
            发现最好的<br />
            <span className="gradient-text">AI工具</span>
          </h1>

          <p className="text-lg md:text-xl text-[var(--color-text-secondary)] max-w-xl mx-auto mb-12 leading-relaxed px-4">
            专业评测 · 实用教程 · 实时更新<br className="hidden sm:block" />帮你找到最适合的AI助手
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tools">
              <button className="btn-primary text-base px-10 py-4 flex items-center justify-center gap-2.5 min-w-[200px]">
                浏览全部工具 <ArrowRight size={18} />
              </button>
            </Link>
            <Link href="/categories">
              <button className="btn-secondary text-base px-10 py-4 min-w-[200px]">按分类查看</button>
            </Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-20 max-w-4xl mx-auto px-4">
          {[
            { icon: Zap, label: "AI工具", value: `${tools.length}+` },
            { icon: Users, label: "分类覆盖", value: `${categories.length}类` },
            { icon: Star, label: "平均评分", value: "4.6" },
            { icon: Globe, label: "月更新", value: "50+" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-2 py-5 px-4 rounded-2xl bg-[var(--color-bg-card)]/50 border border-[var(--color-border)]/50">
              <stat.icon size={22} className="text-[var(--color-accent)]" />
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-[var(--color-text-muted)]">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Featured Tools Section
function FeaturedTools() {
  const featured = getFeaturedTools();
  return (
    <section className="py-20 md:py-28 relative">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="container relative">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="text-sm text-[var(--color-accent)] font-medium mb-2 uppercase">Editor&apos;s Pick</p>
            <h2 className="mb-2">精选推荐</h2>
            <p className="text-[var(--color-text-secondary)]">编辑团队严选，品质有保障</p>
          </div>
          <Link href="/tools"><button className="btn-secondary text-sm py-2.5 px-5">查看全部</button></Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((tool, i) => (
            <motion.div key={tool.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <Link href={`/tools/${tool.id}`}>
                <div className="card p-6 h-full cursor-pointer group">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-14 h-14 rounded-xl bg-[var(--color-bg-secondary)] border border-[var(--color-border)] flex items-center justify-center text-2xl">{tool.logo}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <h3 className="text-lg font-bold truncate">{tool.name}</h3>
                        {tool.pricing === "free" && <span className="tag tag-free text-[10px]">免费</span>}
                        {tool.pricing === "freemium" && <span className="tag tag-freemium text-[10px]">免费+</span>}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Star size={12} className="text-yellow-500 fill-yellow-500" />
                        <span className="text-[var(--color-text-muted)]">{tool.rating}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--color-text-secondary)] mb-4 line-clamp-2">{tool.longDescription}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {tool.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-[11px] px-2.5 py-1 rounded-md bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)]">{tag}</span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Categories Grid
function CategoriesGrid() {
  const iconMap: Record<string, string> = { MessageSquare: "💬", Image: "🖼️", Video: "🎬", Music: "🎵", PenTool: "✏️", Code: "💻", Zap: "⚡", Search: "🔍" };
  return (
    <section className="py-20 md:py-28 bg-[var(--color-bg-secondary)]">
      <div className="container">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-sm text-[var(--color-accent)] font-medium mb-2 uppercase">Categories</p>
          <h2 className="mb-3">工具分类</h2>
          <p className="text-[var(--color-text-secondary)]">按场景快速找到你需要的AI工具</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-4">
          {categories.map((cat, i) => (
            <motion.div key={cat.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Link href={`/categories/${cat.id}`}>
                <div className="card p-8 text-center cursor-pointer group">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-all group-hover:scale-110" style={{ backgroundColor: `${cat.color}15` }}>
                    <span style={{ fontSize: "28px" }}>{iconMap[cat.icon]}</span>
                  </div>
                  <h3 className="font-bold text-[16px] mb-2">{cat.name}</h3>
                  <p className="text-xs text-[var(--color-text-muted)]">{cat.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Features
function Features() {
  const features = [
    { icon: Search, title: "深度评测", desc: "每款工具都经过真实使用测试，客观评价优缺点" },
    { icon: Shield, title: "安全可靠", desc: "只推荐正规工具，保障您的数据安全和隐私" },
    { icon: TrendingUp, title: "实时更新", desc: "紧跟AI行业动态，第一时间收录新工具新功能" },
  ];
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-6 px-4">
          {features.map((feat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="card p-8 h-full">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 flex items-center justify-center mb-6">
                  <feat.icon size={22} className="text-[var(--color-accent)]" />
                </div>
                <h3 className="text-lg font-bold mb-3">{feat.title}</h3>
                <p className="text-sm text-[var(--color-text-secondary)]">{feat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA
function CTA() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#00d4ff]/[0.08] via-transparent to-[#ff6b35]/[0.08] border border-[var(--color-border)] p-10 md:p-16 text-center">
          <div className="absolute inset-0 grid-pattern opacity-40" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">准备好开始了吗？</h2>
          <p className="text-[var(--color-text-secondary)] mb-10 max-w-md mx-auto">立即探索 {tools.length}+ 款AI工具，找到属于你的效率利器</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tools"><button className="btn-primary px-10 py-4">开始探索</button></Link>
            <Link href="/blog"><button className="btn-secondary px-10 py-4">阅读博客</button></Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <FeaturedTools />
        <CategoriesGrid />
        <Features />
        <CTA />
      </main>
      <Footer />
    </>
  );
}