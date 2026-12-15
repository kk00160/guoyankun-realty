import type { Metadata } from "next";
import { PROFILE } from "@/lib/profile";
import PageEnd from "../_components/PageEnd";
import PageHero from "../_components/PageHero";
import { STORE_591_URL } from "../pages";

export const metadata: Metadata = {
  title: "精選好屋｜阿坤 房產生活顧問",
  description: "挑過、看過、說得出理由的物件。最新物件會放在這裡。",
  alternates: { canonical: "/listings" }
};

/**
 * 精選好屋。之後串接 591 我的店舖，網址填進 pages.ts 的 STORE_591_URL，
 * 按鈕就會啟用。這頁不放案源庫（後台）的資料：那是別人在 591 的公開物件，不是彥坤的委託。
 */
export default function ListingsPage() {
  return (
    <main>
      <PageHero
        crumb="精選好屋"
        eyebrow="Featured Homes"
        title="精選好屋"
        sub="挑過、看過、說得出理由的物件。最新物件會放在這裡。"
        img="ph_listing"
        alt="台南常見的電梯大樓與透天住宅"
      />
      <section className="nw-block">
        <div className="nw-wrap">
          <h2>最新物件</h2>
          <p className="nw-lead">這一區之後會直接串接我在591的店舖，物件更新時網站會同步。</p>
          <div className="nw-soon">
            <h3>物件整理中</h3>
            <p>現在想找房，把預算、區域和房數傳給我，我依條件先幫你篩。</p>
            <div className="nw-actions">
              <a className="nw-btn nw-btn-main" href={PROFILE.social.line} target="_blank" rel="noreferrer">
                LINE告訴我你的條件
              </a>
              {STORE_591_URL ? (
                <a className="nw-btn nw-btn-sub" href={STORE_591_URL} target="_blank" rel="noreferrer">
                  前往591我的店舖
                </a>
              ) : (
                <span className="nw-btn nw-btn-sub" aria-disabled="true">
                  前往591我的店舖（待補連結）
                </span>
              )}
            </div>
          </div>
        </div>
      </section>
      <PageEnd current="listings" />
    </main>
  );
}
