import Link from "next/link";
import { GradeBadge } from "@/components/grade-badge";
import { StarDisplay } from "@/components/star-rating";
import {
  trendingPosts,
  trendingCompanies,
  performanceHighlights,
  knowhowToday,
  type CommunityPost,
} from "@/lib/mock";

const BOARD_COLOR: Record<string, string> = {
  자유: "text-slate-500",
  질문답변: "text-brand",
  실적인증: "text-positive",
  노하우: "text-amber-600",
};

function PostRow({ post, rank }: { post: CommunityPost; rank?: number }) {
  return (
    <div className="flex items-start gap-3 py-3">
      {rank !== undefined && (
        <span className="mt-0.5 w-5 shrink-0 text-center text-sm font-black text-brand">
          {rank}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 text-xs">
          <span className={`font-bold ${BOARD_COLOR[post.board]}`}>{post.board}</span>
          <span className="text-muted">·</span>
          <span className="text-muted">{post.createdAt}</span>
        </div>
        <p className="mt-1 truncate text-sm font-semibold text-foreground">{post.title}</p>
        <div className="mt-1 flex items-center gap-2 text-xs text-muted">
          <span>{post.author}</span>
          <GradeBadge grade={post.grade} />
          <span className="ml-auto flex items-center gap-3">
            <span>♥ {post.likes}</span>
            <span>💬 {post.comments}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function SectionCard({
  title,
  badge,
  children,
  href,
}: {
  title: string;
  badge?: string;
  children: React.ReactNode;
  href?: string;
}) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="mb-1 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-black">
          {title}
          {badge && (
            <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-bold text-brand-strong">
              {badge}
            </span>
          )}
        </h2>
        {href && (
          <Link href={href} className="text-xs font-semibold text-muted hover:text-brand">
            더보기 →
          </Link>
        )}
      </div>
      <div className="divide-y divide-border">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Hero */}
      <section className="overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-brand to-brand-strong px-6 py-10 text-white sm:px-10 sm:py-14">
        <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
          영업 직무 종사자를 위한 커뮤니티
        </span>
        <h1 className="mt-4 max-w-2xl text-3xl font-black leading-tight sm:text-4xl">
          실적과 노하우를 나누고,
          <br />
          회사는 별점으로 검증하세요.
        </h1>
        <p className="mt-3 max-w-xl text-sm text-white/85 sm:text-base">
          질문을 올리면 AI가 1~2분 안에 먼저 답합니다. 빈 게시판이 아니라, 처음부터 답이 있는
          커뮤니티에서 시작하세요.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/qna"
            className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-brand-strong transition-transform hover:scale-[1.02]"
          >
            AI 자동답변 체험하기
          </Link>
          <Link
            href="/reviews"
            className="rounded-xl bg-white/15 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/30 transition-colors hover:bg-white/25"
          >
            회사 리뷰 보러가기
          </Link>
        </div>
        <dl className="mt-8 grid max-w-lg grid-cols-3 gap-4">
          {[
            ["12,480+", "누적 회원"],
            ["3,200+", "회사 리뷰"],
            ["1~2분", "AI 답변 속도"],
          ].map(([n, l]) => (
            <div key={l}>
              <dt className="text-2xl font-black">{n}</dt>
              <dd className="text-xs text-white/80">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 큐레이션 그리드 */}
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SectionCard title="실시간 인기글" badge="HOT" href="/qna">
            {trendingPosts.map((p, i) => (
              <PostRow key={p.id} post={p} rank={i + 1} />
            ))}
          </SectionCard>
        </div>

        <SectionCard title="오늘 많이 본 회사" href="/reviews">
          {trendingCompanies.map((c, i) => (
            <div key={c.id} className="flex items-center gap-3 py-3">
              <span className="w-5 text-center text-sm font-black text-brand">{i + 1}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{c.name}</p>
                <p className="text-xs text-muted">{c.industry}</p>
              </div>
              <div className="flex flex-col items-end">
                <StarDisplay value={c.avgRating} size="text-xs" />
                <span className="text-xs font-bold text-muted">{c.avgRating.toFixed(1)}</span>
              </div>
            </div>
          ))}
        </SectionCard>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <SectionCard title="실적 인증" badge="LIVE">
          {performanceHighlights.map((p) => (
            <PostRow key={p.id} post={p} />
          ))}
        </SectionCard>
        <SectionCard title="오늘의 노하우">
          {knowhowToday.map((p) => (
            <PostRow key={p.id} post={p} />
          ))}
        </SectionCard>
      </div>

      {/* 게시판 바로가기 */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "자유게시판", desc: "일상·잡담", href: "/qna" },
          { label: "질문답변", desc: "AI 자동답변", href: "/qna" },
          { label: "실적 인증", desc: "성과 공유", href: "/qna" },
          { label: "노하우", desc: "영업 스킬", href: "/qna" },
        ].map((b) => (
          <Link
            key={b.label}
            href={b.href}
            className="rounded-xl border border-border bg-surface p-4 transition-colors hover:border-brand hover:bg-brand-soft/40"
          >
            <p className="text-sm font-bold">{b.label}</p>
            <p className="mt-1 text-xs text-muted">{b.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
