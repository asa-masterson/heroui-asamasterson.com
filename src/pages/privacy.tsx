import DefaultLayout from "@/layouts/default";
import SEOHead from "@/seo/SEOHead";

const pageStyles = `
  .legal-wrap {
    max-width: 720px;
    margin: 0 auto;
    padding: 3rem 1.5rem 5rem;
  }
  .legal-eyebrow {
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #ff54ff;
    margin-bottom: 1rem;
  }
  .legal-title {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(2rem, 6vw, 3.5rem);
    line-height: 1;
    letter-spacing: -0.02em;
    margin: 0 0 0.5rem;
  }
  .legal-updated {
    font-family: 'DM Mono', monospace;
    font-size: 0.68rem;
    letter-spacing: 0.06em;
    color: var(--muted);
    margin-bottom: 3rem;
  }
  .legal-section { margin-bottom: 2.5rem; }
  .legal-section h2 {
    font-family: 'DM Serif Display', serif;
    font-size: 1.2rem;
    margin: 0 0 0.75rem;
  }
  .legal-section p, .legal-section li {
    font-family: 'DM Mono', monospace;
    font-size: 0.78rem;
    letter-spacing: 0.02em;
    line-height: 1.8;
    color: var(--muted);
  }
  .legal-section ul { padding-left: 1.25rem; margin: 0.5rem 0; }
  .legal-section a { color: #ff54ff; text-decoration: none; }
  .legal-section a:hover { text-decoration: underline; }
`;

const privacyMeta = {
  title: "Privacy Policy — Asa Masterson",
  description: "How asamasterson.com handles your data — analytics, cookies, and third-party services.",
  canonical: "https://asamasterson.com/privacy/",
  ogTitle: "Privacy Policy — Asa Masterson",
  ogDescription: "How asamasterson.com handles your data.",
  ogType: "website" as const,
  ogUrl: "https://asamasterson.com/privacy/",
};

export default function PrivacyPage() {
  return (
    <DefaultLayout>
      <SEOHead meta={privacyMeta} />
      <style>{pageStyles}</style>
      <div className="legal-wrap">
        <p className="legal-eyebrow">Legal</p>
        <h1 className="legal-title">Privacy Policy</h1>
        <p className="legal-updated">Last updated: December 2026</p>

        <div className="legal-section">
          <h2>Overview</h2>
          <p>
            asamasterson.com is a personal portfolio site. I take privacy seriously
            and aim to collect as little data as possible. This page explains what
            is collected and why.
          </p>
        </div>

        <div className="legal-section" id="cookies">
          <h2>Analytics &amp; Cookies</h2>
          <p>
            With your consent, this site uses <strong>Google Analytics 4</strong>{" "}
            to understand how it is used — which pages and games are visited,
            which links are clicked, how far pages are scrolled, and leaderboard
            submissions (game, score and rank). Google Analytics sets first-party
            cookies (<code>_ga</code> and <code>_ga_*</code>, lasting up to 2
            years) to tell visits apart.
          </p>
          <ul>
            <li>
              <strong>Nothing is loaded until you choose.</strong> The Google
              Analytics script is not loaded and no cookies are set unless you
              click &ldquo;Accept&rdquo; on the cookie banner. Rejecting or
              ignoring the banner means no analytics at all.
            </li>
            <li>
              <strong>Change your mind any time</strong> using &ldquo;Cookie
              settings&rdquo; in the footer. Withdrawing consent stops Google
              Analytics immediately and deletes its cookies. I ask again after 12
              months.
            </li>
            <li>
              <strong>No advertising.</strong> Google signals, ad personalisation
              and data sharing for advertising are switched off. Google Analytics
              does not log or store IP addresses.
            </li>
            <li>
              Your choice is remembered in your browser&apos;s local storage (not
              a cookie); this is strictly necessary to respect your decision.
            </li>
          </ul>
          <p>
            Lawful basis: your consent (UK GDPR / EU GDPR Art. 6(1)(a)). Google
            Ireland Ltd acts as my data processor; data may be transferred to the
            US under the EU–US Data Privacy Framework and its UK extension.
            Analytics data is kept for 14 months. See{" "}
            <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer" target="_blank">
              how Google uses data from sites that use its services
            </a>
            .
          </p>
          <p>
            <strong>Page-view counter</strong> — separately, a lightweight
            self-hosted counter tallies total site visits. It sets no cookies and
            stores no personal data or IP addresses.
          </p>
        </div>

        <div className="legal-section">
          <h2>Fonts</h2>
          <p>
            Fonts are loaded via{" "}
            <a href="https://fonts.coollabs.io" rel="noopener noreferrer" target="_blank">
              Coolify's privacy-friendly Google Fonts proxy
            </a>
            . Your IP address is not sent to Google.
          </p>
        </div>

        <div className="legal-section">
          <h2>Search</h2>
          <p>
            The site search widget is powered by Cloudflare AI Search. When you
            use search, your query is processed by Cloudflare in accordance with
            their{" "}
            <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener noreferrer" target="_blank">
              privacy policy
            </a>
            .
          </p>
        </div>

        <div className="legal-section">
          <h2>Site Status</h2>
          <p>
            The status widget in the footer is served by BetterStack. Loading this
            widget may result in a request to BetterStack's servers. See their{" "}
            <a href="https://betterstack.com/privacy" rel="noopener noreferrer" target="_blank">
              privacy policy
            </a>{" "}
            for details.
          </p>
        </div>

        <div className="legal-section">
          <h2>CAPTCHA (Cloudflare Turnstile)</h2>
          <p>
            When submitting a score to a game leaderboard, a{" "}
            <a href="https://www.cloudflare.com/products/turnstile/" rel="noopener noreferrer" target="_blank">
              Cloudflare Turnstile
            </a>{" "}
            challenge is used to verify you are human and prevent spam. Turnstile
            is a privacy-preserving alternative to traditional CAPTCHAs — it does
            not track you across sites or serve ads. The challenge script is loaded
            from Cloudflare and processed according to their{" "}
            <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener noreferrer" target="_blank">
              privacy policy
            </a>
            . It is only active on pages where you choose to submit a leaderboard
            score; it is not loaded anywhere else on the site.
          </p>
        </div>

        <div className="legal-section">
          <h2>Game Leaderboards</h2>
          <p>
            Some games feature optional global leaderboards. If you submit a score
            you provide a display name of your choice. No account is required, and
            no personal information beyond the name you enter is stored.
          </p>
        </div>

        <div className="legal-section" id="other-sites">
          <h2>My Other Sites</h2>
          <p id="pigsare-pink">
            <strong>pigsare.pink</strong> uses Google Analytics 4 in exactly the
            same way as described above: only after you click &ldquo;Accept&rdquo;
            on its cookie banner, with advertising features off, and you can
            change your choice from &ldquo;Cookie settings&rdquo; in its footer.
          </p>
          <p id="status-pages">
            <strong>Status pages</strong> (status.asamasterson.com and
            status.pigsare.pink, hosted by Better Stack) use Google Analytics 4
            in the same consent-based way: only after you click
            &ldquo;Accept&rdquo; on their cookie banner, with advertising
            features off. Use &ldquo;Cookie settings&rdquo; at the bottom of
            the page to change your choice.
          </p>
          <p id="error-pages">
            <strong>Error pages on a.bigfluffy.monster</strong> (shown when one
            of my self-hosted services is unavailable) record each visit on the
            server side to Google Analytics so I can spot outages. No cookies or
            browser storage are used. What is recorded: which server and service
            sent you there, the page address, your browser&apos;s user-agent and
            country, and a pseudonymous ID made by hashing your IP address and
            browser with a key that changes every day (the IP itself is never
            sent or stored). Lawful basis: legitimate interests in keeping my
            services running.
          </p>
        </div>

        <div className="legal-section">
          <h2>Your Rights</h2>
          <p>
            Under UK and EU data protection law you can ask to access, correct or
            delete personal data about you, object to processing, or withdraw
            consent at any time. You can also complain to the{" "}
            <a href="https://ico.org.uk/make-a-complaint/" rel="noopener noreferrer" target="_blank">
              Information Commissioner&apos;s Office
            </a>{" "}
            or your local data protection authority.
          </p>
        </div>

        <div className="legal-section">
          <h2>Contact</h2>
          <p>
            Questions about privacy? Email{" "}
            <a href="mailto:contact@asamasterson.com">contact@asamasterson.com</a>.
          </p>
        </div>
      </div>
    </DefaultLayout>
  );
}
