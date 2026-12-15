"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/lib/profile";
import { PAIN_POINTS, SERVICES } from "@/lib/site-content";

type TabId = "buy" | "sell" | "tax";
const TABS: { id: TabId; label: string }[] = [
  { id: "buy", label: "買房" },
  { id: "sell", label: "賣房" },
  { id: "tax", label: "稅務與資產配置" }
];

// 買房三張卡是依 about-me 說明書寫的草稿文字，原官網沒有這段，待彥坤確認。
const BUY_STEPS = [
  { title: "先聊需求", text: "預算、區域、房數、車位和生活習慣，哪些不能放寬、哪些可以討論，先排出順序。" },
  { title: "依條件找房、帶看", text: "依你的條件篩選物件，帶看時說明每間的優缺點和要再確認的事。" },
  { title: "議價到交易協調", text: "從出價、議價到簽約交屋，過程中需要確認的事我會一項一項跟你對。" }
];

/** 服務項目的三個分頁籤。網址的 #buy、#sell、#tax 可以直接開到對應那一頁。 */
export default function ServiceTabs() {
  const [tab, setTab] = useState<TabId>("buy");

  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1);
      if (h === "buy" || h === "sell" || h === "tax") setTab(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const pick = (id: TabId) => {
    setTab(id);
    window.history.replaceState(null, "", `#${id}`);
  };
  const line = (label: string) => (
    <div className="nw-actions" style={{ marginTop: 26 }}>
      <a className="nw-btn nw-btn-main" href={PROFILE.social.line} target="_blank" rel="noreferrer">
        {label}
      </a>
    </div>
  );

  return (
    <>
      <div className="nw-tabs" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => pick(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "buy" && (
        <div role="tabpanel">
          <h2>買房</h2>
          <p className="nw-lead">首購、換屋、投資都可以聊。先把預算和條件講清楚，再開始看房，不用一次看很多間。</p>
          <div className="nw-grid3">
            {BUY_STEPS.map((s, i) => (
              <article className="nw-card" key={s.title}>
                <span className="nw-no">{`0${i + 1}`}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
          {line("LINE告訴我你的買房條件")}
        </div>
      )}

      {tab === "sell" && (
        <div role="tabpanel">
          <h2>賣房：房子賣不掉，通常不是因為沒人看</h2>
          <p className="nw-lead">
            東橋重劃區的屋主最常卡在這三件事。它們都不是「多找一家仲介」能解決的，而是從定價、包裝到議價，需要同一套判斷貫穿到底。
          </p>
          <div className="nw-grid3">
            {PAIN_POINTS.map((p) => (
              <article className="nw-card" key={p.no}>
                <span className="nw-no">{p.no}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
          <p className="nw-closing">先判斷你這間現在在市場上的位置，再決定要調內容、調條件，還是調價格。</p>
          {line("把地址傳給我，先查行情")}
        </div>
      )}

      {tab === "tax" && (
        <div role="tabpanel">
          <h2>稅務與資產配置</h2>
          <p className="nw-lead">交易前先把稅和資金算清楚，比交易後補救省事。</p>
          <div className="nw-grid3">
            {[SERVICES[1], SERVICES[0], SERVICES[2]].map((s, i) => (
              <article className="nw-card" key={s.title}>
                <span className="nw-no">{`0${i + 1}`}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
          {line("LINE問稅務與配置")}
        </div>
      )}
    </>
  );
}
