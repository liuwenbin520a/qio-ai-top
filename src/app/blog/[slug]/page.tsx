import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, User, ChevronRight, BookOpen } from "lucide-react";
import { blogPosts, getPostBySlug } from "@/lib/blog";
import { tools } from "@/lib/data";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "文章未找到" };
  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `https://qio-ai.top/blog/${post.slug}`,
      images: [{ url: post.coverImage || "/og-image.png", alt: post.title }],
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage || "/og-image.png"],
    },
    alternates: {
      canonical: `https://qio-ai.top/blog/${post.slug}`,
    },
  };
}

function renderContent(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (const line of lines) {
    if (!line.trim()) {
      key++;
      elements.push(<div key={key} className="h-5" />);
      continue;
    }

    // h2
    if (line.startsWith("## ")) {
      key++;
      elements.push(
        <h2 key={key} className="text-xl font-bold mt-10 mb-3 pb-2 border-b border-[var(--color-border)]">
          {line.slice(3)}
        </h2>
      );
      continue;
    }

    // h3
    if (line.startsWith("### ")) {
      key++;
      elements.push(
        <h3 key={key} className="text-lg font-bold mt-8 mb-2">{line.slice(4)}</h3>
      );
      continue;
    }

    // bold line (standalone)
    if (line.startsWith("**") && line.endsWith("**")) {
      key++;
      elements.push(
        <p key={key} className="font-bold text-[var(--color-text)] mt-4 mb-1">{line.slice(2, -2)}</p>
      );
      continue;
    }

    // h4
    if (line.startsWith("#### ")) {
      key++;
      elements.push(
        <h4 key={key} className="text-base font-bold mt-6 mb-2 text-[var(--color-text)]">{line.slice(5)}</h4>
      );
      continue;
    }

    // list item
    if (line.startsWith("- ") || line.startsWith("* ")) {
      key++;
      elements.push(
        <li key={key} className="ml-4 mb-1.5 text-sm text-[var(--color-text-secondary)] list-none before:content-[''] before:inline-block before:w-1.5 before:h-1.5 before:rounded-full before:bg-[var(--color-accent)] before:mr-3 before:mt-[8px] before:flex-shrink-0 leading-relaxed">
          {line.slice(2)}
        </li>
      );
      continue;
    }

    // numbered list
    if (/^\d+\.\s/.test(line)) {
      key++;
      elements.push(
        <li key={key} className="ml-4 mb-1.5 text-sm text-[var(--color-text-secondary)] list-none leading-relaxed">
          <span className="text-[var(--color-accent)] font-medium">{line.match(/^\d+/)?.[0]}.</span>{" "}
          {line.replace(/^\d+\.\s/, "")}
        </li>
      );
      continue;
    }

    // check list ✅ ❌
    if (line.startsWith("✅ ") || line.startsWith("❌ ")) {
      key++;
      const isPlus = line.startsWith("✅");
      const text = line.slice(3);
      elements.push(
        <p key={key} className={`ml-4 mb-1 text-sm flex items-start gap-2`}>
          <span className={isPlus ? "text-green-400" : "text-red-400"}>{isPlus ? "✅" : "❌"}</span>
          <span className="text-[var(--color-text-secondary)] leading-relaxed">{text}</span>
        </p>
      );
      continue;
    }

    // blockquote
    if (line.startsWith("> ")) {
      key++;
      elements.push(
        <blockquote key={key} className="ml-4 my-4 pl-4 border-l-2 border-[var(--color-accent)] text-sm text-[var(--color-text-secondary)] italic">
          {line.slice(2)}
        </blockquote>
      );
      continue;
    }

    // code block
    if (line.startsWith("```")) {
      key++;
      elements.push(
        <pre key={key} className="my-4 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border)] p-4 text-xs overflow-x-auto text-[var(--color-text-secondary)]">
          {line.slice(3)}
        </pre>
      );
      continue;
    }

    // inline bold
    if (line.includes("**")) {
      key++;
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      elements.push(
        <p key={key} className="mb-3 text-sm leading-relaxed">
          {parts.map((part, i) => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return <strong key={i} className="font-bold text-[var(--color-text)]">{part.slice(2, -2)}</strong>;
            }
            return <span key={i} className="text-[var(--color-text-secondary)]">{part}</span>;
          })}
        </p>
      );
      continue;
    }

    // default paragraph
    key++;
    elements.push(
      <p key={key} className="mb-3 text-sm text-[var(--color-text-secondary)] leading-relaxed">
        {line}
      </p>
    );
  }

  return elements;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const relatedTools = tools.filter(t =>
    post.tags.some(tag =>
      t.tags.some(t => t.toLowerCase().includes(tag.toLowerCase()))
    )
  ).slice(0, 4);

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <Navigation />

      <article>
        {/* ── Header ── */}
        <header className="pt-28 pb-10 relative overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#00d4ff] rounded-full blur-[160px] opacity-[0.07]" />
          <div className="container relative z-10 max-w-3xl">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] mb-8">
              <Link href="/blog" className="flex items-center gap-1.5 hover:text-[var(--color-accent)] transition-colors">
                <BookOpen size={14} />
                博客
              </Link>
              <ChevronRight size={14} />
              <span className="text-xs px-2.5 py-0.5 rounded-md bg-[var(--color-bg-card)] border border-[var(--color-border)] text-[var(--color-text-secondary)]">
                {post.category}
              </span>
            </div>

            {/* 标签 */}
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map(tag => (
                <span key={tag} className="text-xs px-2.5 py-0.5 rounded-md bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/20">
                  #{tag}
                </span>
              ))}
            </div>

            {/* 标题 */}
            <h1 className="text-3xl md:text-5xl font-bold mb-5 leading-tight tracking-tight">
              {post.title}
            </h1>

            {/* 摘要 */}
            <p className="text-base md:text-lg text-[var(--color-text-secondary)] mb-7 leading-relaxed">
              {post.excerpt}
            </p>

            {/* Meta 信息 */}
            <div className="flex flex-wrap items-center gap-5 text-xs text-[var(--color-text-muted)] pb-8">
              <span className="flex items-center gap-1.5">
                <User size={13} />
                {post.author}
              </span>
              <span className="w-px h-3 bg-[var(--color-border)]" />
              <span className="flex items-center gap-1.5">
                <Calendar size={13} />
                {post.date}
              </span>
              <span className="w-px h-3 bg-[var(--color-border)]" />
              <span className="flex items-center gap-1.5">
                <Clock size={13} />
                {post.readTime}
              </span>
            </div>
          </div>
        </header>

        {/* ── 封面分隔线 ── */}
        <div className="container max-w-3xl">
          <div className="h-px bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent mb-10" />
        </div>

        {/* ── 正文 ── */}
        <div className="pb-10">
          <div className="container max-w-3xl">
            <div className="prose-custom">
              {renderContent(post.content)}
            </div>
          </div>
        </div>
      </article>

      {/* ── 相关工具 ── */}
      {relatedTools.length > 0 && (
        <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)] py-12">
          <div className="container max-w-3xl">
            <h2 className="text-lg font-bold mb-6">文章相关工具</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedTools.map(tool => (
                <Link key={tool.id} href={`/tools/${tool.id}`}>
                  <div className="card p-4 text-center cursor-pointer group">
                    <div className="text-3xl mb-2">{tool.logo}</div>
                    <div className="font-bold text-sm group-hover:text-[var(--color-accent)] transition-colors leading-tight">
                      {tool.name}
                    </div>
                    <div className="text-xs text-[var(--color-text-muted)] mt-1 line-clamp-1">
                      {tool.tags[0]}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="pb-20">
        <div className="container max-w-3xl">
          <div className="mt-12 bg-gradient-to-r from-[var(--color-accent)]/[0.06] to-[var(--color-accent-secondary)]/[0.06] rounded-2xl border border-[var(--color-border)] p-8 text-center">
            <h3 className="text-xl font-bold mb-2">想探索更多AI工具？</h3>
            <p className="text-sm text-[var(--color-text-secondary)] mb-5">
              访问 QioAI，收录 {tools.length}+ 款AI工具，持续更新
            </p>
            <Link href="/tools">
              <button className="btn-primary text-sm px-7 py-2.5">
                浏览全部工具 →
              </button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}