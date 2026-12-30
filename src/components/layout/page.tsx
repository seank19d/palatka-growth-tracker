import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** The band at the top of every inner page. The river is the real St. Johns outline at Palatka. */
export function PageHead({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("page-head", className)}>
      <svg className="page-head-art" viewBox="1000 330 420 330" aria-hidden="true">
        <use href="/maps/locator.svg#water" />
      </svg>
      <div className="wrap page-head-inner">{children}</div>
    </div>
  );
}

export type TocItem = { id: string; label: string };

export function PageBody({
  children,
  toc,
  aside,
  explore = true,
}: {
  children: ReactNode;
  toc?: ReadonlyArray<TocItem>;
  aside?: ReactNode;
  explore?: boolean;
}) {
  return (
    <div className="wrap page-body">
      <div className="page-main">{children}</div>
      <aside className="page-aside">
        <div className="page-aside-inner">
          {toc?.length ? (
            <nav aria-label="On this page" className="toc">
              <p className="aside-title">On this page</p>
              <ul>
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>{t.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
          {aside}
          {explore ? <Explore /> : null}
        </div>
      </aside>
    </div>
  );
}

const EXPLORE = [
  { to: "/developments", label: "Developments" },
  { to: "/palatka-new-construction", label: "New construction" },
  { to: "/address", label: "Check an address" },
  { to: "/decide", label: "Now or wait" },
  { to: "/whats-new", label: "The latest" },
] as const;

function Explore() {
  return (
    <nav aria-label="Keep exploring" className="explore">
      <p className="aside-title">Keep exploring</p>
      <ul>
        {EXPLORE.map((item) => (
          <li key={item.to}>
            <Link to={item.to}>
              {item.label}
              <ArrowRight aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
