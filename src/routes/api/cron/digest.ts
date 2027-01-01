import { createFileRoute } from "@tanstack/react-router";
import { isCronAuthorized } from "@/lib/automation/http-fetch.mjs";

async function handle(request: Request) {
  if (!isCronAuthorized(request)) {
    return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), {
      status: 401,
      headers: { "content-type": "application/json" },
    });
  }
  const { sendWeeklyDigest } = await import("@/lib/digest/send.server");
  const result = await sendWeeklyDigest();
  console.info("[digest] weekly result", JSON.stringify(result));
  return new Response(JSON.stringify(result), {
    status: result.ok ? 200 : 500,
    headers: { "content-type": "application/json" },
  });
}

export const Route = createFileRoute("/api/cron/digest")({
  server: {
    handlers: {
      GET: ({ request }) => handle(request),
      POST: ({ request }) => handle(request),
    },
  },
});
