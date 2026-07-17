"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV = [
  { href: "/", label: "홈" },
  { href: "/qna", label: "질문답변 · AI" },
  { href: "/reviews", label: "회사 리뷰" },
  { href: "/admin", label: "관리자" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-sm font-black text-white">
            S
          </span>
          <span className="text-lg font-black tracking-tight">세일즈보드</span>
          <span className="hidden rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-bold text-brand-strong sm:inline">
            영업인 커뮤니티
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                isActive(item.href)
                  ? "bg-brand-soft text-brand-strong"
                  : "text-muted hover:bg-slate-100 hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button className="ml-2 rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-strong">
            로그인
          </button>
        </nav>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="메뉴 열기"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-border bg-surface px-4 py-3 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-3 py-3 text-sm font-semibold ${
                isActive(item.href)
                  ? "bg-brand-soft text-brand-strong"
                  : "text-muted hover:bg-slate-100"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button className="mt-2 w-full rounded-lg bg-brand px-4 py-3 text-sm font-bold text-white">
            로그인
          </button>
        </nav>
      )}
    </header>
  );
}
