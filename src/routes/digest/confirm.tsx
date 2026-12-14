import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { confirmDigestFn } from "@/lib/digest/actions";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/digest/confirm")({
  validateSearch: (search: Record<string, unknown>) => ({
    token: typeof search.token === "string" ? search.token : "",
  }),
  loaderDeps: ({ search }) => ({ token: search.token }),
  loader: ({ deps }) => confirmDigestFn({ data: deps.token }),
  head: () =>
    seo({
      title: "Digest confirmation",
      description: "Confirm your weekly Palatka Homes Report housing digest subscription.",
      path: "/digest/confirm",
    }),
  component: DigestConfirmPage,
});

function DigestConfirmPage() {
  const result = Route.useLoaderData();
  return (
    <main className="mx-auto max-w-xl px-4 py-14 md:px-6">
      <Kicker>Weekly digest</Kicker>
      {result.ok ? (
        <>
          <h1 className="mt-2 font-display text-4xl font-semibold">You’re confirmed</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            {result.email} will get the Friday Palatka housing digest when there is something new to
            report.
          </p>
        </>
      ) : (
        <>
          <h1 className="mt-2 font-display text-4xl font-semibold">Could not confirm</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{result.error}</p>
        </>
      )}
      <p className="mt-8">
        <Link to="/whats-new" className="font-medium text-primary underline-offset-4 hover:underline">
          Back to What’s New
        </Link>
      </p>
    </main>
  );
}
