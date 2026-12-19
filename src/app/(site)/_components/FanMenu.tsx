import Link from "next/link";
import { SITE_PAGES } from "../pages";

/**
 * 首頁扇形選單：五個扇形圍著中間的本人形象照，點哪一格就進哪一頁。
 * 幾何參數照分頁版草稿，改動前先看過手機寬度，格名太大會壓到隔壁格。
 */
const CX = 600;
const CY = 640;
const R = 600;
const r = 268;
const START = 194;
const SPAN = 41.6;
const GAP = 1.3;
// 每格文字位置。第三格（上方）圖片上移，避免被頭擋住。
const LABELS = [
  { lx: 172, ly: 495 },
  { lx: 292, ly: 282 },
  { lx: 600, ly: 122, dy: -34 },
  { lx: 908, ly: 282 },
  { lx: 1028, ly: 495 }
];

const P = (rad: number, deg: number): [number, number] => [
  CX + rad * Math.cos((deg * Math.PI) / 180),
  CY - rad * Math.sin((deg * Math.PI) / 180)
];
const f = (n: number) => n.toFixed(1);

export default function FanMenu() {
  const wedges = SITE_PAGES.map((page, i) => {
    const a0 = START - SPAN * i - GAP / 2;
    const a1 = START - SPAN * (i + 1) + GAP / 2;
    const pts: [number, number][] = [];
    for (let j = 0; j <= 12; j++) pts.push(P(R, a0 + ((a1 - a0) * j) / 12));
    for (let j = 12; j >= 0; j--) pts.push(P(r, a0 + ((a1 - a0) * j) / 12));
    const d = "M" + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join("L") + "Z";
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    const x = Math.min(...xs);
    const y = Math.min(...ys);
    const w = Math.max(...xs) - x;
    const h = Math.max(...ys) - y;
    const side = Math.max(w, h) * 1.04;
    let [bx, by] = P(R - 4, (a0 + a1) / 2);
    bx = Math.min(1158, Math.max(42, bx));
    by = Math.max(by, 28);
    const lab = LABELS[i];
    return { page, i, d, x, y, w, h, side, bx, by, lab };
  });

  return (
    <svg className="nw-fan" viewBox="0 0 1200 1010" aria-label="五大項選單，中間是郭彥坤本人">
      <defs>
        <linearGradient id="nwFadeG" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".88" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id="nwFade" maskContentUnits="objectBoundingBox">
          <rect width="1" height="1" fill="url(#nwFadeG)" />
        </mask>
        <radialGradient id="nwVeil">
          <stop offset=".35" stopColor="#FCFAF6" stopOpacity=".94" />
          <stop offset="1" stopColor="#FCFAF6" stopOpacity="0" />
        </radialGradient>
        {wedges.map((w) => (
          <clipPath id={`nwC${w.i}`} key={w.i}>
            <path d={w.d} />
          </clipPath>
        ))}
      </defs>
      {wedges.map(({ page, i, d, x, y, w, h, side, bx, by, lab }) => (
        <Link key={page.id} href={page.href} aria-label={`${page.title}，${page.sub}`}>
          <g clipPath={`url(#nwC${i})`}>
            <path d={d} fill="#EDE0CC" />
            <image
              className="nw-art"
              href={`/site/img/${page.img}.webp`}
              x={x + w / 2 - side / 2}
              y={y + h / 2 - side / 2 + (("dy" in lab ? lab.dy : 0) ?? 0)}
              width={side}
              height={side}
              preserveAspectRatio="xMidYMid slice"
            />
            <ellipse cx={lab.lx} cy={lab.ly + 4} rx="180" ry="78" fill="url(#nwVeil)" />
          </g>
          <path className="nw-edge" d={d} />
          <text className="nw-t" x={lab.lx} y={lab.ly}>
            {page.title}
          </text>
          <text className="nw-s" x={lab.lx} y={lab.ly + 30}>
            {page.sub}
          </text>
          {/* 「進入」按鈕：讓人一看就知道這格可以點。手機沒有副標，按鈕上移補位（見 site.css）。 */}
          <g className="nw-go" style={{ transformOrigin: `${lab.lx}px ${lab.ly + 61}px` }}>
            <rect x={lab.lx - 70} y={lab.ly + 40} width="140" height="42" rx="21" />
            <text x={lab.lx} y={lab.ly + 69}>
              進入 →
            </text>
          </g>
          <circle className="nw-ring" cx={bx} cy={by} r="24" />
          <circle cx={bx} cy={by} r="24" fill="#4D5440" stroke="#FCFAF6" strokeWidth="3" />
          <text className="nw-n" x={bx} y={by + 7}>
            {`0${i + 1}`}
          </text>
        </Link>
      ))}
      <circle cx={CX} cy={CY} r={r - 12} fill="#FCFAF6" />
      <image href="/site/img/portrait.webp" x="424" y="232" width="352" height="760" mask="url(#nwFade)" role="img" aria-label="郭彥坤形象照" />
    </svg>
  );
}
