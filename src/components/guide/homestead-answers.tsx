import { External, Phone, Row } from "@/components/guide/answers";
import {
  APPRAISER,
  APPRAISER_EXEMPTIONS_URL,
  HOMESTEAD_CHECKED,
  SATELLITE_OFFICES,
} from "@/lib/data/homestead";

export function HomesteadFiling() {
  return (
    <section className="mt-8" aria-labelledby="homestead-filing">
      <h2 id="homestead-filing" className="section-title">
        Where to file
      </h2>
      <div className="mt-4 grid max-w-3xl gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-5 rounded-lg">
          <h3 className="font-display text-xl font-semibold">Putnam County Property Appraiser</h3>
          <dl className="mt-3 space-y-3">
            <Row label="Deadline">March 1</Row>
            <Row label="Main office, open all year">{APPRAISER.office}</Row>
            <Row label="Exemption questions">
              <Phone number={APPRAISER.phone} />
            </Row>
          </dl>
          <p className="mt-4 text-base">
            <External href={APPRAISER_EXEMPTIONS_URL}>File online or see what to bring</External>
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-5 rounded-lg">
          <h3 className="font-display text-xl font-semibold">
            Closer to home, January 1 to March 1
          </h3>
          <dl className="mt-3 space-y-3">
            {SATELLITE_OFFICES.map((o) => (
              <Row key={o.town} label={`${o.town}, ${o.days}, 9 a.m. to 3 p.m.`}>
                {o.address}
                <br />
                <Phone number={o.phone} />
              </Row>
            ))}
          </dl>
        </div>
      </div>
      <p className="mt-4 max-w-prose text-base text-muted">
        Checked {HOMESTEAD_CHECKED} on the Property Appraiser’s website. The Property Appraiser
        decides who qualifies. This site is independent and can’t give tax advice.
      </p>
    </section>
  );
}
