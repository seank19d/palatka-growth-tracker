import type { ReactNode } from "react";
import {
  CITY_CONNECTION_FEES,
  CITY_HOUSE_TOTAL,
  CITY_IMPACT_FEES,
  COUNTY_HOUSE_TOTAL,
  COUNTY_IMPACT_FEES,
  COUNTY_MOBILE_TOTAL,
  IMPACT_FEES_CHECKED,
  usd,
} from "@/lib/data/impact-fees";

function FeeTable({
  caption,
  columns,
  rows,
  total,
}: {
  caption: string;
  columns: readonly string[];
  rows: ReadonlyArray<{ label: string; amounts: readonly number[] }>;
  total: readonly number[];
}): ReactNode {
  return (
    <table className="fee-table">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Fee</th>
          {columns.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <th scope="row">{r.label}</th>
            {r.amounts.map((a, i) => (
              <td key={columns[i]}>{usd(a)}</td>
            ))}
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row">Total</th>
          {total.map((a, i) => (
            <td key={columns[i]}>{usd(a)}</td>
          ))}
        </tr>
      </tfoot>
    </table>
  );
}

export function ImpactFeeTables() {
  return (
    <>
      <section aria-labelledby="county-impact-fees">
        <h2 id="county-impact-fees" className="section-title">
          What the county charges
        </h2>
        <p className="mt-3 max-w-prose text-lg leading-relaxed">
          One new home outside city limits owes these fees when the county issues its building
          permit.
        </p>
        <FeeTable
          caption="Putnam County impact fees for one new home"
          columns={["House", "Mobile home"]}
          rows={COUNTY_IMPACT_FEES.map((f) => ({ label: f.label, amounts: [f.house, f.mobile] }))}
          total={[COUNTY_HOUSE_TOTAL, COUNTY_MOBILE_TOTAL]}
        />
      </section>
      <section className="mt-10" aria-labelledby="city-impact-fees">
        <h2 id="city-impact-fees" className="section-title">
          What the City of Palatka charges
        </h2>
        <p className="mt-3 max-w-prose text-lg leading-relaxed">
          The City’s own impact fees for one new detached house inside city limits:
        </p>
        <FeeTable
          caption="City of Palatka impact fees for one new detached house"
          columns={["House"]}
          rows={CITY_IMPACT_FEES.map((f) => ({ label: f.label, amounts: [f.house] }))}
          total={[CITY_HOUSE_TOTAL]}
        />
        <p className="mt-4 max-w-prose text-lg leading-relaxed">
          City water and sewer add {usd(CITY_CONNECTION_FEES.water)} and{" "}
          {usd(CITY_CONNECTION_FEES.sewer)} for a ¾-inch meter. The physical hookup is billed
          separately.
        </p>
        <p className="mt-4 max-w-prose text-base text-muted">
          Checked {IMPACT_FEES_CHECKED} in the county ordinance and the City code. We added up the
          City total. Confirm every fee with the office that issues your permit.
        </p>
      </section>
    </>
  );
}
