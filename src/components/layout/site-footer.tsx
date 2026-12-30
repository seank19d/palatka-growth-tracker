import { Link } from "@tanstack/react-router";
import { BrandMark } from "@/components/brand/mark";
import { DigestSignupForm } from "@/components/leads/digest-signup-form";
import { FOOTER_DISCLOSURE } from "@/lib/constants";
import { formatDateShort } from "@/lib/format";
const COLUMNS = [
  {
    title: "Homes and plans",
    links: [
      { to: "/developments", label: "Developments" },
      { to: "/palatka-new-construction", label: "New construction" },
      { to: "/east-palatka-developments", label: "East Palatka" },
      { to: "/putnam-county-development-tracker", label: "Putnam FL tracker" },
    ],
  },
  {
    title: "Plan your move",
    links: [
      { to: "/decide", label: "Now or wait" },
      { to: "/address", label: "Check an address" },
      { to: "/guide", label: "Living here" },
      { to: "/house", label: "Shop essentials" },
    ],
  },
  {
    title: "The report",
    links: [
      { to: "/whats-new", label: "The latest" },
      { to: "/faq", label: "Common questions" },
      { to: "/about", label: "Sources & approach" },
    ],
  },
] as const;

export function SiteFooter({ lastUpdated }: { lastUpdated?: string | null }) {
  return (
    <footer className="site-footer">
      <svg className="site-footer-art" viewBox="930 300 520 420" aria-hidden="true">
        <use href="/maps/locator.svg#water" />
      </svg>
      <div className="wrap">
        <div className="site-footer-top">
          <div className="site-footer-lead">
            <Link className="brand" to="/" aria-label="Palatka Homes Report home">
              <BrandMark className="brand-mark" />
              <span className="brand-name">
                Palatka <span>Homes Report</span>
              </span>
            </Link>
            <p>An independent look at homes, growth, and life on both sides of the river.</p>
          </div>
          <DigestSignupForm source="footer" compact />
        </div>
        <nav className="site-footer-links" aria-label="Footer navigation">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p>{col.title}</p>
              <ul>
                {col.links.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <p className="site-footer-disclosure">{FOOTER_DISCLOSURE}</p>
        <div className="site-footer-bottom">
          <span>
            Report refreshed: {formatDateShort(lastUpdated)}
            <span className="site-footer-sub">Project source dates are on each file</span>
          </span>
          <details className="credits">
            <summary>Photo and map credits</summary>
            <div>
              <p>
                Memorial Bridge / St. Johns River: Ebyabe,{" "}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Palatka_old_memorial_bridge02.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Wikimedia Commons
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                ,{" "}
                <a
                  href="https://creativecommons.org/licenses/by-sa/3.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CC BY-SA 3.0
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                .
              </p>
              <p>
                Ravine Gardens: Usflibstudent21,{" "}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Ravine_Gardens,_Palatka,_Florida.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Wikimedia Commons
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                ,{" "}
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CC BY-SA 4.0
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                .
              </p>
              <p>
                Photos are resized and displayed with responsive crops and overlays. Adapted image
                assets retain their respective licenses.
              </p>
              <p>
                River, lake and road outlines on this site are drawn from U.S. Census Bureau
                TIGER/Line data, which is in the public domain. They are simplified and are not for
                navigation or surveying.
              </p>
            </div>
          </details>
        </div>
      </div>
    </footer>
  );
}
