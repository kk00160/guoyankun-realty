/**
 * 新版分頁式官網的五大項（2026-12-15 依彥坤指定）。
 * 順序就是首頁扇形選單由左到右的 01 到 05，也是頁首選單的順序。
 */
export type SitePage = {
  id: "cred" | "market" | "listings" | "services" | "about";
  href: string;
  title: string;
  sub: string;
  /** public/site/img/ 底下的圖檔名（不含副檔名） */
  img: string;
};

export const SITE_PAGES: SitePage[] = [
  { id: "cred", href: "/cred", title: "專業資歷", sub: "金仲獎、菁英獎、東橋專營", img: "ph_cred" },
  { id: "market", href: "/market", title: "市場趨勢", sub: "房市觀察文章", img: "ph_market" },
  { id: "listings", href: "/listings", title: "精選好屋", sub: "最新物件", img: "ph_listing" },
  { id: "services", href: "/services", title: "服務項目", sub: "買房、賣房、稅務", img: "ph_sell" },
  { id: "about", href: "/about", title: "關於阿坤", sub: "簡介與服務對象", img: "ph_consult" }
];

/** 591 我的店舖網址。還沒提供，空字串時「前往591」按鈕會是停用狀態。 */
export const STORE_591_URL = "https://www.591.com.tw/broker31188";
