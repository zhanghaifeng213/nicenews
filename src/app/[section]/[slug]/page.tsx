import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findStory, stories, storyPath } from "@/components/sites/nicenews/site-data";
import { SiteShell } from "@/components/sites/nicenews/site-shell";

export function generateStaticParams() {
  return stories.map((story) => ({ section: story.section, slug: story.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string; slug: string }>;
}): Promise<Metadata> {
  const { section, slug } = await params;
  const story = findStory(section, slug);
  return { title: story ? `${story.title} - Nice News` : "Nice News" };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ section: string; slug: string }>;
}) {
  const { section, slug } = await params;
  const story = findStory(section, slug);
  if (!story) notFound();

  return (
    <SiteShell>
      <article className="nn-article">
        <Link className="nn-cat" href={story.categoryPath}>
          {story.category}
        </Link>
        <h1>{story.title}</h1>
        {story.image ? <img className="nn-article-hero" src={story.image} alt="" /> : null}
        {story.excerpt ? <p className="nn-article-dek">{story.excerpt}</p> : null}
        {story.date || story.author ? (
          <p className="nn-meta">
            {[story.date, story.author].filter(Boolean).join(" | ")}
          </p>
        ) : null}
        <p className="nn-dek">
          <a href={`https://nicenews.com${storyPath(story)}`}>Read the full story on Nice News</a>
        </p>
      </article>
    </SiteShell>
  );
}
