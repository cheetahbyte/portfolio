import { createFileRoute } from "@tanstack/solid-router";
import { PageHeader } from "../components";

export const Route = createFileRoute("/legal")({ component: Legal });

function Legal() {
  return (
    <article class="page-layout">
      <PageHeader title="Legal">
        <p class="mt-5">Information pursuant to sect. 5 German Telemedia Act (TMG)</p>
      </PageHeader>
      <section>
        <h2>Address</h2>
        <p class="text-fg">
          Leonhard Breuer<br />
          c/o COCENTER<br />
          Koppoldstr. 1<br />
          86551 Aichach
        </p>
      </section>
      <section>
        <h2>Email</h2>
        <div><a href="mailto:mail@leob.re">mail [at] leob [dot] re</a></div>
      </section>
    </article>
  );
}
