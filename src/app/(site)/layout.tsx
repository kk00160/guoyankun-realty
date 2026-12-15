import SiteFooter from "./_components/SiteFooter";
import SiteHeader from "./_components/SiteHeader";
import "./site.css";

/**
 * 新版分頁式官網（首頁加五個分頁）共用的外框。
 * 所有樣式都收在 .nw 底下、class 一律 nw- 開頭，不會影響後台與名片頁。
 */
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="nw">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Huninn&family=Cormorant+Garamond:wght@500;600&display=swap"
        precedence="default"
      />
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
