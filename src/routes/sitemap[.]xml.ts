import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { medicalCategories } from "@/data/medical";
import { supplements } from "@/data/supplements";
import { LEGS_BASE, legsArticles } from "@/data/legs";

const BASE_URL = "https://www.shangyi-care.com";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/site-index", changefreq: "weekly", priority: "0.5" },
          { path: "/about", changefreq: "monthly", priority: "0.8" },
          { path: "/products", changefreq: "weekly", priority: "0.9" },
          { path: "/products/supplements", changefreq: "weekly", priority: "0.9" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" },
          { path: "/channels", changefreq: "monthly", priority: "0.7" },
          { path: "/education", changefreq: "weekly", priority: "0.8" },
          { path: "/education/postpartum/pe-prevention", changefreq: "monthly", priority: "0.7" },
          { path: "/education/diabetes/eye-complications", changefreq: "monthly", priority: "0.7" },
          { path: "/education/diabetes/complication-risks", changefreq: "monthly", priority: "0.7" },
          { path: "/education/device/compression-sock-faq", changefreq: "monthly", priority: "0.7" },
          { path: "/education/circulation/leg-vein-care", changefreq: "monthly", priority: "0.7" },
          { path: "/education/circulation/dvt-pe-symptoms", changefreq: "monthly", priority: "0.7" },
          { path: "/care", changefreq: "weekly", priority: "0.8" },
          { path: "/care/referral", changefreq: "monthly", priority: "0.7" },
          { path: "/care/professional", changefreq: "monthly", priority: "0.7" },
          { path: "/care/faq", changefreq: "monthly", priority: "0.7" },
        ];

        entries.push(
          { path: LEGS_BASE, changefreq: "weekly", priority: "0.8" },
          { path: `${LEGS_BASE}/how-ipc-works`, changefreq: "monthly", priority: "0.6" },
          { path: "/care/ipc", changefreq: "monthly", priority: "0.6" },
        );
        for (const a of legsArticles) {
          entries.push(
            { path: `${LEGS_BASE}/${a.slug}`, changefreq: "monthly", priority: "0.7" },
            { path: `${LEGS_BASE}/pro/${a.slug}`, changefreq: "monthly", priority: "0.5" },
          );
        }

        for (const category of medicalCategories) {
          entries.push({
            path: `/products/${category.slug}`,
            changefreq: "monthly",
            priority: "0.8",
          });
          for (const product of category.products) {
            entries.push({
              path: `/products/${category.slug}/${product.slug}`,
              changefreq: "monthly",
              priority: "0.7",
            });
          }
        }

        for (const s of supplements) {
          entries.push({
            path: `/products/supplements/${s.slug}`,
            changefreq: "monthly",
            priority: "0.7",
          });
        }


        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
