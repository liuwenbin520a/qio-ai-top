import { notFound } from "next/navigation";
import { categories, getToolsByCategory } from "@/lib/data";
import { CategoryPageContent } from "./CategoryPageContent";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CategoryPage({ params }: PageProps) {
  const { id } = await params;
  const category = categories.find((c) => c.id === id);

  if (!category) {
    notFound();
  }

  const tools = getToolsByCategory(category.id);

  return (
    <CategoryPageContent
      category={category}
      tools={tools.map((t) => ({
        id: t.id,
        name: t.name,
        description: t.description,
        logo: t.logo,
        rating: t.rating,
        tags: t.tags,
        pricing: t.pricing,
      }))}
    />
  );
}

// Generate static params
export async function generateStaticParams() {
  return categories.map((cat) => ({
    id: cat.id,
  }));
}

// Generate metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const category = categories.find((c) => c.id === id);

  if (!category) {
    return {
      title: "分类未找到",
    };
  }

  return {
    title: `${category.name} - AI工具推荐`,
    description: category.description,
  };
}
