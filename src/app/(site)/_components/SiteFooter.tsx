import Link from "next/link";
import { PROFILE } from "@/lib/profile";

/** 頁尾與手機底部固定的三顆按鈕。 */
export default function SiteFooter() {
  return (
    <>
      <footer className="nw-foot">
        <p>阿坤 房產生活顧問｜住商不動產興城東橋加盟店</p>
        <p>昀湟不動產企業有限公司</p>
        <p>
          電話：{PROFILE.phone} ｜ LINE：kk00160
        </p>
        <p>服務區域：台南市各區，專營東橋重劃區</p>
        <p>
          <Link href="/card">電子名片</Link>
        </p>
      </footer>
      <div className="nw-dock">
        <Link className="nw-btn nw-btn-sub" href="/">
          首頁
        </Link>
        <a className="nw-btn nw-btn-main" href={PROFILE.social.line} target="_blank" rel="noreferrer">
          LINE諮詢
        </a>
        <a className="nw-btn nw-btn-sub" href={`tel:${PROFILE.phoneRaw}`}>
          打電話
        </a>
      </div>
    </>
  );
}
