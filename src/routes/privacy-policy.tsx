import { createFileRoute } from "@tanstack/solid-router";
import { PageHeader } from "../components";

export const Route = createFileRoute("/privacy-policy")({ component: Privacy });

function Privacy() {
  return (
    <article class="page-layout">
      <PageHeader title="Privacy Policy" />
      <p class="page-copy">Coming soon.</p>
    </article>
  );
}
