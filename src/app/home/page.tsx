import type { Metadata } from "next";
import { HomePage } from "@/components/sites/nicenews/home-page";
import { SiteShell } from "@/components/sites/nicenews/site-shell";

export const metadata: Metadata = {
  title: "Home - Nice News",
  description: "News, but only the good stuff.",
};

export default function Page() {
  return (
    <SiteShell>
      <HomePage />
    </SiteShell>
  );
}
