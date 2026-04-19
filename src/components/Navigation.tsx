"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Zap } from "lucide-react";

const navLinks = [
  { href: "/", label: "首页" },
  { href: "/tools", label: "工具" },
  { href: "/categories", label: "分类" },
  { href: "/blog", label: "博客" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-bg)]/95 backdrop-blur-xl border-b border-[var(--color-border)]/60">
      <div className="container">
        <div className="flex items-center justify-between h-16">

          {/* Logo - 更大更醒目 */}
          <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#0099cc] flex items-center justify-center shadow-lg shadow-[#00d4ff]/25 group-hover:shadow-[#00d4ff]/40 transition-shadow">
              <Zap size={18} className="text-[var(--color-bg)]" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-base tracking-tight text-[var(--color-text)] group-hover:text-white transition-colors">
                Qio<span className="text-[var(--color-accent)]">AI</span>
              </span>
              <span className="text-[10px] text-[var(--color-text-muted)] tracking-widest uppercase">AI工具导航</span>
            </div>
          </Link>

          {/* Desktop Nav - 居中，间距加大 */}
          <div className="hidden md:flex items-center justify-center gap-1 flex-1 mx-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[var(--color-text-secondary)] hover:text-white hover:bg-[var(--color-bg-card)] transition-all border border-transparent hover:border-[var(--color-border)]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side - 预留广告/品牌位 */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            <Link
              href="/tools"
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/20 hover:bg-[var(--color-accent)]/20 transition-all"
            >
              🚀 探索AI工具
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2.5 rounded-xl hover:bg-[var(--color-bg-card)] text-[var(--color-text-secondary)] transition-all"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-[var(--color-border)]/60 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-2.5 rounded-xl text-sm font-medium text-[var(--color-text-secondary)] hover:text-white hover:bg-[var(--color-bg-card)] transition-all"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}