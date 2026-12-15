import Link from "next/link";

/** 內頁開頭：麵包屑、英文小標、標題、一句說明，右邊配圖。 */
export default function PageHero(props: {
  crumb: string;
  eyebrow: string;
  title: string;
  sub: string;
  img: string;
  alt: string;
}) {
  return (
    <section className="nw-phero">
      <div className="nw-wrap nw-phero-in">
        <div>
          <p className="nw-crumb">
            <Link href="/">首頁</Link> / {props.crumb}
          </p>
          <p className="nw-eyebrow">{props.eyebrow}</p>
          <h1>{props.title}</h1>
          <p className="nw-sub">{props.sub}</p>
        </div>
        <div className="nw-pimg">
          <img src={`/site/img/${props.img}.webp`} alt={props.alt} />
        </div>
      </div>
    </section>
  );
}
