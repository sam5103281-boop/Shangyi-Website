import { createFileRoute, notFound } from "@tanstack/react-router";
import { LegsContent } from "@/components/LegsContent";
import { LEGS_BASE, loadLegsPage } from "@/data/legs";
import { legsHead } from "@/lib/legs-head";

export const Route = createFileRoute("/education/legs/")({
  loader: async () => {
    const page = await loadLegsPage("index");
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => legsHead(LEGS_BASE, loaderData, false),
  component: LegsHub,
});

function LegsHub() {
  return <LegsContent html={Route.useLoaderData().html} />;
}
