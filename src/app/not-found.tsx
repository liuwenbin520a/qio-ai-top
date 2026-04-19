"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="container text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-8xl mb-6">🔍</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">页面未找到</h1>
          <p className="text-xl text-[var(--color-text-secondary)] mb-10">
            你访问的页面不存在或已被移除
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <button className="btn-primary flex items-center gap-2">
                <Home size={18} /> 返回首页
              </button>
            </Link>
            <Link href="/tools">
              <button className="btn-secondary flex items-center gap-2">
                <Search size={18} /> 浏览工具
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
