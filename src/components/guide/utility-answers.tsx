import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  CLAY,
  CLAY_OFFICE_URL,
  FPL,
  FPL_CONTACT_URL,
  UTILITIES_CHECKED,
  UTILITY_FAQS,
  UTILITY_SOURCES,
} from "@/lib/data/utility-contacts";

const LINK = "font-medium text-primary underline-offset-4 hover:underline";

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className={LINK} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Phone({ number }: { number: string }) {
  const digits = number.replace(/\D/g, "").replace(/^1/, "");
  return (
    <a href={`tel:+1${digits}`} className={`${LINK} whitespace-nowrap tabular-nums`}>
      {number}
    </a>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-base text-fg">{children}</dd>
    </div>
  );
}

export function UtilityContacts() {
  return (
    <section className="mt-8" aria-labelledby="utility-contacts">
      <h2 id="utility-contacts" className="font-display text-2xl font-semibold md:text-3xl">
        Phone numbers and office hours
      </h2>
      <div className="mt-4 grid max-w-3xl gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="font-display text-xl font-semibold">Clay Electric, Palatka office</h3>
          <dl className="mt-3 space-y-3">
            <Row label="Power outage, 24 hours">
              <Phone number={CLAY.outage} />
            </Row>
            <Row label="Palatka office">
              <Phone number={CLAY.phone} />
            </Row>
            <Row label="Address">{CLAY.office}</Row>
            <Row label="Hours">{CLAY.hours}</Row>
          </dl>
          <p className="mt-4 text-base">
            <External href={CLAY_OFFICE_URL}>Directions on Clay Electric’s site</External>
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="font-display text-xl font-semibold">Florida Power &amp; Light (FPL)</h3>
          <dl className="mt-3 space-y-3">
            <Row label="Power outage, 24 hours">
              <Phone number={FPL.outage} />
            </Row>
            <Row label="Customer service">
              <Phone number={FPL.phone} />
            </Row>
            <Row label="Office">No Palatka walk-in office on FPL’s contact page</Row>
            <Row label="Phone hours">{FPL.hours}</Row>
          </dl>
          <p className="mt-4 text-base">
            <External href={FPL_CONTACT_URL}>FPL’s contact page</External>
          </p>
        </div>
      </div>
      <p className="mt-4 max-w-prose text-base text-muted">
        Checked {UTILITIES_CHECKED} on each company’s website. This site is independent and is not
        Clay Electric or FPL, so call them about bills, outages and new service.
      </p>
    </section>
  );
}

export function UtilityFaq() {
  return (
    <>
      <section className="mt-12 border-t border-border pt-8" aria-labelledby="utility-faq">
        <h2 id="utility-faq" className="font-display text-2xl font-semibold md:text-3xl">
          Common questions
        </h2>
        <dl className="mt-4 max-w-prose space-y-6">
          {UTILITY_FAQS.map((f) => (
            <div key={f.question}>
              <dt className="text-lg font-medium">{f.question}</dt>
              <dd className="mt-1 text-lg leading-relaxed text-muted">{f.answer}</dd>
            </div>
          ))}
        </dl>
        <h3 className="mt-8 text-base font-medium">Sources</h3>
        <ul className="mt-2 space-y-1 text-base">
          {UTILITY_SOURCES.map((s) => (
            <li key={s.url}>
              <External href={s.url}>{s.label}</External>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-12 border-t border-border pt-8" aria-labelledby="utility-homes">
        <h2 id="utility-homes" className="font-display text-2xl font-semibold md:text-3xl">
          Setting up power for a new home?
        </h2>
        <p className="mt-3 max-w-prose text-lg leading-relaxed text-fg">
          Ask the builder which company serves the lot before you sign. These are the new home pages
          people check next.
        </p>
        <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 text-lg">
          <li>
            <Link to="/palatka-new-construction" className={LINK}>
              New homes for sale in Palatka
            </Link>
            , with prices
          </li>
          <li>
            <Link
              to="/developments/$slug"
              params={{ slug: "collection-at-palatka" }}
              className={LINK}
            >
              The Collection at Palatka
            </Link>
            , a Century Complete community inside the city
          </li>
          <li>
            <Link to="/developments/$slug" params={{ slug: "silver-bay" }} className={LINK}>
              Silver Bay
            </Link>
            , new 55+ homes on rented lots
          </li>
          <li>
            <Link to="/east-palatka-developments" className={LINK}>
              East Palatka developments
            </Link>
            , including Alford Farms, which is not selling yet
          </li>
        </ul>
      </section>
    </>
  );
}
