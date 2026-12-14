import { createFileRoute, Link } from "@tanstack/react-router";
import { Kicker } from "@/components/brand/kicker";
import { unsubscribeDigestFn } from "@/lib/digest/actions";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/digest/unsubscribe")({
  validateSearch: (search: Record<string, unknown>) => ({
    token: typeof search.token === "string" ? search.token : "",
  }),
  loaderDeps: ({ search }) => ({ token: search.token }),
  loader: ({ deps }) => {
    if (!deps.token) {
      return Promise.resolve({ ok: false as const, error: "Missing unsubscribe token." });
    }
    return unsubscribeDigestFn({ data: deps.token });
  },
  head: () =>
    seo({
      title: "Unsubscribed",
      description: "You have been unsubscribed from the Palatka Homes Report weekly digest.",
      path: "/digest/unsubscribe",
    }),
  component: DigestUnsubscribePage,
});

function DigestUnsubscribePage() {
  const result = Route.useLoaderData();
  return (
    <main className="mx-auto max-w-xl px-4 py-14 md:px-6">
      <Kicker>Weekly digest</Kicker>
      {result.ok ? (
        <>
          <h1 className="mt-2 font-display text-4xl font-semibold">You’re unsubscribed</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            {result.email} will no longer receive the weekly housing digest. File alerts (if any)
            are separate.
          </p>
        </>
      ) : (
        <>
          <h1 className="mt-2 font-display text-4xl font-semibold">Could not unsubscribe</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{result.error}</p>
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
