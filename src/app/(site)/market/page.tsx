import type { Metadata } from "next";
import Link from "next/link";
import { PROFILE } from "@/lib/profile";
import { AUDIENCE_LABEL, INSIGHTS } from "@/lib/insights";
import PageEnd from "../_components/PageEnd";
import PageHero from "../_components/PageHero";

export const metadata: Metadata = {
  title: "市場趨勢｜阿坤 房產生活顧問",
  description: "台南與東橋重劃區的房市觀察，用白話講清楚現在發生什麼事，對買方和屋主代表什麼。",
  alternates: { canonical: "/market" }
};

/**
 * 市場趨勢。文章來源是 src/lib/insights.ts 的 INSIGHTS，
 * 有文章就列出來，連到 /insight/[slug]；一篇都沒有時顯示「整理中」。
 */
export default function MarketPage() {
  return (
    <main>
      <PageHero
        crumb="市場趨勢"
        eyebrow="Market Notes"
        title="市場趨勢"
        sub="台南與東橋重劃區的房市觀察，用白話講清楚現在發生什麼事，對買方和屋主代表什麼。"
        img="ph_market"
        alt="窗邊書桌上攤開的地圖與趨勢圖紙"
      />
      <section className="nw-block">
        <div className="nw-wrap">
          <h2>文章</h2>
          {INSIGHTS.length > 0 ? (
            <div className="nw-grid3">
              {INSIGHTS.map((item) => (
                <Link className="nw-card nw-article" key={item.slug} href={`/insight/${item.slug}`}>
                  <span className="nw-tag">{`${AUDIENCE_LABEL[item.audience]}・${item.tag}`}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <small>更新：{item.updatedAt}</small>
                </Link>
              ))}
            </div>
          ) : (
            <>
              <p className="nw-lead">之後這裡會串聯我寫的房市觀察文章，新文章發佈就會出現在這一頁。</p>
              <div className="nw-soon">
                <h3>文章整理中</h3>
                <p>文章還在整理，先不放沒確認過的數字。想先聽我對東橋或你關心的區域的看法，可以直接問我。</p>
                <div className="nw-actions">
                  <a className="nw-btn nw-btn-main" href={PROFILE.social.line} target="_blank" rel="noreferrer">
                    LINE問我最近的行情
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
      <PageEnd current="market" />
    </main>
  );
}
