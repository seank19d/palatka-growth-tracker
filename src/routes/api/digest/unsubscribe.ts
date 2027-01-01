import { createFileRoute } from "@tanstack/react-router";

/** RFC 8058 one-click unsubscribe (List-Unsubscribe-Post). Also accepts GET token. */
async function handle(request: Request) {
  const url = new URL(request.url);
  let token = url.searchParams.get("token");
  if (request.method === "POST") {
    try {
      const ct = request.headers.get("content-type") || "";
      if (ct.includes("application/json")) {
        const body = (await request.json()) as { token?: string };
        token = token || body.token || null;
      } else {
        const form = await request.formData();
        // One-click clients post "List-Unsubscribe=One-Click"; the token is only in the URL.
        const field = form.get("token");
        token = token || (typeof field === "string" ? field : null);
      }
    } catch {
      /* URL token still used */
    }
  }
  const { unsubscribeDigest } = await import("@/lib/digest/subscribers.server");
  const result = await unsubscribeDigest(token);
  if (request.headers.get("accept")?.includes("text/html")) {
    const dest = result.ok
      ? "/digest/unsubscribed?ok=1"
      : `/digest/unsubscribed?error=${encodeURIComponent(result.error)}`;
    return Response.redirect(new URL(dest, url.origin), 303);
  }
  return new Response(JSON.stringify(result), {
    status: result.ok ? 200 : 400,
    headers: { "content-type": "application/json" },
  });
}

export const Route = createFileRoute("/api/digest/unsubscribe")({
  server: {
    handlers: {
      GET: ({ request }) => handle(request),
      POST: ({ request }) => handle(request),
    },
  },
});
