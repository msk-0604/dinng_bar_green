import { siteConfig } from "@/lib/site";

export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-[color:var(--paper)]/95 p-2 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-2xl grid-cols-3 gap-2">
        <a href={`tel:${siteConfig.phone}`} className="mobile-cta">
          電話する
        </a>
        <a href="/access" className="mobile-cta">
          アクセス
        </a>
        <a
          href={siteConfig.reservationUrl}
          target="_blank"
          rel="noreferrer"
          className="mobile-cta bg-[var(--green-700)] text-white"
        >
          予約する
        </a>
      </div>
    </div>
  );
}
