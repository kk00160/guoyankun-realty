import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AUDIENCE_LABEL, INSIGHTS, findInsight, type InsightBlock } from "@/lib/insights";
import { PROFILE } from "@/lib/profile";
import { SITE_URL } from "@/lib/site-config";

type Params = { params: Promise<{ slug: string }> };

/** 文章是寫死在程式裡的，所以每一篇都能在 build 時預先產生。 */
export function generateStaticParams() {
  return INSIGHTS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = findInsight(slug);
  if (!post) return {};

  return {
    title: `${post.title}｜${PROFILE.name} 台南房仲顧問`,
    description: post.description,
    alternates: { canonical: `/insight/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${SITE_URL}/insight/${post.slug}`,
      modifiedTime: post.updatedAt
    }
  };
}

function Block({ block }: { block: InsightBlock }) {
  switch (block.type) {
    case "h":
      return <h2>{block.text}</h2>;
    case "ul":
      return (
        <ul>
          {block.items.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      );
    case "note":
      return <aside className="insight-note">{block.text}</aside>;
    default:
      return <p>{block.text}</p>;
  }
}

export default async function InsightPage({ params }: Params) {
  const { slug } = await params;
  const post = findInsight(slug);
  if (!post) notFound();

  // 同類型的其他文章，最多三篇。沒有就不顯示那一區。
  const more = INSIGHTS.filter((item) => item.slug !== post.slug && item.audience === post.audience).slice(0, 3);

  /**
   * Article 結構化資料。
   * dateModified 用 updatedAt —— 房市文章沒有日期，搜尋引擎跟讀者都不會當一回事。
   */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    dateModified: post.updatedAt,
    datePublished: post.updatedAt,
    author: { "@type": "Person", name: PROFILE.name },
    publisher: { "@type": "Person", name: PROFILE.name },
    mainEntityOfPage: `${SITE_URL}/insight/${post.slug}`
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="landing-section insight-article">
        <div className="insight-article-inner">
          <p className="insight-crumb">
            <Link href="/insight">← 市場情報</Link>
          </p>
          <span className="insight-tag">
            {AUDIENCE_LABEL[post.audience]} · {post.tag}
          </span>
          <h1>{post.title}</h1>
          <p className="insight-date">更新於 {post.updatedAt}</p>
          <p className="insight-summary">{post.description}</p>

          <div className="insight-body">
            {post.body.map((block, i) => (
              <Block block={block} key={i} />
            ))}
          </div>

          {/* 讀完一篇判斷框架之後，下一步要很短：傳個地址就好。 */}
          <div className="insight-foot">
            <h2>想知道你那一間現在值多少？</h2>
            <p>把地址或社區名傳到我的 LINE，我先幫你查行情。免費、不用填表，先知道再決定要不要談委託。</p>
            <div className="booking-actions">
              <a className="cta cta-primary" href={PROFILE.social.line} target="_blank" rel="noreferrer">
                把地址傳給我，先查行情
              </a>
              <a className="cta cta-outline" href={`tel:${PROFILE.phoneRaw}`}>
                電話聯繫 {PROFILE.phone}
              </a>
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="landing-section insight-group">
          <div className="landing-section-inner">
            <h2>{AUDIENCE_LABEL[post.audience]}的其他幾篇</h2>
            <div className="insight-grid">
              {more.map((item) => (
                <Link className="insight-card" href={`/insight/${item.slug}`} key={item.slug}>
                  <span className="insight-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="insight-date">更新於 {item.updatedAt}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
