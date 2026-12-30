import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { SiteLocator } from "@/components/maps/site-locator";
import { formatDateShort, isoDay, shortCardBlurb } from "@/lib/format";
import type { Project } from "@/lib/types";
import { ConfidenceBadge, StatusBadge } from "./status-badge";

/** One row in a "details and sources" list. */
export function ProjectRecord({
  project: p,
  meta,
  blurbLength,
  dateLabel,
  showSource = false,
}: {
  project: Project;
  meta?: ReactNode;
  blurbLength: number;
  dateLabel?: string;
  showSource?: boolean;
}) {
  const source = showSource ? p.officialLinks?.[0] : undefined;
  return (
    <li className="record">
      <div className="record-map">
        <SiteLocator project={p} span={300} />
      </div>
      <div className="record-body">
        <div className="record-badges">
          <StatusBadge status={p.status} />
          <ConfidenceBadge confidence={p.confidence} />
        </div>
        <h3>
          <Link to="/developments/$slug" params={{ slug: p.slug }}>
            {p.name}
          </Link>
        </h3>
        {meta ? <p className="text-sm text-muted">{meta}</p> : null}
        <p className="mt-2 text-muted">{shortCardBlurb(p.latestSummary, blurbLength)}</p>
        <p className="record-foot">
          {dateLabel && p.latestSummaryAt ? (
            <span>
              {dateLabel}{" "}
              <time dateTime={isoDay(p.latestSummaryAt)}>{formatDateShort(p.latestSummaryAt)}</time>
            </span>
          ) : null}
          {source?.url ? (
            <a
              href={source.url}
              className="font-medium text-primary underline-offset-4 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {source.label || "Primary source"}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </p>
      </div>
    </li>
  );
}
