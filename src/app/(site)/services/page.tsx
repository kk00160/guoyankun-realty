import type { Metadata } from "next";
import PageEnd from "../_components/PageEnd";
import PageHero from "../_components/PageHero";
import ServiceTabs from "../_components/ServiceTabs";

export const metadata: Metadata = {
  title: "服務項目｜阿坤 房產生活顧問",
  description: "買房、賣房、稅務三塊服務，含資產配置與簡易裝潢規劃，專營台南東橋重劃區。",
  alternates: { canonical: "/services" }
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        crumb="服務項目"
        eyebrow="Services"
        title="服務項目"
        sub="不只是買賣房子，而是陪您規劃完整的不動產人生。依你的狀況，從下面三塊進去看。"
        img="ph_sell"
        alt="房屋模型、計算機、文件與捲尺放在木桌上"
      />
      <section className="nw-block">
        <div className="nw-wrap">
          <ServiceTabs />
        </div>
      </section>
      <PageEnd current="services" />
    </main>
  );
}
