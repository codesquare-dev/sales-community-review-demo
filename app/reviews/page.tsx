"use client";

import { useEffect, useMemo, useState } from "react";
import { StarDisplay, StarInput } from "@/components/star-rating";
import {
  companies,
  reviewCriteria,
  reviewSeed,
  type CompanyReview,
  type ReviewScore,
} from "@/lib/mock";

const STORAGE_KEY = "salesboard.reviews.v1";

function overall(s: ReviewScore) {
  return (s.salary + s.workLife + s.culture + s.growth) / 4;
}

export default function ReviewsPage() {
  const [added, setAdded] = useState<CompanyReview[]>([]);
  const [selectedId, setSelectedId] = useState<string>("c1");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState<ReviewScore>({
    salary: 0,
    workLife: 0,
    culture: 0,
    growth: 0,
  });
  const [oneLiner, setOneLiner] = useState("");
  const [pros, setPros] = useState("");
  const [cons, setCons] = useState("");
  const [status, setStatus] = useState<"재직" | "퇴사">("재직");
  const [toast, setToast] = useState(false);

  // localStorage에서 사용자가 남긴 리뷰 복원
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setAdded(JSON.parse(raw));
    } catch {
      // 저장소 접근 실패 시 무시 (시크릿 모드 등)
    }
  }, []);

  const allReviews = useMemo(() => [...added, ...reviewSeed], [added]);
  const filtered = useMemo(
    () =>
      companies.filter(
        (c) => c.name.includes(query) || c.industry.includes(query),
      ),
    [query],
  );
  const selected = companies.find((c) => c.id === selectedId)!;
  const companyReviews = allReviews.filter((r) => r.companyId === selectedId);

  const stats = useMemo(() => {
    if (companyReviews.length === 0) return null;
    const acc: ReviewScore = { salary: 0, workLife: 0, culture: 0, growth: 0 };
    for (const r of companyReviews) {
      acc.salary += r.scores.salary;
      acc.workLife += r.scores.workLife;
      acc.culture += r.scores.culture;
      acc.growth += r.scores.growth;
    }
    const n = companyReviews.length;
    const avg: ReviewScore = {
      salary: acc.salary / n,
      workLife: acc.workLife / n,
      culture: acc.culture / n,
      growth: acc.growth / n,
    };
    return { avg, count: n, overall: overall(avg) };
  }, [companyReviews]);

  const formComplete =
    form.salary > 0 && form.workLife > 0 && form.culture > 0 && form.growth > 0 && oneLiner.trim();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!formComplete) return;
    const review: CompanyReview = {
      id: `u-${Date.now()}`,
      companyId: selectedId,
      scores: form,
      oneLiner: oneLiner.trim(),
      pros: pros.trim() || "-",
      cons: cons.trim() || "-",
      position: "영업",
      status,
      createdAt: "방금 전",
    };
    const next = [review, ...added];
    setAdded(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // 저장 실패 무시
    }
    setForm({ salary: 0, workLife: 0, culture: 0, growth: 0 });
    setOneLiner("");
    setPros("");
    setCons("");
    setToast(true);
    setTimeout(() => setToast(false), 2500);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-black">회사 리뷰</h1>
        <p className="mt-1 text-sm text-muted">
          영업인이 남긴 익명 리뷰로 회사를 검증하세요. 항목별 별점과 회사별 평균 통계를 제공합니다.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        {/* 회사 검색/선택 */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="회사·업종 검색"
              className="mb-3 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
            <ul className="space-y-1">
              {filtered.map((c) => {
                const rs = allReviews.filter((r) => r.companyId === c.id);
                const avg =
                  rs.length > 0
                    ? rs.reduce((a, r) => a + overall(r.scores), 0) / rs.length
                    : 0;
                return (
                  <li key={c.id}>
                    <button
                      onClick={() => setSelectedId(c.id)}
                      className={`w-full rounded-xl px-3 py-2.5 text-left transition-colors ${
                        selectedId === c.id
                          ? "bg-brand-soft ring-1 ring-brand/30"
                          : "hover:bg-slate-100"
                      }`}
                    >
                      <p className="text-sm font-bold">{c.name}</p>
                      <div className="mt-0.5 flex items-center justify-between text-xs text-muted">
                        <span>{c.industry}</span>
                        <span className="flex items-center gap-1">
                          {avg > 0 ? (
                            <>
                              <StarDisplay value={avg} size="text-[10px]" />
                              {avg.toFixed(1)}
                            </>
                          ) : (
                            "리뷰 없음"
                          )}
                        </span>
                      </div>
                    </button>
                  </li>
                );
              })}
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-muted">검색 결과 없음</li>
              )}
            </ul>
          </div>
        </aside>

        <div className="space-y-6">
          {/* 평균 통계 카드 */}
          <section className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-black">{selected.name}</h2>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500">
                    {selected.industry}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">{selected.location}</p>
              </div>
              {stats ? (
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-black text-brand">
                    {stats.overall.toFixed(1)}
                  </span>
                  <div>
                    <StarDisplay value={stats.overall} size="text-lg" />
                    <p className="text-xs text-muted">리뷰 {stats.count}개 평균</p>
                  </div>
                </div>
              ) : (
                <span className="text-sm text-muted">아직 리뷰가 없습니다</span>
              )}
            </div>

            {stats && (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {reviewCriteria.map((c) => {
                  const v = stats.avg[c.key];
                  return (
                    <div key={c.key} className="flex items-center gap-3">
                      <span className="w-16 shrink-0 text-xs font-semibold text-muted">
                        {c.label}
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-brand"
                          style={{ width: `${(v / 5) * 100}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-xs font-bold">{v.toFixed(1)}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* 리뷰 작성 */}
          <form onSubmit={submit} className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
            <h3 className="text-base font-black">
              {selected.name} 리뷰 남기기 <span className="text-xs font-semibold text-muted">· 익명</span>
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {reviewCriteria.map((c) => (
                <div key={c.key} className="flex items-center justify-between rounded-xl bg-background px-4 py-3">
                  <span className="text-sm font-semibold">{c.label}</span>
                  <StarInput
                    value={form[c.key]}
                    onChange={(v) => setForm((f) => ({ ...f, [c.key]: v }))}
                  />
                </div>
              ))}
            </div>
            <input
              value={oneLiner}
              onChange={(e) => setOneLiner(e.target.value)}
              placeholder="한줄평 — 예) 성과가 투명하게 보상으로 돌아오는 구조"
              className="mt-4 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              maxLength={50}
            />
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <textarea
                value={pros}
                onChange={(e) => setPros(e.target.value)}
                placeholder="좋은 점"
                rows={3}
                className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
              <textarea
                value={cons}
                onChange={(e) => setCons(e.target.value)}
                placeholder="아쉬운 점"
                rows={3}
                className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
            </div>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex overflow-hidden rounded-xl border border-border text-sm font-semibold">
                {(["재직", "퇴사"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatus(s)}
                    className={`px-4 py-2 ${
                      status === s ? "bg-brand text-white" : "bg-surface text-muted"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                disabled={!formComplete}
                className="ml-auto rounded-xl bg-brand px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-strong disabled:opacity-40"
              >
                리뷰 등록
              </button>
            </div>
          </form>

          {/* 리뷰 리스트 */}
          <section className="space-y-3">
            <h3 className="text-sm font-black text-muted">
              리뷰 {companyReviews.length}개
            </h3>
            {companyReviews.map((r) => (
              <article
                key={r.id}
                className={`rounded-2xl border bg-surface p-5 shadow-sm ${
                  r.id.startsWith("u-") ? "animate-fade-up border-brand/40" : "border-border"
                }`}
              >
                <div className="flex items-center gap-2">
                  <StarDisplay value={overall(r.scores)} size="text-sm" />
                  <span className="text-sm font-black">{overall(r.scores).toFixed(1)}</span>
                  <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
                    {r.position} · {r.status}
                  </span>
                </div>
                <p className="mt-2 text-base font-bold">&ldquo;{r.oneLiner}&rdquo;</p>
                <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  <p className="rounded-lg bg-emerald-50 px-3 py-2 text-emerald-700">
                    <b className="text-xs">좋은 점</b>
                    <br />
                    {r.pros}
                  </p>
                  <p className="rounded-lg bg-rose-50 px-3 py-2 text-rose-700">
                    <b className="text-xs">아쉬운 점</b>
                    <br />
                    {r.cons}
                  </p>
                </div>
                <p className="mt-2 text-right text-xs text-muted">{r.createdAt}</p>
              </article>
            ))}
            {companyReviews.length === 0 && (
              <p className="rounded-2xl border border-dashed border-border bg-surface px-5 py-8 text-center text-sm text-muted">
                첫 리뷰를 남겨보세요.
              </p>
            )}
          </section>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 rounded-full bg-foreground px-5 py-3 text-sm font-bold text-white shadow-lg animate-fade-up">
          리뷰가 등록되어 평균 통계에 반영됐습니다 ✓
        </div>
      )}
    </div>
  );
}
