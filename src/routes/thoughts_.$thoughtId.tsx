import { createFileRoute, notFound } from "@tanstack/solid-router";
import { parseMarkdown } from "@tanstack/markdown/parser";
import { renderHtml } from "@tanstack/markdown/html";
import { PageHeader, Signature } from "../components";
import { thoughts, thoughtMarkdown } from "../data";

export const Route = createFileRoute("/thoughts_/$thoughtId")({
  loader: ({ params }) => {
    const post = thoughts.find((item) => item.id === params.thoughtId);
    if (!post) throw notFound();
    return { ...post, document: parseMarkdown(thoughtMarkdown[post.id]) };
  },
  head: ({ loaderData: post }) => post ? {
    meta: [
      { title: `${post.title} — Leonhard Breuer` },
      { name: "description", content: post.description },
      { property: "og:description", content: post.description },
    ],
  } : {},
  component: Thought,
});

function Thought() {
  const post = Route.useLoaderData();
  return (
    <article class="page-layout">
      <PageHeader title={post().title}>
        <time class="mt-1 block text-muted" dateTime={post().date}>
          {new Date(`${post().date}T00:00:00`).toLocaleDateString("en-US", {
            month: "long", day: "numeric", year: "numeric",
          })}
        </time>
      </PageHeader>
      <div class="page-copy">
        <div class="post-body" innerHTML={renderHtml(post().document)} />
        <Signature />
      </div>
    </article>
  );
}
