import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { categories } from "@/lib/data";
import { getToolsByCategory } from "@/lib/data";

export const metadata: Metadata = {
  title: "工具分类 - QioAI",
  description: "按场景浏览AI工具：AI对话、AI绘画、AI视频、AI编程、AI音频、AI写作等分类导航。",
};

const iconMap: Record<string, string> = {
  MessageSquare: "💬", Image: "🖼️", Video: "🎬", Music: "🎵",
  PenTool: "✏️", Code: "💻", Zap: "⚡", Search: "🔍",
};

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <Navigation />

      <section className="pt-36 pb-14 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-[#00d4ff] rounded-full blur-[160px] opacity-[0.07]" />
        <div className="container relative z-10 text-center px-4">
          <p className="text-sm text-[var(--color-accent)] font-medium mb-3 tracking-wide uppercase">Browse by Category</p>
          <h1 className="mb-3">工具<span className="gradient-text">分类</span></h1>
          <p className="text-[var(--color-text-secondary)]">按场景快速找到你需要的AI工具</p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container px-4">
          <div className="flex justify-center">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl">
              {categories.map((cat) => {
                const toolCount = getToolsByCategory(cat.id).length;
                return (
                  <Link key={cat.id} href={`/categories/${cat.id}`}>
                    <div className="card p-7 cursor-pointer group h-full text-center">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110" style={{ backgroundColor: `${cat.color}15` }}>
                        <span className="text-3xl">{iconMap[cat.icon]}</span>
                      </div>
                      <h3 className="font-bold text-[15px] mb-1">{cat.name}</h3>
                      <p className="text-xs text-[var(--color-text-muted)] mb-3">{cat.description}</p>
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-xs font-medium text-[var(--color-text-muted)]">{toolCount} 个工具</span>
                        <span className="text-xs font-medium" style={{ color: cat.color }}>查看 →</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}