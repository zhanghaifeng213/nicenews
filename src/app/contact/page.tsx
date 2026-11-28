import type { Metadata } from "next";
import { ContactForm } from "@/components/sites/nicenews/contact-form";
import { SiteShell } from "@/components/sites/nicenews/site-shell";

export const metadata: Metadata = {
  title: "Contact Us - Nice News",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <div className="nn-page">
        <h1>Contact Us</h1>
        <p>
          Do you have a question, comment, or concern you’d like to share with the Nice News team?
          Or would you simply like to say hello? We’d love to hear from you!
        </p>
        <ContactForm />
      </div>
    </SiteShell>
  );
}
