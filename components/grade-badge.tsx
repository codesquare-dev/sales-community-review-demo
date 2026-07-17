import { GRADE_STYLE, type Grade } from "@/lib/mock";

export function GradeBadge({ grade }: { grade: Grade }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-bold ${GRADE_STYLE[grade]}`}
    >
      {grade}
    </span>
  );
}
