"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PROFILE } from "@/lib/profile";
import { SITE_PAGES } from "../pages";

/** 頂部導覽。手機寬度改成漢堡選單，選單放在 header 裡，所以捲到哪都能開。 */
export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const cur = (href: string) => (pathname === href ? ("page" as const) : undefined);

  return (
    <header className="nw-top">
      <div className="nw-wrap">
        <Link className="nw-logo" href="/" aria-label="阿坤｜房產生活顧問，回首頁" onClick={() => setOpen(false)}>
          <img className="nw-logo-house" src="/site/img/logo-house.webp" alt="" />
          <img className="nw-logo-text" src="/site/img/logo-text.webp" alt="阿坤｜房產生活顧問，陪你找到家的方向" />
        </Link>
        <nav className="nw-links" aria-label="主選單">
          {SITE_PAGES.map((p) => (
            <Link key={p.id} href={p.href} aria-current={cur(p.href)}>
              {p.title}
            </Link>
          ))}
        </nav>
        <div className="nw-top-r">
          <a className="nw-btn nw-btn-main" href={PROFILE.social.line} target="_blank" rel="noreferrer">
            加LINE問行情
          </a>
          <button
            type="button"
            className="nw-burger"
            aria-label={open ? "關閉選單" : "開啟選單"}
            aria-expanded={open}
            aria-controls="nw-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <i />
            <i />
            <i />
          </button>
        </div>
      </div>
      <nav className={`nw-menu${open ? " nw-open" : ""}`} id="nw-menu" aria-label="手機選單">
        <Link href="/" aria-current={cur("/")} onClick={() => setOpen(false)}>
          首頁<small>五大項總覽</small>
        </Link>
        {SITE_PAGES.map((p) => (
          <Link key={p.id} href={p.href} aria-current={cur(p.href)} onClick={() => setOpen(false)}>
            {p.title}
            <small>{p.sub}</small>
          </Link>
        ))}
      </nav>
    </header>
  );
}
