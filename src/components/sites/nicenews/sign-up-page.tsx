import { SubscribeForm } from "./subscribe-form";
import "./signup.css";

const HOME_URL = "/home";

export function SignUpPage() {
  return (
    <div className="nn-signup">
      <a className="sr-only" href="#content">
        Skip to content
      </a>
      <div className="nn-topbar" />
      <header className="nn-header">
        <a href={HOME_URL}>
          <img
            className="nn-logo"
            src="/sites/nicenews/logo.svg"
            alt="Nice News"
          />
        </a>
      </header>
      <main className="nn-main" id="content">
        <div className="nn-row">
          <div className="nn-copy">
            <img
              className="nn-mark"
              src="/sites/nicenews/mark.svg"
              alt=""
            />
            <h1 className="nn-title">News, but only the good stuff.</h1>
            <p className="nn-lede">
              Nice News sends a daily digest to your inbox each morning with
              only positive news stories. Wake up with over 1 million readers
              and start your day inspired.
            </p>
            <SubscribeForm />
            <p className="nn-terms">
              By subscribing you are agreeing to our{" "}
              <a href="/privacy-policy">privacy policy</a> and{" "}
              <a href="/terms">terms of use</a>.
            </p>
            <a className="nn-continue" href={HOME_URL}>
              Continue to Nice News
              <img src="/sites/nicenews/arrow.png" alt="" width={36} height={12} />
            </a>
          </div>
          <div className="nn-phone">
            <img
              src="/sites/nicenews/phone.png"
              alt=""
              width={521}
              height={1024}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
