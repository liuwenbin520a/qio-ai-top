import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getToolById, getToolsByCategory, tools, categories } from "@/lib/data";
import { ToolDetailContent } from "./ToolDetailContent";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ToolDetailPage({ params }: PageProps) {
  const { id } = await params;
  const tool = getToolById(id);

  if (!tool) {
    notFound();
  }

  const category = categories.find((c) => c.id === tool.category);
  const relatedTools = getToolsByCategory(tool.category)
    .filter((t) => t.id !== tool.id)
    .slice(0, 3);

  return (
    <ToolDetailContent
      tool={tool}
      category={category}
      relatedTools={relatedTools.map((t) => ({
        id: t.id,
        name: t.name,
        description: t.description,
        logo: t.logo,
        rating: t.rating,
      }))}
    />
  );
}

// Generate static params for all tools
export async function generateStaticParams() {
  return tools.map((tool) => ({
    id: tool.id,
  }));
}

// Generate metadata for each tool page
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tool = getToolById(id);

  if (!tool) {
    return {
      title: "工具未找到",
    };
  }

  return {
    title: `${tool.name} - AI工具评测与使用教程`,
    description: tool.longDescription,
    keywords: [tool.name, ...tool.tags, "AI工具", "评测", "教程"],
    openGraph: {
      title: `${tool.name} - QIO AI评测`,
      description: tool.description,
      type: "article",
    },
  };
}
