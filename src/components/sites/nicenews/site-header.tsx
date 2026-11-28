"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories, stories, storyPath } from "./site-data";

const menuLinks = [
  { label: "Mission", href: "/about" },
  { label: "Merch", href: "https://becauseweekend.com/collections/nice-news" },
  { label: "Submit a Story", href: "https://airtable.com/shr3P0L2iDwl8Z7UO" },
  { label: "Contact Us", href: "/contact" },
  { label: "Advertise with Us", href: "https://advertise.britannica.com/" },
  { label: "Sign Up", href: "/" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return stories.slice(0, 6);
    return stories.filter((story) => story.title.toLowerCase().includes(needle)).slice(0, 8);
  }, [query]);

  return (
    <header className="nn-site-header">
      <div className="nn-site-top" />
      <div className="nn-brand-row">
        <button
          className="nn-menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Main Menu"
          onClick={() => {
            setMenuOpen(true);
            setSearchOpen(false);
          }}
        >
          <span className="nn-menu-icon" />
        </button>
        <Link href="/home">
          <img className="nn-brand-logo" src="/sites/nicenews/logo.svg" alt="Nice News" />
        </Link>
        <button
          className="nn-search-button"
          type="button"
          aria-label="Search icon link"
          onClick={() => {
            setSearchOpen(true);
            setMenuOpen(false);
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <circle cx="7.5" cy="7.5" r="5.5" fill="none" stroke="#1e293b" strokeWidth="1.6" />
            <path d="M12 12.2 16 16" fill="none" stroke="#1e293b" strokeWidth="1.6" />
          </svg>
        </button>
      </div>
      <nav className="nn-nav-row" aria-label="Site Navigation">
        {categories.map((category) => (
          <Link
            key={category.path}
            href={category.path}
            aria-current={pathname === category.path ? "page" : undefined}
          >
            {category.name}
          </Link>
        ))}
      </nav>
      {menuOpen ? (
        <div className="nn-overlay" onClick={() => setMenuOpen(false)}>
          <div
            className="nn-drawer"
            role="dialog"
            aria-label="Main Menu"
            onClick={(event) => event.stopPropagation()}
          >
            <header>
              <strong>Menu</strong>
              <button type="button" onClick={() => setMenuOpen(false)}>
                Close menu
              </button>
            </header>
            <nav>
              {menuLinks.map((link) =>
                link.href.startsWith("/") ? (
                  <Link key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </Link>
                ) : (
                  <a key={link.label} href={link.href}>
                    {link.label}
                  </a>
                ),
              )}
            </nav>
          </div>
        </div>
      ) : null}
      {searchOpen ? (
        <div className="nn-overlay" onClick={() => setSearchOpen(false)}>
          <div
            className="nn-search-panel"
            role="dialog"
            aria-label="Search"
            onClick={(event) => event.stopPropagation()}
          >
            <header>
              <h2>Start typing and press enter to search</h2>
              <button type="button" onClick={() => setSearchOpen(false)}>
                Close
              </button>
            </header>
            <form
              onSubmit={(event) => {
                event.preventDefault();
              }}
            >
              <label className="sr-only" htmlFor="nn-site-search">
                Search
              </label>
              <input
                id="nn-site-search"
                value={query}
                placeholder="Search"
                onChange={(event) => setQuery(event.target.value)}
              />
            </form>
            <ul>
              {results.map((story) => (
                <li key={storyPath(story)}>
                  <Link href={storyPath(story)} onClick={() => setSearchOpen(false)}>
                    {story.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </header>
  );
}
