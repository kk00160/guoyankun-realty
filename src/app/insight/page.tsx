import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AUDIENCE_LABEL, INSIGHTS, type Insight } from "@/lib/insights";
import { PROFILE } from "@/lib/profile";

export const metadata: Metadata = {
  title: "市場情報｜台南房市判斷與出售策略 - 郭彥坤",
  description:
    "屋主與買方在決定之前最常遇到的問題，整理成可以直接拿來用的判斷依據。台南在地行情、換屋稅務、出售策略，由專營東橋重劃區的郭彥坤整理。",
  alternates: { canonical: "/insight" }
};

/** 屋主的擺前面：這一區主要是寫給要賣房子的人看的。 */
const GROUPS: { key: Insight["audience"]; lead: string }[] = [
  { key: "owner", lead: "決定要不要賣、開多少、怎麼調整之前，先看這幾篇。" },
  { key: "buyer", lead: "出價之前先搞清楚你在跟什麼比。" }
];

export default function InsightIndexPage() {
  /**
   * 一篇都還沒有的時候整頁 404。
   *
   * 給一頁寫著「敬請期待」的空殼，代價不是難看而已 —— 搜尋引擎會把它收錄起來，
   * 之後真的有文章了，排在前面的還是那一頁空的。
   */
  if (INSIGHTS.length === 0) notFound();

  return (
    <>
      <section className="landing-section insight-head">
        <div className="landing-section-inner">
          <p className="section-eyebrow">MARKET INTELLIGENCE</p>
          <h1>市場情報</h1>
          <p className="section-lead">
            這裡不是為了多幾篇文章，而是把屋主與買方在做決定前最常卡住的問題，
            整理成可以直接拿來判斷的依據。資料來自台南在地第一手成交與帶看紀錄。
          </p>
        </div>
      </section>

      {GROUPS.map(({ key, lead }) => {
        const items = INSIGHTS.filter((item) => item.audience === key);
        if (items.length === 0) return null;

        return (
          <section className="landing-section insight-group" key={key}>
            <div className="landing-section-inner">
              <h2>{AUDIENCE_LABEL[key]}</h2>
              <p className="section-lead">{lead}</p>
              <div className="insight-grid">
                {items.map((item) => (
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
        );
      })}

      <section className="landing-section insight-cta">
        <div className="landing-section-inner">
          <h2>你的那一間，情況一定跟文章不一樣</h2>
          <p className="section-lead">
            文章給的是判斷框架，真正要看的是你這間在市場上的位置。把地址傳給我，我先幫你查行情。
          </p>
          <div className="booking-actions">
            <a className="cta cta-primary" href={PROFILE.social.line} target="_blank" rel="noreferrer">
              把地址傳給我，先查行情
            </a>
            <a className="cta cta-outline" href={`tel:${PROFILE.phoneRaw}`}>
              電話聯繫 {PROFILE.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
