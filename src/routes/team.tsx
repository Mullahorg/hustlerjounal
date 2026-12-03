import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { EmptyState } from "@/components/content/section";
import { listAuthors } from "@/lib/server/content.functions";

export const Route = createFileRoute("/team")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Our Team | Hustler Journal" },
      {
        name: "description",
        content: "Meet the people behind Hustler Journal and explore each contributor's profile and published work.",
      },
      { property: "og:title", content: "Our Team | Hustler Journal" },
      {
        property: "og:description",
        content: "Meet the people behind Hustler Journal and explore their profiles and published work.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: () => listAuthors(),
  component: TeamPage,
  errorComponent: () => (
    <div role="alert" className="mx-auto max-w-3xl px-4 py-16">
      The team directory could not load. Please try again.
    </div>
  ),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-16">This team page is not available.</div>
  ),
});

function TeamPage() {
  const contributors = Route.useLoaderData();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 lg:py-14">
      <header className="max-w-3xl">
        <p className="eyebrow">Our team</p>
        <h1 className="mt-1 text-4xl font-extrabold tracking-normal md:text-5xl">
          The people behind the Journal
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Meet the contributors who report, write, and review Hustler Journal. Each profile brings
          together a short biography and the work they have published.
        </p>
      </header>

      {contributors.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title="No contributor profiles yet"
            body="Contributor profiles will appear here when they are ready to share."
            action={{ label: "Browse the Journal", to: "/stories" }}
          />
        </div>
      ) : (
        <section className="mt-9" aria-label="Journal contributors">
          <ul className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {contributors.map((contributor) => {
              const initials = contributor.name
                .split(/\s+/)
                .map((part) => part.slice(0, 1))
                .join("")
                .slice(0, 2);

              return (
                <li key={contributor.slug}>
                  <article className="flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/40">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-14 w-14 border border-border">
                        {contributor.avatarUrl ? (
                          <AvatarImage src={contributor.avatarUrl} alt={contributor.name} />
                        ) : null}
                        <AvatarFallback className="bg-primary-soft text-base font-bold text-primary">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <h2 className="text-lg font-bold">{contributor.name}</h2>
                        {contributor.roleTitle ? (
                          <p className="text-base font-medium text-muted-foreground">
                            {contributor.roleTitle}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    <p className="mt-4 flex-1 text-base leading-relaxed text-muted-foreground">
                      {contributor.bio ?? "A contributor to Hustler Journal."}
                    </p>
                    <Link
                      to="/authors/$slug"
                      params={{ slug: contributor.slug }}
                      className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-primary underline-offset-4 hover:underline"
                    >
                      View profile and work
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </article>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}