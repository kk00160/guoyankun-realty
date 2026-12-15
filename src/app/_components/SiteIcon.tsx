/**
 * 首頁（對外形象站）的線條圖示。
 *
 * 2026-10-24 換掉首頁的表情符號。後台 2026-08-08 就改成線條圖了，
 * 只有對外的首頁還掛著 🏆🏅📊🧾🛠️📞💬📍 —— 等於客戶看到的那一面
 * 反而是最廉價的那一版，而且表情符號在 Mac／Windows／Android 各長各的樣子。
 *
 * 跟後台的 AdminIcon 刻意分成兩支，不是忘了共用：
 * 那支的圖是「功能」（控台、配案、日記），這支的圖是「服務與資歷」，
 * 兩邊不會互相借用。合成一支的話，改首頁的獎盃要去翻後台的檔案。
 * 畫法（viewBox 24、1em、currentColor、stroke 1.7）刻意保持一致，
 * 兩邊擺在一起不會看出是兩套。
 *
 * 顏色與大小都跟著父層的 color / font-size 走，換主題不用動這支。
 * 找不到名稱回 null —— 畫面上就是少一個圖，不會整頁掛掉。
 */

export type SiteIconName =
  | "trophy"
  | "medal"
  | "pin"
  | "chart"
  | "receipt"
  | "tools"
  | "phone"
  | "chat";

const PATHS: Record<SiteIconName, React.ReactNode> = {
  // 獎盃：金仲獎
  trophy: (
    <>
      <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
      <path d="M7 6H4.5v1.5A3.5 3.5 0 0 0 8 11M17 6h2.5v1.5A3.5 3.5 0 0 1 16 11" />
      <path d="M12 14v3M9 20h6M10 17h4l.5 3h-5z" />
    </>
  ),
  // 勳章：公會菁英獎
  medal: (
    <>
      <circle cx="12" cy="14" r="5.5" />
      <path d="M12 11.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" />
      <path d="M8.5 9 6.5 3h11l-2 6" />
    </>
  ),
  // 地標：在地年資、服務區域
  pin: (
    <>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  // 走勢圖：資產配置
  chart: (
    <>
      <path d="M4 20V5M4 20h16" />
      <path d="m7.5 15 3.5-4 3 2.5L19 8" />
      <path d="M19 8h-3.2M19 8v3.2" />
    </>
  ),
  // 單據：稅務諮詢
  receipt: (
    <>
      <path d="M6 3h12v18l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4L6 21z" />
      <path d="M9.5 8h5M9.5 12h5" />
    </>
  ),
  // 扳手：簡易裝潢與空間規劃
  tools: (
    <>
      <path d="M15.5 3.5a5 5 0 0 0-6.2 6.2L3.8 15.2a2 2 0 0 0 0 2.8l2.2 2.2a2 2 0 0 0 2.8 0l5.5-5.5a5 5 0 0 0 6.2-6.2l-3 3-2.8-.7-.7-2.8z" />
    </>
  ),
  // 話筒
  phone: (
    <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
  ),
  // 對話框：LINE
  chat: (
    <>
      <path d="M20 12.2c0 3.8-3.6 6.9-8 6.9a9.7 9.7 0 0 1-2.3-.3L5 21l1.1-3.2A6.5 6.5 0 0 1 4 12.2c0-3.8 3.6-6.9 8-6.9s8 3.1 8 6.9Z" />
    </>
  )
};

export default function SiteIcon({ name }: { name: string }) {
  const path = PATHS[name as SiteIconName];
  if (!path) return null;

  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {path}
    </svg>
  );
}
