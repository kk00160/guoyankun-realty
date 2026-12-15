import type { MetadataRoute } from "next";
import { INSIGHTS } from "@/lib/insights";
import { SITE_URL } from "@/lib/site-config";

/**
 * 只列出對外公開的頁面。
 * 預約系統與後台在正式站是關閉的，不放進 sitemap。
 *
 * 市場情報：一篇都還沒有的時候，/insight 本身會 404（見那一頁），
 * 所以列表頁也要跟著不列 —— sitemap 指到 404 等於主動告訴搜尋引擎這站有壞連結。
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const insightPages: MetadataRoute.Sitemap =
    INSIGHTS.length === 0
      ? []
      : [
          { url: `${SITE_URL}/insight`, lastModified, changeFrequency: "weekly", priority: 0.7 },
          ...INSIGHTS.map((item) => ({
            url: `${SITE_URL}/insight/${item.slug}`,
            // 文章自己的更新日，不是「跑 build 的那一天」—— 每次部署都把全部文章
            // 標成今天更新，搜尋引擎幾次之後就不信這個欄位了。
            lastModified: new Date(item.updatedAt),
            changeFrequency: "monthly" as const,
            priority: 0.6
          }))
        ];

  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    ...["cred", "market", "listings", "services", "about"].map((slug) => ({
      url: `${SITE_URL}/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8
    })),
    { url: `${SITE_URL}/card`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...insightPages
  ];
}
