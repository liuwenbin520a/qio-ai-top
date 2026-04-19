import Link from "next/link";
import { Zap } from "lucide-react";

const footerLinks = {
  "快速导航": [
    { label: "首页", href: "/" },
    { label: "全部工具", href: "/tools" },
    { label: "工具分类", href: "/categories" },
    { label: "博客文章", href: "/blog" },
  ],
  "热门分类": [
    { label: "AI对话", href: "/categories/chat" },
    { label: "AI绘画", href: "/categories/image" },
    { label: "AI视频", href: "/categories/video" },
    { label: "AI编程", href: "/categories/coding" },
  ],
  "热门工具": [
    { label: "ChatGPT", href: "/tools/chatgpt" },
    { label: "Claude", href: "/tools/claude" },
    { label: "Midjourney", href: "/tools/midjourney" },
    { label: "Kimi", href: "/tools/kimi" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative mt-16 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
      {/* 上方渐变分割线 */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/30 to-transparent" />

      <div className="container py-14 px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#00a8cc] flex items-center justify-center shadow-lg shadow-[#00d4ff]/20">
                <Zap size={15} className="text-[var(--color-bg)]" />
              </div>
              <span className="font-bold text-base">QioAI</span>
            </Link>
            <p className="text-xs text-[var(--color-text-muted)] leading-relaxed pr-4">
              发现最好的AI工具，收录优质AI助手，提供深度评测和实用教程。
            </p>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-xs mb-5 text-[var(--color-text)] uppercase tracking-widest">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[var(--color-border)] mt-10 pt-7 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-[var(--color-text-muted)]">
            © 2025 QioAI · 发现最好的AI工具
          </p>
          <div className="flex items-center gap-5 text-xs text-[var(--color-text-muted)]">
            <Link href="/sitemap.xml" className="hover:text-[var(--color-accent)] transition-colors">Sitemap</Link>
            <span>·</span>
            <Link href="/robots.txt" className="hover:text-[var(--color-accent)] transition-colors">Robots</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}