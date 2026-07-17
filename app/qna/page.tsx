"use client";

import { useEffect, useRef, useState } from "react";
import { GradeBadge } from "@/components/grade-badge";
import { aiAnswerPool, qnaSeed, type QnaQuestion } from "@/lib/mock";

function pickAiAnswer(title: string, body: string): string {
  const text = `${title} ${body}`;
  for (const entry of aiAnswerPool) {
    if (entry.keywords.length === 0) continue;
    if (entry.keywords.some((k) => text.includes(k))) return entry.body;
  }
  return aiAnswerPool[aiAnswerPool.length - 1].body;
}

// AI 답변 타이핑 연출용 컴포넌트. 등록 후 pending → 몇 초 뒤 한 글자씩 타이핑.
function AiAnswer({ target }: { target: string }) {
  const [phase, setPhase] = useState<"pending" | "typing" | "done">("pending");
  const [text, setText] = useState("");

  useEffect(() => {
    const delay = 2200; // "AI가 답변을 작성 중" 연출 시간
    const startTimer = setTimeout(() => setPhase("typing"), delay);
    return () => clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (phase !== "typing") return;
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      setText(target.slice(0, i));
      if (i >= target.length) {
        clearInterval(id);
        setPhase("done");
      }
    }, 16);
    return () => clearInterval(id);
  }, [phase, target]);

  if (phase === "pending") {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-brand-soft/60 px-4 py-3 text-sm font-semibold text-brand-strong">
        <span className="flex gap-1">
          <span className="h-2 w-2 animate-bounce rounded-full bg-brand [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-brand [animation-delay:-0.15s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-brand" />
        </span>
        세일즈봇 AI가 답변을 작성하고 있어요…
      </div>
    );
  }

  return (
    <p
      className={`whitespace-pre-line text-sm leading-relaxed text-foreground ${
        phase === "typing" ? "caret" : ""
      }`}
    >
      {text}
    </p>
  );
}

function AnswerBlock({
  author,
  isAi,
  createdAt,
  likes,
  children,
}: {
  author: string;
  isAi: boolean;
  createdAt: string;
  likes: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        isAi ? "border-brand/30 bg-brand-soft/30" : "border-border bg-surface"
      }`}
    >
      <div className="mb-2 flex items-center gap-2">
        {isAi ? (
          <span className="grid h-6 w-6 place-items-center rounded-md bg-brand text-[11px] font-black text-white">
            AI
          </span>
        ) : (
          <span className="grid h-6 w-6 place-items-center rounded-md bg-slate-200 text-[11px] font-bold text-slate-600">
            {author.slice(0, 1)}
          </span>
        )}
        <span className="text-sm font-bold">{author}</span>
        {isAi && (
          <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-white">
            자동답변
          </span>
        )}
        <span className="ml-auto text-xs text-muted">{createdAt}</span>
      </div>
      {children}
      <div className="mt-3 flex items-center gap-3 text-xs text-muted">
        <button className="hover:text-brand">♥ 도움돼요 {likes}</button>
        <button className="hover:text-brand">답글</button>
      </div>
    </div>
  );
}

export default function QnaPage() {
  const [questions, setQuestions] = useState<QnaQuestion[]>(qnaSeed);
  const [pendingAi, setPendingAi] = useState<Record<string, string>>({});
  const [expanded, setExpanded] = useState<string | null>(qnaSeed[0].id);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");
  const seq = useRef(0);
  const feedTop = useRef<HTMLDivElement>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    seq.current += 1;
    const id = `new-${seq.current}`;
    const newQ: QnaQuestion = {
      id,
      title: title.trim(),
      body: body.trim(),
      author: "나 (데모 사용자)",
      grade: "영업인",
      tags: tags
        .split(/[,\s]+/)
        .map((t) => t.replace(/^#/, "").trim())
        .filter(Boolean)
        .slice(0, 4),
      createdAt: "방금 전",
      answers: [],
    };

    setQuestions((prev) => [newQ, ...prev]);
    setExpanded(id);
    setPendingAi((prev) => ({ ...prev, [id]: pickAiAnswer(newQ.title, newQ.body) }));
    setTitle("");
    setBody("");
    setTags("");
    setTimeout(() => feedTop.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-black">질문답변 게시판</h1>
        <p className="mt-1 text-sm text-muted">
          질문을 올리면 <b className="text-brand-strong">세일즈봇 AI</b>가 1~2분 안에 먼저 답합니다.
          아래에서 직접 질문을 등록해 자동답변을 확인해 보세요.
        </p>
      </header>

      {/* 질문 작성 폼 */}
      <form
        onSubmit={submit}
        className="mb-8 rounded-2xl border border-border bg-surface p-5 shadow-sm"
      >
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-bold text-brand-strong">
            새 질문
          </span>
          <span className="text-xs text-muted">등록 즉시 AI가 답변을 작성합니다</span>
        </div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="질문 제목 — 예) 첫 미팅에서 결정권자를 못 만났을 때"
          className="mb-3 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          maxLength={80}
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="상황을 구체적으로 적을수록 AI 답변이 정확해집니다."
          rows={4}
          className="mb-3 w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          maxLength={600}
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="태그 (쉼표로 구분) 예) 가격협상, B2B"
            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 sm:flex-1"
          />
          <button
            type="submit"
            className="rounded-xl bg-brand px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-strong disabled:opacity-40"
            disabled={!title.trim() || !body.trim()}
          >
            질문 등록
          </button>
        </div>
      </form>

      {/* 질문 피드 */}
      <div ref={feedTop} className="space-y-4">
        {questions.map((q) => {
          const isOpen = expanded === q.id;
          const aiTarget = pendingAi[q.id];
          const answerCount = q.answers.length + (aiTarget ? 1 : 0);
          return (
            <article
              key={q.id}
              className={`rounded-2xl border bg-surface p-5 shadow-sm ${
                q.id.startsWith("new-") ? "animate-fade-up border-brand/40" : "border-border"
              }`}
            >
              <button
                onClick={() => setExpanded(isOpen ? null : q.id)}
                className="w-full text-left"
              >
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="font-bold text-brand">Q</span>
                  <span>{q.author}</span>
                  <GradeBadge grade={q.grade} />
                  <span className="ml-auto">{q.createdAt}</span>
                </div>
                <h2 className="mt-2 text-base font-bold text-foreground">{q.title}</h2>
                <p className="mt-1 line-clamp-2 text-sm text-muted">{q.body}</p>
                <div className="mt-3 flex items-center gap-2">
                  {q.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500"
                    >
                      #{t}
                    </span>
                  ))}
                  <span className="ml-auto text-xs font-semibold text-brand">
                    답변 {answerCount} {isOpen ? "▲" : "▼"}
                  </span>
                </div>
              </button>

              {isOpen && (
                <div className="mt-4 space-y-3 border-t border-border pt-4">
                  {aiTarget && (
                    <AnswerBlock author="세일즈봇 AI" isAi createdAt="방금 전" likes={0}>
                      <AiAnswer target={aiTarget} />
                    </AnswerBlock>
                  )}
                  {q.answers.map((a) => (
                    <AnswerBlock
                      key={a.id}
                      author={a.author}
                      isAi={a.isAi}
                      createdAt={a.createdAt}
                      likes={a.likes}
                    >
                      <p className="whitespace-pre-line text-sm leading-relaxed text-foreground">
                        {a.body}
                      </p>
                    </AnswerBlock>
                  ))}
                  {answerCount === 0 && (
                    <p className="text-sm text-muted">아직 답변이 없습니다.</p>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
