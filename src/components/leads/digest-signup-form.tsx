import { useState } from "react";
import { Postmark } from "@/components/brand/postmark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function DigestSignupForm({
  source = "unknown",
  compact = false,
  className,
}: {
  source?: string;
  compact?: boolean;
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "ok" | "confirmed" | "err">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("busy");
    setError(null);
    try {
      const res = await fetch("/api/digest/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email,
          source,
          website: honeypot,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        alreadyConfirmed?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setStatus("err");
        setError(data.error ?? "Could not start that signup.");
        return;
      }
      setStatus(data.alreadyConfirmed ? "confirmed" : "ok");
    } catch {
      setStatus("err");
      setError("Network hiccup. Try once more.");
    }
  }

  if (status === "ok" || status === "confirmed") {
    return (
      <div className={cn("border border-border bg-card p-5 text-fg md:p-6 rounded-lg", className)}>
        <p className="font-display text-xl font-semibold">
          {status === "confirmed" ? "You’re already confirmed." : "Check your inbox."}
        </p>
        <p className="mt-2 text-base leading-relaxed text-muted">
          {status === "confirmed"
            ? "That address is on the weekly digest list."
            : "We sent a confirmation link. The digest only starts after you confirm."}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => void onSubmit(e)}
      className={cn(
        "digest",
        !compact && "digest-wide",
        compact
          ? "border border-border bg-card p-4 text-fg md:p-5 rounded-lg"
          : "border border-border bg-card p-5 text-fg md:p-6 rounded-lg",
        className,
      )}
    >
      <div className="min-w-0">
        <p className="font-display text-xl font-semibold leading-tight md:text-2xl">
          Get the weekly Palatka housing digest
        </p>
        <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">
          One Friday email with verified Putnam County, Florida housing notes — agendas, builder
          checks, and file changes. Double opt-in. Unsubscribe anytime.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="min-w-0 flex-1 space-y-1.5">
            <Label htmlFor={`digest-email-${source}`}>Email</Label>
            <Input
              id={`digest-email-${source}`}
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={status === "busy"} className="sm:mb-0">
            {status === "busy" ? "Sending…" : "Subscribe"}
          </Button>
        </div>
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          aria-hidden
        />
        {error ? <p className="mt-2 text-sm text-destructive">{error}</p> : null}
        <p className="mt-3 text-xs leading-relaxed text-subtle">
          Independent report. Not a brokerage. We email a confirm link first — no digest until you
          click it.
        </p>
      </div>
      {compact ? null : <Postmark className="digest-stamp" />}
    </form>
  );
}
