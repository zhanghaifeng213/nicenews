import type { Metadata } from "next";
import { SiteShell } from "@/components/sites/nicenews/site-shell";

export const metadata: Metadata = {
  title: "Terms of Use - Nice News",
};

export default function TermsPage() {
  return (
    <SiteShell>
      <div className="nn-page nn-prose">
        <h1>Terms of Use</h1>
        <p>
          Nice News is published by Inbox Studio. The terms that govern the site and newsletter
          are the Inbox Studio user agreement.
        </p>
        <p>
          <a href="https://nicenews.com/terms/">Read the terms on Nice News</a>
        </p>
      </div>
    </SiteShell>
  );
}
