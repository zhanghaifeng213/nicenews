import Link from "next/link";
import { stories, storyPath, type Story } from "./site-data";

function StoryLink({ story }: { story: Story }) {
  return <Link href={storyPath(story)}>{story.title}</Link>;
}

export function HomePage() {
  const top = stories.slice(0, 4);
  const hero = stories[4];
  const side = stories.slice(5, 7);
  const hello = stories[7];
  const stack = stories.slice(8, 11);
  const featured = stories.slice(11, 14);
  const kindness = stories[14];
  const more = stories.slice(15);

  return (
    <div className="nn-home">
      <div className="nn-wrap nn-hero-grid">
        <section>
          <h2 className="nn-kicker">TOP NEWS</h2>
          <div className="nn-link-list">
            {top.map((story) => (
              <StoryLink key={story.slug} story={story} />
            ))}
          </div>
        </section>
        <article className="nn-hero-card">
          <Link href={storyPath(hero)}>
            {hero.image ? <img src={hero.image} alt="" /> : null}
            <span className="nn-cat">{hero.category}</span>
            <h2>{hero.title}</h2>
          </Link>
          <p className="nn-dek">{hero.excerpt}</p>
          <p className="nn-meta">
            {hero.date} | {hero.author}
          </p>
        </article>
        <div className="nn-link-list">
          {side.map((story) => (
            <StoryLink key={story.slug} story={story} />
          ))}
        </div>
      </div>
      <div className="nn-wrap">
        <Link className="nn-banner" href="/">
          <svg className="nn-sun" width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
            <circle cx="21" cy="21" r="8" fill="#ffb600" />
            <g stroke="#ffb600" strokeWidth="3" strokeLinecap="round">
              <path d="M21 4v6M21 32v6M4 21h6M32 21h6M8.5 8.5l4.2 4.2M29.3 29.3l4.2 4.2M33.5 8.5l-4.2 4.2M12.7 29.3l-4.2 4.2" />
            </g>
          </svg>
          Wake up to good news
        </Link>
      </div>
      <div className="nn-wrap nn-feature-grid">
        <article className="nn-story-card">
          <Link href={storyPath(hello)}>
            {hello.image ? <img src={hello.image} alt="" /> : null}
            <span className="nn-cat">{hello.category}</span>
            <h2>{hello.title}</h2>
          </Link>
          <p className="nn-dek">{hello.excerpt}</p>
          <p className="nn-meta">
            {hello.date} | {hello.author}
          </p>
        </article>
        <div className="nn-stack">
          {stack.map((story) => (
            <StoryLink key={story.slug} story={story} />
          ))}
        </div>
      </div>
      <div className="nn-wrap nn-kind-grid">
        <section>
          <p className="nn-feature-label">Featured</p>
          <div className="nn-feature-list">
            {featured.map((story) => (
              <StoryLink key={story.slug} story={story} />
            ))}
          </div>
        </section>
        <article className="nn-story-card">
          <Link href={storyPath(kindness)}>
            {kindness.image ? <img src={kindness.image} alt="" /> : null}
            <span className="nn-cat">{kindness.tag ?? kindness.category}</span>
            <h2>{kindness.title}</h2>
          </Link>
          <p className="nn-dek">{kindness.excerpt}</p>
          <p className="nn-meta">
            {kindness.date} | {kindness.author}
          </p>
        </article>
      </div>
      <div className="nn-wrap">
        <h2 className="nn-more-title">More Stories</h2>
        <div className="nn-more-grid">
          {more.map((story) => (
            <article className="nn-more-card" key={story.slug}>
              <Link href={storyPath(story)}>
                {story.image ? <img src={story.image} alt="" /> : null}
                <h3>{story.title}</h3>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
