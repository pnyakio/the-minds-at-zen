import { createFileRoute, Outlet } from "@tanstack/react-router";

import { ZenSubnav } from "@/components/zen/ZenSubnav";

/** Zen Space layout: adds Zen's own navigation under the main header. */
export const Route = createFileRoute("/zen")({
  component: ZenLayout,
});

function ZenLayout() {
  return (
    <>
      <ZenSubnav />
      <Outlet />
    </>
  );
}
