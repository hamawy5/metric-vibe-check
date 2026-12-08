import { createFileRoute, redirect } from "@tanstack/react-router";

// Keep existing OAuth/email return links working without a separate login page.
export const Route = createFileRoute("/auth")({
  beforeLoad: () => { throw redirect({ to: "/", search: { signIn: true }, replace: true }); },
});
