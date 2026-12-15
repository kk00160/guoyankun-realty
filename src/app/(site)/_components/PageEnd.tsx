import Link from "next/link";
import { PROFILE } from "@/lib/profile";
import { SITE_PAGES, type SitePage } from "../pages";

/** 內頁共用的結尾：聯絡區塊，加上其他四項的入口。 */
export default function PageEnd({ current }: { current: SitePage["id"] }) {
  return (
    <>
      <section className="nw-cta">
        <div className="nw-wrap">
          <h2>買賣房子是重大的事情</h2>
          <p>
            先找到懂你的人，讓我們一起努力
            <br />
            把想法及規劃說清楚，阿坤陪你找到家的方向
          </p>
          <div className="nw-actions">
            <a className="nw-btn nw-btn-main" href={PROFILE.social.line} target="_blank" rel="noreferrer">
              LINE免費諮詢
            </a>
            <a className="nw-btn nw-btn-sub" href={`tel:${PROFILE.phoneRaw}`}>
              電話聊聊
            </a>
          </div>
        </div>
      </section>
      <section className="nw-more">
        <div className="nw-wrap">
          <h2>還可以看看</h2>
          <div className="nw-more-grid">
            {SITE_PAGES.filter((p) => p.id !== current).map((p) => (
              <Link key={p.id} href={p.href}>
                <img src={`/site/img/${p.img}.webp`} alt="" />
                <b>{p.title}</b>
                <span>{p.sub}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
