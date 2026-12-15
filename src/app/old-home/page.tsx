import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/app/_components/ContactForm";
import SiteIcon from "@/app/_components/SiteIcon";
import { BOOKING_ENABLED } from "@/lib/feature-flags";
import { INSIGHTS } from "@/lib/insights";
import { PROFILE } from "@/lib/profile";
import { ACHIEVEMENTS, CASES, PAIN_POINTS, SERVICE_AREAS, SERVICES } from "@/lib/site-content";

// 2026-12-15：新版分頁式首頁上線後，舊的單頁首頁留在 /old-home 當備份，不給搜尋引擎收錄。
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: { canonical: "/old-home" }
};

/**
 * 首頁的段落順序（2026-10-24 調整，參考慕義地產 muyirealty.com.tw 的結構）。
 *
 *   形象照 → 客戶的處境 → 服務區域 → 專業資歷 →（成交實績）→ 服務項目 → 聯絡
 *
 * 多出來的「客戶的處境」是這次最重要的一塊：原本整頁從頭到尾都在講「我」，
 * 沒有一句在講「你卡在哪」。獎牌要先有人在意，才會變成信任。
 *
 * 「成交實績」在 CASES 還是空陣列時整段不渲染（導覽列的連結也跟著不出現）——
 * 寧可少一段，也不要放一個寫著「敬請期待」的空殼。
 */
export default function HomePage() {
  const hasCases = CASES.length > 0;
  // 一篇都還沒有時，首頁那一區與導覽列的連結都不出現（/insight 本身也會 404）。
  const latestInsights = INSIGHTS.slice(0, 3);

  return (
    <div className="site-shell">
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <Link className="landing-logo" href="/">
            {PROFILE.name}<span>・台南房仲顧問</span>
          </Link>
          <nav className="landing-links" aria-label="主要導覽">
            <a href="#service-area">服務區域</a>
            <a href="#achievements">專業資歷</a>
            {hasCases && <a href="#cases">成交實績</a>}
            <a href="#services">服務項目</a>
            {latestInsights.length > 0 && <Link href="/insight">市場情報</Link>}
            <Link href="/card">電子名片</Link>
          </nav>
          <a className="landing-cta" href={PROFILE.social.line} target="_blank" rel="noreferrer">
            加 LINE 問行情
          </a>
        </div>
      </header>

      <main>
        {/* 1. 形象照與個人介紹 */}
        <section className="landing-hero">
          <div className="landing-hero-inner">
            <div className="landing-hero-text">
              <p className="hero-eyebrow">台南市 · 東橋重劃區專營</p>
              <h1>
                {PROFILE.name}
                <br />
                <span className="hero-highlight">您信賴的台南房仲顧問</span>
              </h1>
              <p className="hero-desc">
                擁有超過 9 年房地產實戰經驗，深耕台南在地市場。從買賣諮詢、資產配置到稅務規劃，
                我用專業與真誠陪您做每一個關鍵決定，致力於為客戶創造最大資產價值。
              </p>
              <div className="hero-badges">
                <span className="hero-badge">
                  <SiteIcon name="trophy" /> 全國第 21 屆金仲獎
                </span>
                <span className="hero-badge">
                  <SiteIcon name="medal" /> 不動產經紀人公會菁英獎
                </span>
              </div>
              {/*
                主要行動刻意不是「預約」。
                「預約」對還在觀望的人來說心理成本太高 —— 他會覺得自己還沒想清楚、
                還不到要約時間的程度，然後就關掉了。改成一個做得到、講得具體、
                而且當下就有回報的動作：傳個地址，我先幫你看行情。
                線上選時段退成下面那條小連結，想約的人找得到。
              */}
              <div className="hero-actions">
                <a
                  className="cta cta-primary"
                  href={PROFILE.social.line}
                  target="_blank"
                  rel="noreferrer"
                >
                  把地址傳給我，先查行情
                </a>
                <a className="cta cta-outline" href={`tel:${PROFILE.phoneRaw}`}>
                  電話聯繫 {PROFILE.phone}
                </a>
              </div>
              <p className="hero-note">
                免費、不用填表、不用留全名。先知道行情再決定要不要談委託。
                {BOOKING_ENABLED && (
                  <>
                    {" "}
                    <Link href="/card/booking">或直接線上選時段 →</Link>
                  </>
                )}
              </p>
            </div>
            <div className="landing-hero-photo">
              {/* 去背 PNG，讓人像直接融進背景漸層，不會出現白色方塊。 */}
              <Image
                src="/guo-yankun-hero.png"
                alt={`台南房仲顧問${PROFILE.name}形象照，身穿深綠色西裝、雙手交叉，面帶微笑`}
                width={733}
                height={1100}
                priority
              />
            </div>
          </div>
        </section>

        {/* 2. 客戶的處境 */}
        <section className="landing-section pain-section" id="pain">
          <div className="landing-section-inner">
            <p className="section-eyebrow">THE REAL PROBLEM</p>
            <h2>房子賣不掉，通常不是因為沒人看</h2>
            <p className="section-lead">
              東橋重劃區的屋主最常卡在這三件事。它們都不是「多找一家仲介」能解決的，
              而是從定價、包裝到議價，需要同一套判斷貫穿到底。
            </p>
            <div className="pain-grid">
              {PAIN_POINTS.map((item) => (
                <article className="pain-card" key={item.no}>
                  <span className="pain-no">{item.no}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <p className="pain-closing">
              先判斷你這間現在在市場上的位置，再決定要調內容、調條件，還是調價格。
            </p>
          </div>
        </section>

        {/* 3. 服務區域 */}
        <section className="landing-section area-section" id="service-area">
          <div className="landing-section-inner">
            <p className="section-eyebrow">SERVICE AREA</p>
            <h2>服務區域</h2>
            <p className="section-lead">
              深耕台南在地市場，主力經營<strong>東橋重劃區</strong>，具備精準的區域行情分析能力與第一手市場洞察力。
            </p>
            <div className="area-grid">
              <div className="area-main">
                <span className="area-tag">主打區域</span>
                <h3>東橋重劃區</h3>
                <p>
                  長期蹲點研究東橋重劃區房價趨勢、建案規劃與生活機能發展，掌握每一筆成交行情第一手資訊，
                  為您提供最精準的區域價值判斷。
                </p>
              </div>
              <div className="area-list">
                <h3>台南市各區服務範圍</h3>
                <ul className="chip-list">
                  {SERVICE_AREAS.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 專業資歷（原本叫「我的戰績」，但底下放的是獎項不是成交案例） */}
        <section className="landing-section achieve-section" id="achievements">
          <div className="landing-section-inner">
            <p className="section-eyebrow">CREDENTIALS</p>
            <h2>專業資歷</h2>
            <p className="section-lead">實力說話，成績有目共睹——這些是我對每一位客戶專業承諾的證明。</p>
            <div className="landing-card-grid">
              {ACHIEVEMENTS.map((item) => (
                <article className="achieve-card" key={item.title}>
                  <div className="landing-icon">
                    <SiteIcon name={item.icon} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. 成交實績。沒有案例時整段不出現，不放空殼。 */}
        {hasCases && (
          <section className="landing-section case-section" id="cases">
            <div className="landing-section-inner">
              <p className="section-eyebrow">CASE STUDIES</p>
              <h2>成交實績</h2>
              <p className="section-lead">
                每一件案子卡住的地方都不一樣。這幾件是屋主原本的難題、我做了什麼，以及後來怎麼了。
              </p>
              <div className="case-grid">
                {CASES.map((item) => (
                  <article className="case-card" key={item.title}>
                    <span className="case-tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <dl className="case-rows">
                      <div>
                        <dt>原本卡在</dt>
                        <dd>{item.problem}</dd>
                      </div>
                      <div>
                        <dt>我做了</dt>
                        <dd>{item.action}</dd>
                      </div>
                      <div>
                        <dt>結果</dt>
                        <dd>{item.result}</dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 6. 服務項目 */}
        <section className="landing-section service-section" id="services">
          <div className="landing-section-inner">
            <p className="section-eyebrow">SERVICES</p>
            <h2>我提供的服務項目</h2>
            <p className="section-lead">不只是買賣房子，而是陪您規劃完整的不動產人生。</p>
            <div className="landing-card-grid">
              {SERVICES.map((item) => (
                <article className="service-card" key={item.title}>
                  <div className="landing-icon service-icon">
                    <SiteIcon name={item.icon} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. 市場情報。沒有文章時整段不出現。 */}
        {latestInsights.length > 0 && (
          <section className="landing-section insight-section" id="insight">
            <div className="landing-section-inner">
              <p className="section-eyebrow">MARKET INTELLIGENCE</p>
              <h2>決定之前，先看懂這幾件事</h2>
              <p className="section-lead">
                屋主與買方最常卡住的問題，整理成可以直接拿來判斷的依據，不是湊字數的文章。
              </p>
              <div className="insight-grid">
                {latestInsights.map((item) => (
                  <Link className="insight-card" href={`/insight/${item.slug}`} key={item.slug}>
                    <span className="insight-tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span className="insight-date">更新於 {item.updatedAt}</span>
                  </Link>
                ))}
              </div>
              <p className="insight-more">
                <Link href="/insight">看全部市場情報 →</Link>
              </p>
            </div>
          </section>
        )}

        {/* 8. 聯絡 */}
        <section className="landing-section booking-section" id="booking">
          <div className="landing-section-inner booking-inner">
            <p className="section-eyebrow">CONTACT</p>
            <h2>想先知道能賣多少？</h2>
            <p className="section-lead">
              最快的方式是直接把地址傳到我的 LINE。不方便講話的話，留下聯絡方式與想處理的問題，
              我會依需求先做好功課，24 小時內回覆，免費諮詢。
            </p>

            <div className="booking-actions booking-actions-top">
              <a
                className="cta cta-primary"
                href={PROFILE.social.line}
                target="_blank"
                rel="noreferrer"
              >
                把地址傳給我，先查行情
              </a>
              {BOOKING_ENABLED && (
                <Link className="cta cta-outline" href="/card/booking">
                  線上選時段
                </Link>
              )}
            </div>

            <ContactForm />

            <ul className="booking-facts">
              <li>
                <SiteIcon name="phone" />
                <a href={`tel:${PROFILE.phoneRaw}`}>{PROFILE.phone}</a>
              </li>
              <li>
                <SiteIcon name="chat" />
                LINE ID：kk00160
              </li>
              <li>
                <SiteIcon name="pin" />
                {PROFILE.address}
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-section-inner">
          <p>
            {PROFILE.name} 台南房仲顧問 ｜ 服務區域：台南市各區，專營東橋重劃區
          </p>
          <p>
            電話：{PROFILE.phone} ｜ LINE：kk00160
          </p>
        </div>
      </footer>

      <a className="line-float" href={PROFILE.social.line} target="_blank" rel="noreferrer" aria-label="加 LINE 諮詢">
        <span>LINE 諮詢</span>
      </a>
    </div>
  );
}
