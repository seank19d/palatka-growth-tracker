import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useEffect } from "react";
import { Toaster } from "sonner";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import {
  AppErrorComponent,
  NotFoundComponent,
  clearStaleChunkReloadFlag,
} from "@/lib/error-component";
import { APP_NAME } from "@/lib/constants";
import { ORG_JSON_LD, SITE_URL, websiteJsonLd } from "@/lib/seo";
import { THEME_COLORS, THEME_SCRIPT } from "@/lib/theme";
import { JsonLd } from "@/components/json-ld";
import { SovrnCommerceScript } from "@/components/sovrn-commerce-script";
import appCss from "../styles.css?url";

const fetchShell = createServerFn({ method: "GET" }).handler(async () => {
  const { getSessionUser } = await import("@/lib/auth/verify.server");
  const { getLastPublicUpdate } = await import("@/lib/data/queries.server");
  const { kickStaleTrackerUpdate } = await import("@/lib/automation/run-update.server");
  const [u, lastUpdated] = await Promise.all([getSessionUser(), getLastPublicUpdate()]);
  kickStaleTrackerUpdate();
  return {
    lastUpdated,
    sessionUser: u ? { id: u.id, email: u.email } : null,
  };
});

export const Route = createRootRoute({
  beforeLoad: async () => fetchShell(),
  errorComponent: AppErrorComponent,
  notFoundComponent: NotFoundComponent,
  head: () => {
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "theme-color",
          content: THEME_COLORS.light,
          media: "(prefers-color-scheme: light)",
        },
        {
          name: "theme-color",
          content: THEME_COLORS.dark,
          media: "(prefers-color-scheme: dark)",
        },
        { name: "application-name", content: APP_NAME },
      ],
      links: [
        { rel: "icon", href: "/favicon.ico", sizes: "any" },
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
        ...["besley-latin", "public-sans-latin"].map((font) => ({
          rel: "preload",
          href: `/fonts/${font}.woff2`,
          as: "font",
          type: "font/woff2",
          crossOrigin: "anonymous" as const,
        })),
        { rel: "stylesheet", href: appCss },
        { rel: "manifest", href: "/site.webmanifest" },
        { rel: "alternate", type: "text/plain", href: `${SITE_URL}/llms.txt`, title: "LLM" },
      ],
    };
  },
  component: RootDocument,
});

function RootDocument() {
  const { lastUpdated } = Route.useRouteContext();
  const plausible = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined;
  useEffect(() => {
    clearStaleChunkReloadFlag();
  }, []);
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {/* Impact.com site verification — requires `value`, not `content`. */}
        <meta
          name="impact-site-verification"
          {...{ value: "091c2f2d-0ac9-4147-90fd-942e7b79d13f" }}
        />
        <JsonLd data={[ORG_JSON_LD, websiteJsonLd()]} />
        {plausible ? (
          <script defer data-domain={plausible} src="https://plausible.io/js/script.js" />
        ) : null}
      </head>
      <body className="flex min-h-dvh flex-col bg-bg text-fg">
        <PreviewHostBridge />
        <AuthProvider>
          <a
            href="#main"
            className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-4 focus-visible:top-4 focus-visible:z-50 focus-visible:bg-surface focus-visible:px-3 focus-visible:py-2 focus-visible:rounded-md"
          >
            Skip to content
          </a>
          <SiteHeader />
          <div id="main" className="flex-1">
            <Outlet />
          </div>
          <SiteFooter lastUpdated={lastUpdated} />
        </AuthProvider>
        <Toaster position="bottom-right" theme="system" richColors />
        <SovrnCommerceScript />
        <Scripts />
      </body>
    </html>
  );
}
