import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/digest/unsubscribed")({
  validateSearch: (search: Record<string, unknown>) => ({
    ok: search.ok === "1" || search.ok === true,
    error: typeof search.error === "string" ? search.error : "",
  }),
  head: () =>
    seo({
      title: "Unsubscribed",
      description: "You have been unsubscribed from the Palatka Homes Report weekly digest.",
      path: "/digest/unsubscribed",
    }),
  component: DigestUnsubscribedPage,
});

function DigestUnsubscribedPage() {
  const { ok, error } = Route.useSearch();
  return (
    <main className="mx-auto max-w-xl px-4 py-14 md:px-6">
      <Kicker>Weekly digest</Kicker>
      {ok || !error ? (
        <>
          <h1 className="mt-2 font-display text-4xl font-semibold">You’re unsubscribed</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            You will no longer receive the weekly Palatka housing digest.
          </p>
        </>
      ) : (
        <>
          <h1 className="mt-2 font-display text-4xl font-semibold">Could not unsubscribe</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{error}</p>
        </>
      )}
      <p className="mt-8">
        <Link to="/" className="font-medium text-primary underline-offset-4 hover:underline">
          Back to the home page
        </Link>
      </p>
    </main>
  );
}
