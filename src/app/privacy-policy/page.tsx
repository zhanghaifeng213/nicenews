import type { Metadata } from "next";
import { SiteShell } from "@/components/sites/nicenews/site-shell";

const sections = [
  "PERSONAL INFORMATION WE COLLECT",
  "HOW WE USE YOUR PERSONAL INFORMATION",
  "HOW WE SHARE YOUR PERSONAL INFORMATION",
  "YOUR CHOICES",
  "OTHER SITES, MOBILE APPLICATIONS, AND SERVICES",
  "SECURITY PRACTICES",
  "INTERNATIONAL DATA TRANSFERS",
  "CHILDREN",
  "COPYRIGHT",
  "CHANGES TO THIS PRIVACY POLICY",
  "NOTICE TO CALIFORNIA RESIDENTS",
  "NOTICE TO NEVADA RESIDENTS",
  "NOTICE TO VIRGINIA RESIDENTS",
  "CONTACTING US",
];

export const metadata: Metadata = {
  title: "Privacy Policy - Nice News",
};

export default function PrivacyPage() {
  return (
    <SiteShell>
      <div className="nn-page nn-prose">
        <h1>Privacy Policy</h1>
        <p>
          This “Privacy Policy” describes the privacy practices of Inbox Studio, Inc. and its
          parent companies, subsidiaries, and affiliates (collectively, “Inbox Studio”, “we”, “us”,
          or “our”) in connection with our websites or digital properties that are owned and
          operated by Inbox Studio and that link to this Privacy Policy, and our email
          communications, newsletters, resources, social media pages, and other services,
          sweepstakes, and features that we offer (collectively, the “Services”), and the rights
          and choices available to individuals with respect to their information.
        </p>
        {sections.map((section) => (
          <h2 key={section}>{section}</h2>
        ))}
        <p>
          The remaining legal sections are published in full at{" "}
          <a href="https://nicenews.com/privacy-policy/">nicenews.com/privacy-policy</a>.
        </p>
      </div>
    </SiteShell>
  );
}
