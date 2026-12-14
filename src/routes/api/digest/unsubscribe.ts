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
        token = body.token ?? token;
      } else {
        const form = await request.formData();
        token = String(form.get("token") ?? form.get("List-Unsubscribe") ?? token ?? "");
        // Some MUAs POST List-Unsubscribe=One-Click with token only in URL.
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
