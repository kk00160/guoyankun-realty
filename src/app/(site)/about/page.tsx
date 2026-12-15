import type { Metadata } from "next";
import Link from "next/link";
import PageEnd from "../_components/PageEnd";

export const metadata: Metadata = {
  title: "關於阿坤｜房產生活顧問",
  description: "郭彥坤（阿坤）的個人簡介與服務對象：首購、換屋、投資型客戶與要賣房的屋主。",
  alternates: { canonical: "/about" }
};

// 服務對象與「我怎麼工作」的文字依 about-me 說明書寫成，待彥坤確認。
const AUDIENCE = [
  { title: "首次購屋", text: "第一次買房，預算和條件還在摸索，一步一步排順序。" },
  { title: "換屋族", text: "賣舊買新要同時顧時間和資金，我幫你排進度。" },
  { title: "投資型客戶", text: "重視區域行情、持有成本與稅務，先把數字算清楚。" },
  { title: "要賣房的屋主", text: "從定價、包裝到議價，先判斷房子在市場上的位置。" }
];
const WAYS = [
  { title: "先聊，不先推", text: "先了解你的狀況和考量，再提建議，不會一開始就推物件或催你決定。" },
  { title: "說得出理由", text: "價格、物件和時機的判斷，我會把事實、推論和還沒確認的事分開講。" },
  { title: "24小時內回覆", text: "LINE或電話都可以，免費諮詢。急件請直接來電，回覆最快。" }
];

export default function AboutPage() {
  return (
    <main>
      <section className="nw-block" style={{ paddingTop: 36 }}>
        <div className="nw-wrap">
          <p className="nw-crumb">
            <Link href="/">首頁</Link> / 關於阿坤
          </p>
          <div className="nw-about-top">
            <div className="nw-portrait">
              <img src="/site/img/portrait_waist.webp" alt="郭彥坤形象照，深綠色西裝、雙手交叉、面帶微笑" />
            </div>
            <div>
              <p className="nw-eyebrow">About</p>
              <h1 className="nw-about-h">我是郭彥坤，大家叫我阿坤</h1>
              <p>住商不動產興城東橋加盟店的房仲顧問，在台南做房地產超過9年，主力經營東橋重劃區。</p>
              <p>
                從買賣諮詢、資產配置到稅務規劃，我用專業與真誠陪您做每一個關鍵決定。我會先理解你的考量，再說明現實條件，判斷的理由也會講給你聽。
              </p>
              <ul className="nw-facts">
                <li>台南市・東橋重劃區專營</li>
                <li>全國第21屆金仲獎</li>
                <li>台南市不動產經紀人公會菁英獎</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="nw-block">
        <div className="nw-wrap">
          <h2>我服務哪些人</h2>
          <p className="nw-lead">買的人和賣的人，我都陪。</p>
          <div className="nw-grid4">
            {AUDIENCE.map((a) => (
              <article className="nw-card" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="nw-block">
        <div className="nw-wrap">
          <h2>我怎麼工作</h2>
          <div className="nw-grid3" style={{ marginTop: 18 }}>
            {WAYS.map((a) => (
              <article className="nw-card" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <PageEnd current="about" />
    </main>
  );
}
