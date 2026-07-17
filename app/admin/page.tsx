"use client";

import { useState } from "react";
import { GradeBadge } from "@/components/grade-badge";
import { adminPostSeed, badgeRequestSeed, type BadgeRequest } from "@/lib/mock";

type Post = (typeof adminPostSeed)[number];

function StatTile({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
      <p className="text-xs font-semibold text-muted">{label}</p>
      <p className={`mt-1 text-2xl font-black ${tone}`}>{value}</p>
    </div>
  );
}

export default function AdminPage() {
  const [badges, setBadges] = useState<BadgeRequest[]>(badgeRequestSeed);
  const [posts, setPosts] = useState<Post[]>(adminPostSeed);
  const [excelName, setExcelName] = useState<string | null>(null);

  const pending = badges.filter((b) => b.status === "대기").length;
  const blinded = posts.filter((p) => p.blinded).length;

  function decide(id: string, status: "승인" | "반려") {
    setBadges((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  }

  function toggleBlind(id: string) {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, blinded: !p.blinded } : p)),
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <header className="mb-6">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-black">관리자 백오피스</h1>
          <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-white">
            ADMIN
          </span>
        </div>
        <p className="mt-1 text-sm text-muted">
          회원 등급 승인, 회사정보 업로드, 게시글 블라인드를 한 화면에서 관리합니다.
        </p>
      </header>

      {/* 요약 지표 */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile label="등급 승인 대기" value={`${pending}건`} tone="text-brand" />
        <StatTile label="신고 게시글" value={`${posts.filter((p) => p.reports > 0).length}건`} tone="text-rose-600" />
        <StatTile label="블라인드 처리" value={`${blinded}건`} tone="text-slate-700" />
        <StatTile label="오늘 신규 회원" value="34명" tone="text-positive" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 등급 승인 */}
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <h2 className="mb-4 text-base font-black">회원 등급(뱃지) 승인</h2>
          <div className="space-y-3">
            {badges.map((b) => (
              <div
                key={b.id}
                className="flex items-center gap-3 rounded-xl border border-border bg-background p-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold">{b.user}</span>
                    <GradeBadge grade={b.requestedGrade} />
                  </div>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                    <span>📎 {b.evidence}</span>
                    <span>· {b.submittedAt}</span>
                  </p>
                </div>
                {b.status === "대기" ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => decide(b.id, "승인")}
                      className="rounded-lg bg-brand px-3 py-1.5 text-xs font-bold text-white hover:bg-brand-strong"
                    >
                      승인
                    </button>
                    <button
                      onClick={() => decide(b.id, "반려")}
                      className="rounded-lg border border-border px-3 py-1.5 text-xs font-bold text-muted hover:bg-slate-100"
                    >
                      반려
                    </button>
                  </div>
                ) : (
                  <span
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                      b.status === "승인"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {b.status} 완료
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 회사정보 업로드 */}
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <h2 className="mb-4 text-base font-black">회사정보 등록</h2>
          <div className="rounded-xl border-2 border-dashed border-border bg-background p-6 text-center">
            <p className="text-sm font-semibold">엑셀 일괄 업로드</p>
            <p className="mt-1 text-xs text-muted">회사명·업종·지역이 담긴 .xlsx 파일을 올리세요</p>
            <label className="mt-3 inline-block cursor-pointer rounded-lg bg-brand px-4 py-2 text-xs font-bold text-white hover:bg-brand-strong">
              파일 선택
              <input
                type="file"
                accept=".xlsx,.csv"
                className="hidden"
                onChange={(e) => setExcelName(e.target.files?.[0]?.name ?? null)}
              />
            </label>
            {excelName && (
              <p className="mt-3 rounded-lg bg-brand-soft px-3 py-2 text-xs font-semibold text-brand-strong">
                {excelName} — 128개 회사 파싱 완료 (데모)
              </p>
            )}
          </div>
          <div className="mt-4 flex items-center gap-2">
            <input
              placeholder="회사명 수기 등록"
              className="flex-1 rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-brand"
            />
            <button className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-muted hover:bg-slate-100">
              추가
            </button>
          </div>
          <p className="mt-3 text-xs text-muted">
            * 추후 채용 사이트 크롤러로 자동 수집하도록 확장 가능
          </p>
        </section>

        {/* 게시글 블라인드 */}
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm lg:col-span-2">
          <h2 className="mb-4 text-base font-black">게시글 모니터링 · 블라인드</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted">
                  <th className="pb-2 font-semibold">제목</th>
                  <th className="pb-2 font-semibold">게시판</th>
                  <th className="pb-2 font-semibold">작성자</th>
                  <th className="pb-2 text-center font-semibold">신고</th>
                  <th className="pb-2 text-right font-semibold">상태</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {posts.map((p) => (
                  <tr key={p.id} className={p.blinded ? "opacity-50" : ""}>
                    <td className="py-3 pr-3">
                      <span className={p.blinded ? "line-through" : "font-semibold"}>
                        {p.title}
                      </span>
                    </td>
                    <td className="py-3 pr-3 text-muted">{p.board}</td>
                    <td className="py-3 pr-3 text-muted">{p.author}</td>
                    <td className="py-3 text-center">
                      {p.reports > 0 ? (
                        <span className="rounded-full bg-rose-50 px-2 py-0.5 text-xs font-bold text-rose-600">
                          {p.reports}
                        </span>
                      ) : (
                        <span className="text-xs text-muted">-</span>
                      )}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => toggleBlind(p.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                          p.blinded
                            ? "bg-slate-100 text-slate-500 hover:bg-slate-200"
                            : "bg-slate-800 text-white hover:bg-slate-900"
                        }`}
                      >
                        {p.blinded ? "블라인드 해제" : "블라인드"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
