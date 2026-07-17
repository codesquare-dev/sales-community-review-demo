export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-black">세일즈보드</p>
            <p className="mt-1 text-xs text-muted">
              영업인 커뮤니티 · 회사 리뷰 플랫폼 — 포트폴리오 데모
            </p>
          </div>
          <p className="text-xs text-muted">
            본 사이트는 기능 시연용 데모이며, 게시글·회사·리뷰는 모두 가상의 예시 데이터입니다.
          </p>
        </div>
      </div>
    </footer>
  );
}
