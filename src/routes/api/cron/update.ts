import { createFileRoute } from "@tanstack/react-router";
import { isCronAuthorized } from "@/lib/automation/http-fetch.mjs";

async function handle(request: Request) {
  if (!isCronAuthorized(request)) {
    return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), {
      status: 401,
      headers: { "content-type": "application/json" },
    });
  }
  const { runTrackerUpdate } = await import("@/lib/automation/run-update.server");
  const result = await runTrackerUpdate();

  // First attempt at the Friday digest. /api/cron/digest retries it an hour later.
  let digest: unknown = null;
  try {
    const { isDigestTime, sendWeeklyDigest } = await import("@/lib/digest/send.server");
    if (isDigestTime()) {
      digest = await sendWeeklyDigest();
      console.info("[digest] weekly result", JSON.stringify(digest));
    }
  } catch (err) {
    console.error("[cron] digest piggyback failed", err);
    digest = { ok: false, error: err instanceof Error ? err.message : "digest failed" };
  }

  return new Response(JSON.stringify({ ...result, digest }), {
    status: result.ok ? 200 : 500,
    headers: { "content-type": "application/json" },
  });
}

export const Route = createFileRoute("/api/cron/update")({
  server: {
    handlers: {
      GET: ({ request }) => handle(request),
      POST: ({ request }) => handle(request),
    },
  },
});
