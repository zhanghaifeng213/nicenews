import Link from "next/link";
import { categories } from "./site-data";

export function SiteFooter() {
  return (
    <footer className="nn-footer">
      <div className="nn-wrap nn-footer-grid">
        <section>
          <h2>Topics</h2>
          <ul>
            {categories.map((category) => (
              <li key={category.path}>
                <Link href={category.path}>{category.name}</Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Company</h2>
          <ul>
            <li>
              <Link href="/about">Mission</Link>
            </li>
            <li>
              <a href="https://airtable.com/shr3P0L2iDwl8Z7UO">Submit a Story</a>
            </li>
            <li>
              <a href="https://advertise.britannica.com/">Advertise With Us</a>
            </li>
          </ul>
        </section>
        <section>
          <h2>More</h2>
          <ul>
            <li>
              <Link href="/contact">Contact Us</Link>
            </li>
            <li>
              <Link href="/terms">Terms of Use</Link>
            </li>
            <li>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <a href="https://nicenews.com/home/#cmpscreen">Your Privacy Rights</a>
            </li>
          </ul>
        </section>
        <section>
          <h2>About</h2>
          <p>
            Our mission at Nice News is to re-envision how we engage with news, sharing stories
            that inspire, connect, and empower. It’s time to expand what we consider newsworthy.{" "}
            <Link href="/about">Learn more</Link>.
          </p>
        </section>
      </div>
      <p className="nn-wrap nn-copy">Copyright © 2026 Nice News</p>
    </footer>
  );
}
