import { Link } from "@tanstack/react-router";
import { External, GuideAnswers, LINK, Phone, Row } from "@/components/guide/answers";
import {
  CLAY,
  CLAY_OFFICE_URL,
  FPL,
  FPL_CONTACT_URL,
  UTILITIES_CHECKED,
  UTILITY_FAQS,
  UTILITY_SOURCES,
} from "@/lib/data/utility-contacts";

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
      <GuideAnswers id="utility-faq" faqs={UTILITY_FAQS} sources={UTILITY_SOURCES} />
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
