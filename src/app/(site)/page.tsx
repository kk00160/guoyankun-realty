import type { Metadata } from "next";
import { PROFILE } from "@/lib/profile";
import FanMenu from "./_components/FanMenu";

export const metadata: Metadata = {
  alternates: { canonical: "/" }
};

/**
 * 新版首頁（2026-12-15）。
 * 舊的單頁首頁（含聯絡表單與市場情報區）完整保留在 /old-home，沒有刪。
 */
export default function HomePage() {
  return (
    <main>
      <div className="nw-hero">
        <p className="nw-hint">
          請點選下方任一格，進入你想了解的內容 <span className="nw-bob" aria-hidden="true">↓</span>
        </p>
        <FanMenu />
        <div className="nw-headline">
          <h1>買賣房子是重大的事情</h1>
          <p className="nw-who">先找到懂你的人，讓我們一起努力</p>
          <p className="nw-desc">把想法及規劃說清楚，阿坤陪你找到家的方向</p>
          <div className="nw-actions">
            <a className="nw-btn nw-btn-main" href={PROFILE.social.line} target="_blank" rel="noreferrer">
              LINE免費諮詢
            </a>
            <a className="nw-btn nw-btn-sub" href={`tel:${PROFILE.phoneRaw}`}>
              電話聊聊
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
