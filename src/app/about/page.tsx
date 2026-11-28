import type { Metadata } from "next";
import Link from "next/link";
import { faqs, notes, team } from "@/components/sites/nicenews/site-data";
import { SiteShell } from "@/components/sites/nicenews/site-shell";

export const metadata: Metadata = {
  title: "Mission - Nice News",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="nn-page nn-prose">
        <h1>We are on a mission to re-imagine how people interact with their daily news feed.</h1>
        <p>
          Nice News launched in February 2022 as an email digest that could be read over a cup of
          coffee. It has since grown into a safe space to catch up on uplifting news that might
          otherwise be missed. Through these stories, we hope our readers can see the world through
          a more optimistic lens.
        </p>
        <h2>Together, we can redefine what’s newsworthy.</h2>
        <p>
          How many good news outlets are you familiar with? This question drove us to create Nice
          News — the realization that there’s an ever-present need to cover uplifting content in a
          unifying way.
        </p>
        <p>
          News doesn’t always have to be violence and crisis. It’s also noteworthy stories that
          have the potential to create widespread, positive impact: Things like scientific
          discoveries, environmental advancements, and people creating change to better our world.
          At Nice News, we want to bring these stories to the forefront so more people can see the
          good that occurs every day.
        </p>
        <p>We believe some of the world’s biggest problems can be solved by simply shifting our collective outlook.</p>
        <h2>Learn more about the team of journalists and entrepreneurs who came together to bring Nice News to life.</h2>
        <div className="nn-team">
          {team.map((person) => (
            <article key={person.name}>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
            </article>
          ))}
        </div>
        <h2>Frequently Asked Questions</h2>
        <div className="nn-faq">
          {faqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>
                {item.answer}{" "}
                {item.question.startsWith("How do I sign up") ? <Link href="/">Sign up</Link> : null}
              </p>
            </details>
          ))}
        </div>
        <h2>Nice Notes From Our Community</h2>
        {notes.map((note) => (
          <blockquote className="nn-note" key={note.quote}>
            <p>{note.quote}</p>
            <span>– {note.by}</span>
          </blockquote>
        ))}
      </div>
    </SiteShell>
  );
}
