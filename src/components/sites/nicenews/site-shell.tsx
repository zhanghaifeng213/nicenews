import type { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import "./site.css";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="nn-site">
      <SiteHeader />
      <main className="nn-site-main" id="content">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
