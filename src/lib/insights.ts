/**
 * 市場情報（/insight）。
 *
 * 2026-10-24 新增。為什麼要有這一區：站上原本只有一頁首頁，
 * SEO 全押在首頁那幾個關鍵字上，打不過任何人。真正吃得到搜尋的是長尾 ——
 * 客戶會 google 的是「台南換屋先買還先賣」「東橋重劃區房價」這種句子，
 * 而那正好是彥坤本來就會回答的問題。台南的競爭遠小於台中七期，這題比對手好做。
 *
 * 存法：就放在這支檔案裡，不進資料庫、不裝 Markdown 套件。
 * 理由跟後台圖示那支一樣 —— 量級是一個月一篇，為它裝一包解析器、
 * 多一個要跟著升級的相依並不划算；而放在版控裡改錯了也看得出來是誰改的。
 *
 * ⚠️ 內文刻意不吃 HTML 字串（沒有 dangerouslySetInnerHTML）。
 *    文章是用貼的，貼進一段帶 <script> 的內容就是自己打開一個洞；
 *    而且排版交給結構化的區塊，每篇才會長得一樣。
 *    要新的呈現方式就在 InsightBlock 多一種，不要改成塞 HTML。
 */

export type InsightBlock =
  /** 段落 */
  | { type: "p"; text: string }
  /** 小標 */
  | { type: "h"; text: string }
  /** 條列 */
  | { type: "ul"; items: string[] }
  /** 重點框：整篇最想讓人記住的那一句 */
  | { type: "note"; text: string };

export type Insight = {
  /** 網址用的英文代稱，例：tainan-sell-first-or-buy-first → /insight/tainan-sell-first-or-buy-first */
  slug: string;
  /** 文章標題，同時是搜尋結果上那一行。寫成客戶會打進 google 的句子。 */
  title: string;
  /** 摘要。列表卡片與 meta description 共用，120 字內。 */
  description: string;
  /** 給誰看的。決定列表上的分組。 */
  audience: "owner" | "buyer";
  /** 小標籤，例：出售策略、稅務、區域行情 */
  tag: string;
  /** 最後更新日 YYYY-MM-DD。房市文章沒有日期等於沒有可信度。 */
  updatedAt: string;
  body: InsightBlock[];
};

export const AUDIENCE_LABEL: Record<Insight["audience"], string> = {
  owner: "屋主必讀",
  buyer: "買方必讀"
};

/**
 * 文章清單。新的放前面。
 *
 * 空陣列時：首頁那一區、導覽列的連結、/insight 整頁都不會出現（見各自的頁面），
 * 所以現在留空不會在站上看到「敬請期待」那種空殼，sitemap 也不會多出死連結。
 *
 * 寫的時候三件事：
 * ① 標題要像客戶打進 google 的句子，不要像標語（「東橋重劃區房價怎麼看」>「掌握東橋脈動」）
 * ② 要有判斷。整理資料誰都會，值錢的是「所以你該怎麼決定」
 * ③ 數字寫了就要是真的，而且標清楚是什麼時候的
 */
export const INSIGHTS: Insight[] = [];

export function findInsight(slug: string): Insight | undefined {
  return INSIGHTS.find((item) => item.slug === slug);
}
