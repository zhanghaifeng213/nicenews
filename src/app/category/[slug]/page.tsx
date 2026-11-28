import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, storiesForCategory, storyPath } from "@/components/sites/nicenews/site-data";
import { SiteShell } from "@/components/sites/nicenews/site-shell";

const pages = [
  ...categories.map((category) => ({
    slug: category.path.split("/").pop() ?? "",
    name: category.name,
    path: category.path,
  })),
  { slug: "exclusive", name: "Exclusive", path: "/category/exclusive" },
];

export function generateStaticParams() {
  return pages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = pages.find((item) => item.slug === slug);
  return { title: page ? `${page.name} - Nice News` : "Nice News" };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = pages.find((item) => item.slug === slug);
  if (!page) notFound();
  const items = storiesForCategory(page.path);

  return (
    <SiteShell>
      <div className="nn-page">
        <h1>{page.name}</h1>
        {items.length === 0 ? (
          <p>Stories in this topic are not on the homepage sample cloned here.</p>
        ) : (
          <div className="nn-category-list">
            {items.map((story) => (
              <Link key={story.slug} href={storyPath(story)}>
                {story.image ? <img src={story.image} alt="" /> : <span />}
                <h2>{story.title}</h2>
              </Link>
            ))}
          </div>
        )}
      </div>
    </SiteShell>
  );
}
