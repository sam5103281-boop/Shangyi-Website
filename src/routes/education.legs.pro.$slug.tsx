import { createFileRoute, notFound } from "@tanstack/react-router";
import { LegsContent } from "@/components/LegsContent";
import { LEGS_BASE, legsArticles, loadLegsPage } from "@/data/legs";
import { legsHead } from "@/lib/legs-head";

export const Route = createFileRoute("/education/legs/pro/$slug")({
  loader: async ({ params }) => {
    const known = legsArticles.some((a) => a.slug === params.slug && a.hasPro);
    const page = known ? await loadLegsPage(`pro-${params.slug}`) : null;
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData, params }) => legsHead(`${LEGS_BASE}/pro/${params.slug}`, loaderData),
  component: LegsProPage,
});

function LegsProPage() {
  const { slug } = Route.useParams();
  return <LegsContent key={slug} html={Route.useLoaderData().html} sticky={false} />;
}
