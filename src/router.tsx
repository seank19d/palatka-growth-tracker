import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({
    routeTree,
    defaultErrorComponent: AppErrorComponent,
    defaultPreload: "intent",
    scrollRestoration: true,
    // Smooth scrolling fixes its target before a new page finishes laying out, so it stops short.
    defaultHashScrollIntoView: { behavior: "instant" },
  });
}
