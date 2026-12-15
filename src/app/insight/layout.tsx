import Link from "next/link";
import { PROFILE } from "@/lib/profile";

/**
 * 市場情報的外框：跟首頁同一條導覽列與頁尾，讀者不會覺得跳到另一個網站。
 *
 * 刻意不把首頁那整支 header 抽成共用元件 —— 首頁的導覽列有一堆
 * 指向首頁區塊的錨點（#service-area、#pain…），在文章頁上那些錨點是壞的。
 * 這裡的連結一律指回首頁的絕對路徑。
 */
export default function InsightLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <Link className="landing-logo" href="/">
            {PROFILE.name}<span>・台南房仲顧問</span>
          </Link>
          <nav className="landing-links" aria-label="主要導覽">
            <Link href="/#service-area">服務區域</Link>
            <Link href="/#achievements">專業資歷</Link>
            <Link href="/insight">市場情報</Link>
            <Link href="/card">電子名片</Link>
          </nav>
          <a className="landing-cta" href={PROFILE.social.line} target="_blank" rel="noreferrer">
            加 LINE 問行情
          </a>
        </div>
      </header>

      <main>{children}</main>

      <footer className="landing-footer">
        <div className="landing-section-inner">
          <p>{PROFILE.name} 台南房仲顧問 ｜ 服務區域：台南市各區，專營東橋重劃區</p>
          <p>電話：{PROFILE.phone} ｜ LINE：kk00160</p>
        </div>
      </footer>

      <a className="line-float" href={PROFILE.social.line} target="_blank" rel="noreferrer" aria-label="加 LINE 諮詢">
        <span>LINE 諮詢</span>
      </a>
    </div>
  );
}
