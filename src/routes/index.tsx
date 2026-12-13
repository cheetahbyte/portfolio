import { createFileRoute, Link } from "@tanstack/solid-router";
import { For, Show } from "solid-js";
import { Signature } from "../components";
import { portfolio, thoughts } from "../data";
import { InlineIcon } from "../icons";

export const Route = createFileRoute("/")({ component: PersonalNote });

const [email, ...socials] = portfolio.elsewhere;

function PersonalNote() {
  return (
    <article class="page-layout personal-note">
      <header>
        <Signature />
        <div>
          <h1 class="text-fg">Hi, I’m <span class="font-semibold">Leo</span>nhard.</h1>
          <p class="mt-5 text-pretty">I study computer science in Germany. Between classes, I build small tools for the web and Mac.</p>
        </div>
      </header>
      <section>
        <h2>I make</h2>
        <ul class="space-y-2">
          <For each={portfolio.works}>
            {work => (
              <li><a href={work.href}>{work.title}</a> — {work.description}</li>
            )}
          </For>
        </ul>
      </section>
      <section>
        <h2>I use</h2>
        <div class="flex flex-wrap gap-x-5 gap-y-2">
          <For each={portfolio.stack}>
            {item => <a class="icon-label" href={item.href}><InlineIcon name={item.label} />{item.label}</a>}
          </For>
        </div>
      </section>
      <Show when={thoughts.length > 0}>
        <section>
          <h2>I wrote</h2>
          <ul class="space-y-2">
            <For each={thoughts}>
              {post => (
                <li>
                  <Link to="/thoughts/$thoughtId" params={{ thoughtId: post.id }}>{post.title}</Link>
                </li>
              )}
            </For>
          </ul>
        </section>
      </Show>
      <section>
        <h2>AI of choice</h2>
        <ul class="flex flex-wrap gap-x-2 gap-y-2 text-fg">
          <li class="icon-label"><InlineIcon name="OpenAI" />GPT 6.3 Astra</li>
          <li class="icon-label"><span aria-hidden="true" class="text-muted">&gt;</span><InlineIcon name="Gemini" />Gemini 4 Neon</li>
          <li class="icon-label"><span aria-hidden="true" class="text-muted">&gt;</span><InlineIcon name="Claude" />Opus 5.5</li>
        </ul>
      </section>
      <section>
        <h2>Say hi</h2>
        <div>
          <a href={email.href}>{email.href.slice(7)}</a>
          <nav aria-label="Social profiles" class="mt-2 flex flex-wrap gap-x-5 gap-y-2">
            <For each={socials}>{link => <a href={link.href}>{link.label}</a>}</For>
          </nav>
        </div>
      </section>
    </article>
  );
}
