import { Fragment, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import * as Tabs from "@radix-ui/react-tabs";
import { ArrowRight, Check, House, MapPinned, Search, Sun, Trees, Truck } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { HeroMap } from "@/components/maps/hero-map";
import { MapLegend } from "@/components/maps/map-legend";
import { SiteLocator } from "@/components/maps/site-locator";
import { CountyMap } from "@/components/projects/county-map";
import { ProjectCard } from "@/components/projects/project-card";
import { StageChart } from "@/components/projects/stage-chart";
import { StageTrack } from "@/components/projects/stage-track";
import { StatusBadge } from "@/components/projects/status-badge";
import { ProjectFocusProvider } from "@/lib/project-focus";
import { ProductBlock } from "@/components/guide/product-block";
import { DigestSignupForm } from "@/components/leads/digest-signup-form";
import { EXISTING_MARKET_SLUGS, isPipelineProject, STATUS_META } from "@/lib/constants";
import { MARKET_SOURCES } from "@/lib/data/local-services";
import { formatDateShort, formatMoney, formatNumber, isoDay } from "@/lib/format";
import { hearingId } from "@/lib/hearings";
import type { fetchHome } from "@/lib/data/api";
import type { Project, ProjectUpdate } from "@/lib/types";

type HomeData = Awaited<ReturnType<typeof fetchHome>>;
type Filter = "all" | "selling" | "pipeline" | "context";
const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All projects" },
  { key: "selling", label: "Selling now" },
  { key: "pipeline", label: "In the pipeline" },
  { key: "context", label: "Existing areas" },
];
function matchesFilter(p: Project, filter: Filter) {
  if (filter === "selling") return p.status === "selling" && !EXISTING_MARKET_SLUGS.has(p.slug);
  if (filter === "pipeline") return isPipelineProject(p);
  if (filter === "context")
    return !isPipelineProject(p) && (EXISTING_MARKET_SLUGS.has(p.slug) || p.status === "built_out");
  return true;
}
function confidenceLabel(project: Project) {
  return project.confidence === "confirmed"
    ? "Public record"
    : project.confidence === "watch"
      ? "Watch list"
      : "Reported";
}
const EVERYDAY = [
  {
    to: "/address",
    icon: MapPinned,
    title: "Start with the address",
    note: "Flood maps, utilities & school boundaries",
  },
  {
    to: "/move",
    icon: Truck,
    title: "Make your move smoother",
    note: "A practical moving & closing checklist",
  },
  {
    to: "/house",
    icon: Sun,
    title: "Settle into your Florida home",
    note: "Humidity, storms & the first few weeks",
  },
  {
    to: "/guide/$slug",
    icon: Trees,
    title: "Find your kind of weekend",
    note: "The river, the gardens & downtown",
  },
] as const;
/** A fixed presentation order; project facts remain server supplied. */
const PRIORITY = ["alford-farms", "collection-at-palatka", "nobles-crossing"];
const TIMELINES = [
  {
    key: "now",
    title: "I need a home soon",
    subtitle: "Focus on what’s available.",
    label: "Available homes",
    heading: "Start with the homes listed as selling.",
    body: "Check the exact home, completion date, and current price with the builder. An advertised community and a move-in-ready home can mean different timelines.",
    points: ["Confirm live inventory", "Ask for a completion date", "Check the specific address"],
    action: "Explore selling communities",
    filter: "selling" as Filter,
  },
  {
    key: "later",
    title: "I’m planning ahead",
    subtitle: "Understand the pipeline.",
    label: "The pipeline",
    heading: "Watch the milestones that matter.",
    body: "Follow project files through permitting, recorded plats, and a sales opening. Keep your moving plans flexible until the builder can confirm your home and timeline.",
    points: ["Follow public records", "Check the latest milestone", "Keep your timing flexible"],
    action: "Explore pipeline projects",
    filter: "pipeline" as Filter,
  },
  {
    key: "local",
    title: "I’m getting to know the area",
    subtitle: "Look beyond the listing.",
    label: "The local details",
    heading: "Get to know the address, too.",
    body: "Look at the details that shape everyday life: water and sewer, school assignment, flood information, and the commute you would actually make.",
    points: ["Understand utilities", "Check school boundaries", "Try your commute"],
    action: "Open the address field guide",
    filter: null,
  },
];

export function EditorialHome({ data }: { data: HomeData }) {
  const { projects, featured, stats, faqs, updates, market, products, lastUpdated, hearings } =
    data;
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedUpdate, setSelectedUpdate] = useState<ProjectUpdate | null>(null);
  const [timeline, setTimeline] = useState("now");
  const dialogTrigger = useRef<HTMLButtonElement | null>(null);
  const explorer = useRef<HTMLElement | null>(null);
  const ordered = useMemo(
    () =>
      [...projects].sort((a, b) => {
        const aRank = PRIORITY.indexOf(a.slug),
          bRank = PRIORITY.indexOf(b.slug);
        return (aRank < 0 ? 99 : aRank) - (bRank < 0 ? 99 : bRank);
      }),
    [projects],
  );
  const matching = ordered.filter(
    (p) =>
      matchesFilter(p, filter) &&
      `${p.name} ${p.area} ${p.locationLabel} ${p.builder ?? ""}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const featuredView = filter === "all" && !query.trim() && !expanded;
  const visible = featuredView ? matching.slice(0, 3) : matching;
  const focusProject = projects.find((p) => p.slug === "alford-farms") ?? featured;
  function jumpToFilter(next: Filter) {
    setFilter(next);
    setQuery("");
    setExpanded(true);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    explorer.current?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
  }
  function openProject(project: Project, trigger: HTMLButtonElement) {
    dialogTrigger.current = trigger;
    setSelectedProject(project);
  }
  function restoreDialogFocus(event: Event) {
    event.preventDefault();
    dialogTrigger.current?.focus();
  }

  return (
    <main className="home">
      <section className="hero" aria-labelledby="hero-title">
        <HeroMap projects={projects} />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <h1 id="hero-title">
              A clearer view of <em>what’s next.</em>
            </h1>
            <p className="hero-lede">
              Palatka &amp; East Palatka housing development tracker — what’s selling, what’s still
              a county file, and what’s only a watch lead.
            </p>
            <div className="hero-actions">
              <Button type="button" onClick={() => jumpToFilter("selling")}>
                What’s selling
              </Button>
              <Button type="button" variant="outline" onClick={() => jumpToFilter("pipeline")}>
                What’s planned
              </Button>
            </div>
            <p className="hero-trust">
              Independent reporting. A local perspective.
              {lastUpdated ? (
                <>
                  <br />
                  Report refreshed{" "}
                  <time dateTime={isoDay(lastUpdated)}>{formatDateShort(lastUpdated)}</time>
                </>
              ) : null}
            </p>
          </div>
          <MapLegend className="hero-legend" />
        </div>
      </section>

      <section className="wrap standing" aria-labelledby="standing-title">
        <div className="standing-copy">
          <h2 id="standing-title">A community in motion.</h2>
          <p>
            <strong>{stats.projectCount}</strong> project files to explore,{" "}
            <strong>{stats.pipelineCount}</strong> of them pipeline projects (not auto-watch). Each
            block is one file, placed at the stage it has reached.
          </p>
        </div>
        <StageChart projects={projects} />
      </section>

      <section className="section latest" id="latest" aria-labelledby="latest-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="latest-title">The stories behind the changing landscape.</h2>
            <Link className="more-link" to="/whats-new">
              Open the complete update log
              <ArrowRight aria-hidden />
            </Link>
          </div>
          <div className="latest-grid">
            {updates.slice(0, 3).map((update) => (
              <article className="story" key={update.id}>
                <p className="story-meta">
                  <time dateTime={isoDay(update.createdAt)}>
                    {formatDateShort(update.createdAt)}
                  </time>
                  <span>{update.projectName ?? "Local update"}</span>
                </p>
                <h3>
                  <button
                    type="button"
                    onClick={(e) => {
                      dialogTrigger.current = e.currentTarget;
                      setSelectedUpdate(update);
                    }}
                  >
                    {update.title}
                  </button>
                </h3>
                <p className="story-body">{update.body}</p>
              </article>
            ))}
            {!updates.length && (
              <p className="note">
                No dated updates are available yet. Explore the project files for the current
                report.
              </p>
            )}
          </div>
          {!!hearings.length && (
            <div className="home-hearings">
              <div className="home-hearings-head">
                <h3>Hearings coming up</h3>
                <Link className="more-link" to="/putnam-county-development-tracker">
                  See the full hearing calendar
                  <ArrowRight aria-hidden />
                </Link>
              </div>
              <ul>
                {hearings.map((h) => (
                  <li key={hearingId(h)}>
                    <time dateTime={h.date}>{formatDateShort(h.date)}</time>
                    <Link to="/putnam-county-development-tracker" hash={hearingId(h)}>
                      {h.title}
                    </Link>
                    <p>{h.when}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <ProjectFocusProvider>
        <section
          className="section projects"
          id="developments"
          ref={explorer}
          aria-labelledby="projects-title"
        >
          <div className="wrap">
            <div className="section-head">
              <h2 id="projects-title">What’s happening around here.</h2>
              <p>
                Short status cards with source-check dates. Open each project file for the full
                timeline and primary links.
              </p>
            </div>
            <div className="toolbar">
              <div className="chips" role="group" aria-label="Filter project files">
                {FILTERS.map((item) => (
                  <button
                    type="button"
                    key={item.key}
                    className="chip"
                    aria-pressed={filter === item.key}
                    onClick={() => {
                      setFilter(item.key);
                      setExpanded(true);
                    }}
                  >
                    {item.label}
                    <span>{projects.filter((p) => matchesFilter(p, item.key)).length}</span>
                  </button>
                ))}
              </div>
              <label className="search-box">
                <Search aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search a project or place"
                  aria-label="Search a project or place"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
            </div>
            <div className="card-grid">
              {visible.map((p) => (
                <ProjectCard key={p.slug} project={p} onOpen={openProject} />
              ))}
              {!visible.length && (
                <div className="empty">
                  <h3>No matching project files.</h3>
                  <p>Try a place name, or clear the filters to see every file.</p>
                  <Button
                    type="button"
                    onClick={() => {
                      setFilter("all");
                      setQuery("");
                      setExpanded(true);
                    }}
                  >
                    Clear filters
                  </Button>
                </div>
              )}
            </div>
            <div className="projects-more">
              <p role="status">
                {featuredView
                  ? `Showing ${visible.length} of ${matching.length} project files`
                  : `${matching.length} project ${matching.length === 1 ? "file" : "files"} found`}
              </p>
              <div>
                {filter === "all" && !query.trim() && matching.length > 3 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setExpanded((v) => !v);
                      if (expanded) explorer.current?.scrollIntoView();
                    }}
                  >
                    {expanded
                      ? "Show featured projects"
                      : `Show all ${projects.length} project files`}
                  </Button>
                )}
                <Button
                  type="button"
                  variant="outline"
                  aria-expanded={showMap}
                  aria-controls="homepage-project-map"
                  onClick={() => setShowMap((v) => !v)}
                >
                  {showMap ? "Hide the area map" : "See projects on the map"}
                </Button>
              </div>
            </div>
            <div id="homepage-project-map" hidden={!showMap}>
              {showMap && <CountyMap projects={projects} />}
            </div>
            <div className="projects-foot">
              <p className="note">
                Public-record milestones, reported availability, and watch-list entries are labeled
                separately. Existing-area files provide context; they are not all new subdivisions.
              </p>
              <ul>
                <li>
                  <Link to="/developments">Open the complete development directory</Link>
                </li>
                <li>
                  <Link to="/palatka-new-construction">Palatka new construction</Link>
                </li>
                <li>
                  <Link to="/east-palatka-developments">East Palatka developments</Link>
                </li>
                <li>
                  <Link to="/putnam-county-development-tracker">Putnam FL case tracker</Link>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </ProjectFocusProvider>

      {focusProject && (
        <section className="spotlight" aria-labelledby="spotlight-title">
          <div className="wrap spotlight-grid">
            <div>
              <h2 id="spotlight-title">Big plans. The details matter.</h2>
              <p>
                Follow {focusProject.name} through the public file. Check the latest recorded step
                before making it part of your moving plans.
              </p>
              <Button
                type="button"
                variant="deep"
                onClick={(e) => openProject(focusProject, e.currentTarget)}
              >
                Get the {focusProject.name} brief
              </Button>
            </div>
            <div className="spotlight-file">
              <SiteLocator project={focusProject} span={300} />
              <div className="spotlight-file-body">
                <div className="spotlight-file-head">
                  <div>
                    <h3>{focusProject.name}</h3>
                    <p>
                      {focusProject.locationLabel} · {focusProject.area}
                    </p>
                  </div>
                  <StatusBadge status={focusProject.status} />
                </div>
                <dl className="spotlight-numbers">
                  <div>
                    <dd>{formatNumber(focusProject.lotsCurrent)}</dd>
                    <dt>Lots in the reported layout</dt>
                  </div>
                  <div>
                    <dd>{formatNumber(focusProject.acres)}</dd>
                    <dt>Approximate acres</dt>
                  </div>
                </dl>
                <StageTrack status={focusProject.status} />
                <p>{STATUS_META[focusProject.status].hint}</p>
                <p className="note">
                  {confidenceLabel(focusProject)} · Source summary{" "}
                  {formatDateShort(focusProject.latestSummaryAt)}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="wrap digest-band" aria-label="Weekly digest signup">
        <DigestSignupForm source="home" className="border-transparent bg-accent p-6 md:p-10" />
      </section>

      <section className="section your-move" id="your-move" aria-labelledby="move-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="move-title">Different timelines. Better starting points.</h2>
            <p>
              Start with what matters to you. Find the details that help you take the next step.
            </p>
          </div>
          <Tabs.Root
            value={timeline}
            onValueChange={setTimeline}
            orientation="vertical"
            className="move-tabs"
          >
            <Tabs.List aria-label="Choose your moving timeline">
              {TIMELINES.map((item) => (
                <Tabs.Trigger key={item.key} value={item.key}>
                  <strong>{item.title}</strong>
                  <span>{item.subtitle}</span>
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            {TIMELINES.map((item) => (
              <Tabs.Content key={item.key} value={item.key} className="move-panel">
                <p className="kicker">{item.label}</p>
                <h3>{item.heading}</h3>
                <p>{item.body}</p>
                <ul>
                  {item.points.map((p) => (
                    <li key={p}>
                      <Check aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                {item.filter ? (
                  <Button type="button" onClick={() => jumpToFilter(item.filter!)}>
                    {item.action}
                  </Button>
                ) : (
                  <Button asChild>
                    <Link to="/address">{item.action}</Link>
                  </Button>
                )}
              </Tabs.Content>
            ))}
          </Tabs.Root>
        </div>
      </section>

      {market && (
        <section className="section market" aria-labelledby="market-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="market-title">Put the numbers in perspective.</h2>
              <Link to="/guide/$slug" params={{ slug: "cost-of-living" }} className="more-link">
                Explore the cost-of-living guide
                <ArrowRight aria-hidden />
              </Link>
            </div>
            <dl className="market-figures">
              <div>
                <dt>Median sale price, Putnam County</dt>
                <dd>
                  {formatMoney(market.medianSaleLow)}–{formatMoney(market.medianSaleHigh)}
                </dd>
              </div>
              <div>
                <dt>Median days on market</dt>
                <dd>{formatNumber(market.daysOnMarket)}</dd>
                {market.daysOnMarket ? (
                  <dd className="day-ticks" aria-hidden="true">
                    {Array.from({ length: Math.min(market.daysOnMarket, 180) }, (_, i) => (
                      <span key={i} />
                    ))}
                  </dd>
                ) : null}
              </div>
            </dl>
            <p className="market-note">{market.medianNote}</p>
            <p className="note">
              Housing snapshot, {formatDateShort(market.capturedOn)}. {market.sourceNote} Sources:{" "}
              {MARKET_SOURCES.map((s, i) => (
                <Fragment key={s.url}>
                  {i > 0 && "; "}
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </Fragment>
              ))}
              .
            </p>
          </div>
        </section>
      )}

      <section className="living" id="living" aria-labelledby="living-title">
        <figure className="living-river">
          <img
            src="/images/editorial/river.webp"
            srcSet="/images/editorial/river-800.webp 800w, /images/editorial/river.webp 1400w"
            sizes="100vw"
            alt="Memorial Bridge crossing the St. Johns River at Palatka, Florida"
            width={1400}
            height={1050}
            loading="lazy"
          />
          <div className="wrap">
            <p>Room for your next chapter.</p>
            <figcaption>St. Johns River · Palatka, Florida</figcaption>
          </div>
        </figure>
        <div className="wrap living-grid">
          <div>
            <h2 id="living-title">Get to know your everyday.</h2>
            <p className="living-lede">
              A home is also your commute, your weekend, and the details that make an address work.
            </p>
            <ul className="living-links">
              {EVERYDAY.map(({ to, icon: Icon, title, note }) => (
                <li key={to}>
                  <Link to={to} params={{ slug: "outdoors" }}>
                    <Icon aria-hidden />
                    <span>
                      <strong>{title}</strong>
                      <span>{note}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/guide" className="more-link">
              Explore every local guide
              <ArrowRight aria-hidden />
            </Link>
          </div>
          <figure className="living-gardens">
            <img
              src="/images/editorial/gardens.webp"
              srcSet="/images/editorial/gardens-560.webp 560w, /images/editorial/gardens.webp 900w"
              sizes="(min-width: 900px) 34rem, 100vw"
              width={900}
              height={900}
              alt="Stone steps and ferns at Ravine Gardens State Park in Palatka"
              loading="lazy"
            />
            <figcaption>
              <strong>There’s life beyond the front door.</strong>
              <span>Ravine Gardens · Palatka, Florida</span>
            </figcaption>
          </figure>
        </div>
        <div className="wrap">
          <Link to="/address" className="address-callout">
            <House aria-hidden />
            <span>
              <strong>One area. Very different addresses.</strong>
              <span>
                City services, a private well, school zones. The small details can change the big
                decision.
              </span>
            </span>
            <span className="more-link">
              Open the guide
              <ArrowRight aria-hidden />
            </span>
          </Link>
        </div>
      </section>

      {!!products.length && (
        <section className="section day-one" aria-labelledby="day-one-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">Closing or moving soon?</p>
                <h2 id="day-one-title">A few things for day one.</h2>
              </div>
              <Link to="/house" className="more-link">
                Shop all home essentials
                <ArrowRight aria-hidden />
              </Link>
            </div>
            <ProductBlock products={products} heading="Start with these essentials" grid />
          </div>
        </section>
      )}

      {!!faqs.length && (
        <section className="section home-faq" aria-labelledby="home-faq-title">
          <div className="wrap home-faq-grid">
            <div>
              <h2 id="home-faq-title">Let’s clear things up.</h2>
              <Link to="/faq" className="more-link">
                Read all common questions
                <ArrowRight aria-hidden />
              </Link>
            </div>
            <Accordion type="single" collapsible>
              {faqs.map((faq) => (
                <AccordionItem value={String(faq.id)} key={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      <section className="closing">
        <div className="wrap">
          <h2>Get the lay of the land.</h2>
          <Button asChild>
            <a href="#developments">Find your next starting point</a>
          </Button>
        </div>
      </section>

      <Dialog
        open={!!selectedProject}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent
          className="brief"
          aria-describedby="project-brief-description"
          onCloseAutoFocus={restoreDialogFocus}
        >
          {selectedProject && (
            <>
              <StatusBadge status={selectedProject.status} />
              <DialogTitle>{selectedProject.name}</DialogTitle>
              <p className="brief-place">
                {selectedProject.locationLabel} · {selectedProject.area}
              </p>
              <p id="project-brief-description" className="brief-summary">
                {selectedProject.latestSummary || STATUS_META[selectedProject.status].hint}
              </p>
              <dl className="brief-facts">
                <div>
                  <dt>Builder / agent</dt>
                  <dd>{selectedProject.builder || "Not confirmed"}</dd>
                </div>
                <div>
                  <dt>Lots in reported layout</dt>
                  <dd>{formatNumber(selectedProject.lotsCurrent)}</dd>
                </div>
                <div>
                  <dt>Evidence</dt>
                  <dd>{confidenceLabel(selectedProject)}</dd>
                </div>
                <div>
                  <dt>Source summary</dt>
                  <dd>{formatDateShort(selectedProject.latestSummaryAt)}</dd>
                </div>
              </dl>
              <StageTrack status={selectedProject.status} />
              <p className="brief-hint">
                {EXISTING_MARKET_SLUGS.has(selectedProject.slug)
                  ? "This file provides existing-area context. Review the specific property and current public records."
                  : STATUS_META[selectedProject.status].hint}
              </p>
              <Button asChild>
                <Link
                  to="/developments/$slug"
                  params={{ slug: selectedProject.slug }}
                  onClick={() => setSelectedProject(null)}
                >
                  Open the full project file
                </Link>
              </Button>
              <p className="note">
                County and agency records take priority. Verify availability, dates, and terms with
                the builder or seller.
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
      <Dialog
        open={!!selectedUpdate}
        onOpenChange={(open) => {
          if (!open) setSelectedUpdate(null);
        }}
      >
        <DialogContent
          className="brief"
          aria-describedby="update-brief-description"
          onCloseAutoFocus={restoreDialogFocus}
        >
          {selectedUpdate && (
            <>
              <p className="kicker">{formatDateShort(selectedUpdate.createdAt)}</p>
              <DialogTitle>{selectedUpdate.title}</DialogTitle>
              <p id="update-brief-description" className="brief-summary">
                {selectedUpdate.body}
              </p>
              <p className="note">Source: {selectedUpdate.sourceLabel || "Palatka Homes Report"}</p>
              <Button asChild>
                {selectedUpdate.projectSlug ? (
                  <Link
                    to="/developments/$slug"
                    params={{ slug: selectedUpdate.projectSlug }}
                    onClick={() => setSelectedUpdate(null)}
                  >
                    Open the project file
                  </Link>
                ) : (
                  <Link to="/whats-new" onClick={() => setSelectedUpdate(null)}>
                    Read the update log
                  </Link>
                )}
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
