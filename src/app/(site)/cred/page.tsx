import type { Metadata } from "next";
import { ACHIEVEMENTS, SERVICE_AREAS } from "@/lib/site-content";
import PageEnd from "../_components/PageEnd";
import PageHero from "../_components/PageHero";

export const metadata: Metadata = {
  title: "專業資歷｜阿坤 房產生活顧問",
  description: "全國第 21 屆金仲獎、台南市不動產經紀人公會菁英獎、9 年以上在地經驗，專營東橋重劃區。",
  alternates: { canonical: "/cred" }
};

export default function CredPage() {
  return (
    <main>
      <PageHero
        crumb="專業資歷"
        eyebrow="Credentials"
        title="專業資歷"
        sub="實力說話，成績有目共睹。這些是我對每一位客戶專業承諾的證明，也是我長期蹲點的區域。"
        img="ph_cred"
        alt="簡約獎座、空白相框與綠色盆栽放在木桌上"
      />
      <section className="nw-block">
        <div className="nw-wrap">
          <h2>成交紀錄</h2>
          {/* 數字由本人提供（2026-12-16）。每年要更新時改這裡。 */}
          <p className="nw-lead">統計截至民國 115 年 12 月。</p>
          <div className="nw-grid2">
            <article className="nw-card">
              <span className="nw-tag">106 年至今</span>
              <h3>累計成交 125 間</h3>
            </article>
            <article className="nw-card">
              <span className="nw-tag">115 年</span>
              <h3>今年成交 20 間</h3>
            </article>
          </div>
        </div>
      </section>
      <section className="nw-block">
        <div className="nw-wrap">
          <h2>獎項與經驗</h2>
          <p className="nw-lead">專業服務水準，由業界與在地公會肯定。</p>
          <div className="nw-grid3">
            {ACHIEVEMENTS.map((a, i) => (
              <article className="nw-card" key={a.title}>
                <span className="nw-no">{`0${i + 1}`}</span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="nw-block" id="area">
        <div className="nw-wrap">
          <h2>服務區域</h2>
          <p className="nw-lead">深耕台南在地市場，主力經營東橋重劃區，具備精準的區域行情分析能力與第一手市場洞察力。</p>
          <div className="nw-grid2">
            <article className="nw-card">
              <span className="nw-tag">主打區域</span>
              <h3>東橋重劃區</h3>
              <p>
                長期蹲點研究東橋重劃區房價趨勢、建案規劃與生活機能發展，掌握每一筆成交行情第一手資訊，為您提供最精準的區域價值判斷。
              </p>
            </article>
            <article className="nw-card">
              <h3>台南市各區服務範圍</h3>
              <ul className="nw-chips">
                {SERVICE_AREAS.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>
      <section className="nw-block">
        <div className="nw-wrap">
          <h2>所屬公司</h2>
          <p className="nw-lead">住商不動產興城東橋加盟店，經營主體為昀湟不動產企業有限公司。</p>
        </div>
      </section>
      <PageEnd current="cred" />
    </main>
  );
}
