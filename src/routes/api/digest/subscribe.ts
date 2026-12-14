import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/digest/subscribe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: Record<string, unknown> = {};
        try {
          body = (await request.json()) as Record<string, unknown>;
        } catch {
          body = {};
        }
        const ip =
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
          request.headers.get("x-real-ip") ||
          null;
        const { subscribeDigest } = await import("@/lib/digest/subscribers.server");
        const result = await subscribeDigest({
          email: body.email,
          source: body.source,
          honeypot: body.website,
          ip,
        });
        return new Response(JSON.stringify(result), {
          status: result.ok ? 200 : 400,
          headers: { "content-type": "application/json" },
        });
      },
    },
  },
});
