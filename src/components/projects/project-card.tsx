import { Link } from "@tanstack/react-router";
import { SiteLocator } from "@/components/maps/site-locator";
import { EXISTING_MARKET_SLUGS, STATUS_META } from "@/lib/constants";
import { formatDateShort, formatNumber, shortCardBlurb, isoDay } from "@/lib/format";
import { useProjectFocus } from "@/lib/project-focus";
import type { Project } from "@/lib/types";
import { StageTrack } from "./stage-track";
import { ConfidenceBadge, StatusBadge } from "./status-badge";

export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  /** Adds a "Project brief" button that opens the summary without leaving the page. */
  onOpen?: (project: Project, trigger: HTMLButtonElement) => void;
}) {
  const focus = useProjectFocus();
  const lots = project.lotsCurrent;
  return (
    <article
      className="project-card"
      data-active={focus?.slug === project.slug || undefined}
      onMouseEnter={() => focus?.setSlug(project.slug)}
      onMouseLeave={() => focus?.setSlug(null)}
      onFocus={() => focus?.setSlug(project.slug)}
      onBlur={() => focus?.setSlug(null)}
    >
      <div className="project-card-map">
        <SiteLocator project={project} />
        <StatusBadge status={project.status} />
      </div>
      <div className="project-card-body">
        <p className="project-card-area">{project.countyCase ?? project.area}</p>
        <h3>
          <Link to="/developments/$slug" params={{ slug: project.slug }}>
            {project.name}
          </Link>
        </h3>
        <p className="project-card-place">{project.locationLabel}</p>
        <StageTrack status={project.status} showName={false} />
        <p className="project-card-blurb">
          {shortCardBlurb(project.latestSummary, 200) || STATUS_META[project.status].hint}
        </p>
        {lots != null || project.acres != null ? (
          <dl className="project-card-facts">
            {lots != null ? (
              <div>
                <dt>Lots</dt>
                <dd>{formatNumber(lots)}</dd>
              </div>
            ) : null}
            {project.acres != null ? (
              <div>
                <dt>Acres</dt>
                <dd>{formatNumber(project.acres)}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}
        <div className="project-card-foot">
          <ConfidenceBadge confidence={project.confidence} />
          {project.latestSummaryAt ? (
            <span>
              Source check{" "}
              <time dateTime={isoDay(project.latestSummaryAt)}>
                {formatDateShort(project.latestSummaryAt)}
              </time>
            </span>
          ) : null}
        </div>
        {onOpen ? (
          <div className="project-card-actions">
            <Link to="/developments/$slug" params={{ slug: project.slug }}>
              {EXISTING_MARKET_SLUGS.has(project.slug) ? "Open area file" : "Open project file"}
              <span className="sr-only">: {project.name}</span>
            </Link>
            <button
              type="button"
              onClick={(e) => onOpen(project, e.currentTarget)}
              aria-label={`Project brief: ${project.name}`}
            >
              Project brief
            </button>
          </div>
        ) : null}
      </div>
    </article>
  );
}
