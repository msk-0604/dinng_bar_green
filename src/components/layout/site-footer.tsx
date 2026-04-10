import Link from "next/link";
import { navItems, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-black/10 bg-[var(--charcoal)] pb-24 pt-12 text-[var(--paper)] md:pb-12">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-serif text-xl">自然とお肉 green</p>
          <p className="mt-3 text-sm text-white/75">{siteConfig.address}</p>
          <p className="mt-1 text-sm text-white/75">{siteConfig.businessHours}</p>
        </div>
        <div>
          <p className="text-sm tracking-[0.2em] text-white/70">NAVIGATION</p>
          <ul className="mt-3 space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm hover:text-[var(--gold)]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm tracking-[0.2em] text-white/70">RESERVE</p>
          <div className="mt-3 flex flex-col gap-3">
            <a href={`tel:${siteConfig.phone}`} className="btn btn-outline border-white/30 text-white">
              お電話でのお問い合わせ
            </a>
            <a
              href={siteConfig.reservationUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-solid bg-white text-[var(--charcoal)]"
            >
              ご予約はこちら
            </a>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-10 w-full max-w-6xl px-4 text-xs text-white/55 md:px-8">
        © {new Date().getFullYear()} 自然とお肉 green
      </p>
    </footer>
  );
}
