import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getAuthorBySlug, listPostsByAuthor } from "@/lib/server/content.functions";
import { ArticleCardTyped } from "@/components/content/article-card";
import { EmptyState } from "@/components/content/section";

export const Route = createFileRoute("/authors_/$slug")({
  staticData: { sitemap: true },
  loader: async ({ params }) => {
    const author = await getAuthorBySlug({ data: { slug: params.slug } });
    if (!author) throw notFound();
    const posts = await listPostsByAuthor({ data: { authorSlug: params.slug, limit: 30 } });
    return { author, posts };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.author.name ?? "Author"} | Hustler Journal` },
      {
        name: "description",
        content: loaderData?.author.bio ?? `Articles by ${loaderData?.author.name ?? "this author"}.`,
      },
      { property: "og:title", content: loaderData?.author.name ?? "Author" },
      { property: "og:description", content: loaderData?.author.bio ?? "" },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthorPage,
  errorComponent: () => <div className="mx-auto max-w-3xl px-4 py-16">This author page did not load.</div>,
  notFoundComponent: () => (
    <EmptyState title="Author not found" body="The author may have changed bylines." action={{ label: "All stories", to: "/stories" }} />
  ),
});

function AuthorPage() {
  const { author, posts } = Route.useLoaderData();
  const initials = author.name
    .split(/\s+/)
    .map((part) => part.slice(0, 1))
    .join("")
    .slice(0, 2);
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 lg:py-14">
      <Link
        to="/team"
        className="mb-7 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        All contributors
      </Link>
      <header className="flex items-start gap-5">
        <Avatar className="h-16 w-16 shrink-0 border border-border">
          {author.avatarUrl ? <AvatarImage src={author.avatarUrl} alt={author.name} /> : null}
          <AvatarFallback className="bg-primary-soft text-xl font-extrabold text-primary">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="eyebrow">Contributor profile</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-normal md:text-4xl">{author.name}</h1>
          {author.roleTitle && <p className="mt-0.5 font-semibold text-muted-foreground">{author.roleTitle}</p>}
          {author.bio && <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">{author.bio}</p>}
        </div>
      </header>
      <div className="mt-10">
        {posts.length === 0 ? (
          <EmptyState
            title="No published articles yet"
            body="This author's first piece is in the works."
            action={{ label: "Browse the Journal", to: "/" }}
          />
        ) : (
          <>
            <p className="eyebrow">Portfolio</p>
            <h2 className="mt-1 text-xl font-bold tracking-normal">
              Published work ({posts.length})
            </h2>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <ArticleCardTyped key={p.id} post={p} />
              ))}
            </div>
          </>
        )}
      </div>
      <p className="mt-10 text-base text-muted-foreground">
        Want to write for the Journal?{" "}
        <Link to="/contact" className="font-bold text-primary underline-offset-4 hover:underline">
          Pitch the newsroom
        </Link>
        .
      </p>
    </div>
  );
}
