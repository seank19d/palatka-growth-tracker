import { createServerFn } from "@tanstack/react-start";

export const confirmDigestFn = createServerFn({ method: "GET" })
  .validator((token: unknown) => String(token ?? ""))
  .handler(async ({ data: token }) => {
    const { confirmDigest } = await import("@/lib/digest/subscribers.server");
    return confirmDigest(token);
  });

export const unsubscribeDigestFn = createServerFn({ method: "GET" })
  .validator((token: unknown) => String(token ?? ""))
  .handler(async ({ data: token }) => {
    const { unsubscribeDigest } = await import("@/lib/digest/subscribers.server");
    return unsubscribeDigest(token);
  });
