import type { LegsPage } from "@/data/legs";
import { SITE_URL, absoluteUrl, socialImageMeta } from "@/lib/seo";
import legsCss from "@/legs.css?url";

/** 腿部循環衛教專區各頁共用的 head 設定。 */
export function legsHead(path: string, page: LegsPage | undefined, isArticle = true) {
  const links = [{ rel: "stylesheet", href: legsCss }];
  if (!page) return { links };
  const url = `${SITE_URL}${path}`;
  const organization = { "@type": "Organization", name: "上怡生技醫藥有限公司" };
  return {
    meta: [
      { title: `${page.title}｜醫療保健專欄｜上怡生醫` },
      { name: "description", content: page.description },
      ...(page.keywords ? [{ name: "keywords", content: page.keywords }] : []),
      { property: "og:url", content: url },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      ...socialImageMeta(page.image),
    ],
    links: [...links, { rel: "canonical", href: url }],
    scripts: isArticle
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: page.title,
              description: page.description,
              ...(page.image ? { image: absoluteUrl(page.image) } : {}),
              datePublished: "2027-01-02",
              dateModified: "2027-01-02",
              inLanguage: "zh-Hant",
              author: organization,
              publisher: organization,
              mainEntityOfPage: url,
            }),
          },
        ]
      : [],
  };
}
