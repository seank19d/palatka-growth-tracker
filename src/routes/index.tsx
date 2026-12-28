import { createFileRoute } from "@tanstack/react-router";
import { JsonLd } from "@/components/json-ld";
import { EditorialHome } from "@/components/home/editorial-home";
import { fetchHome } from "@/lib/data/api";
import { PAGE_SEO } from "@/lib/data/page-seo";
import { faqJsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  loader: () => fetchHome(),
  head: () =>
    seo({ ...PAGE_SEO.home, path: "/" }),
  component: Home,
});

function Home() {
  const data = Route.useLoaderData();
  return (
    <>
      {data.faqs.length ? <JsonLd data={faqJsonLd(data.faqs)} /> : null}
      <EditorialHome data={data} />
    </>
  );
}
