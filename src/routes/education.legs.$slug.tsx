import { createFileRoute, notFound } from "@tanstack/react-router";
import { LegsContent } from "@/components/LegsContent";
import { LEGS_BASE, legsArticles, loadLegsPage } from "@/data/legs";
import { legsHead } from "@/lib/legs-head";

export const Route = createFileRoute("/education/legs/$slug")({
  loader: async ({ params }) => {
    const known = legsArticles.some((a) => a.slug === params.slug);
    const page = known ? await loadLegsPage(params.slug) : null;
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData, params }) => legsHead(`${LEGS_BASE}/${params.slug}`, loaderData),
  component: LegsArticlePage,
});

function LegsArticlePage() {
  const { slug } = Route.useParams();
  return <LegsContent key={slug} html={Route.useLoaderData().html} />;
}
