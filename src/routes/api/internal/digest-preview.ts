import { createFileRoute } from "@tanstack/react-router";
import { isCronAuthorized } from "@/lib/automation/http-fetch.mjs";

/**
 * Admin preview / test-send for the weekly digest.
 * Auth: Authorization: Bearer $CRON_SECRET (same as cron).
 *
 * GET  → JSON preview (subject, items, html, domain / mailing flags)
 * POST → { "testTo": "you@example.com" } optional test send
 */
async function handle(request: Request) {
  if (!isCronAuthorized(request)) {
    return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), {
      status: 401,
      headers: { "content-type": "application/json" },
    });
  }

  const { previewDigest, sendWeeklyDigest } = await import("@/lib/digest/send.server");
  const { resendDomainStatus, ensureResendDomain } = await import("@/lib/digest/resend.server");

  if (request.method === "GET") {
    const preview = await previewDigest(7);
    const domain = await resendDomainStatus("palatkahomesreport.com");
    return new Response(
      JSON.stringify({
        ok: true,
        preview,
        domain,
      }),
      { status: 200, headers: { "content-type": "application/json" } },
    );
  }

  let body: { testTo?: string; ensureDomain?: boolean } = {};
  try {
    body = (await request.json()) as typeof body;
  } catch {
    body = {};
  }

  if (body.ensureDomain) {
    const created = await ensureResendDomain("palatkahomesreport.com");
    return new Response(JSON.stringify(created), {
      status: created.ok ? 200 : 500,
      headers: { "content-type": "application/json" },
    });
  }

  if (body.testTo) {
    const result = await sendWeeklyDigest({ testTo: body.testTo, force: true });
    return new Response(JSON.stringify(result), {
      status: result.ok ? 200 : 500,
      headers: { "content-type": "application/json" },
    });
  }

  const preview = await previewDigest(7);
  return new Response(JSON.stringify({ ok: true, preview }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

export const Route = createFileRoute("/api/internal/digest-preview")({
  server: {
    handlers: {
      GET: ({ request }) => handle(request),
      POST: ({ request }) => handle(request),
    },
  },
});
