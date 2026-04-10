import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { getInstagramPosts } from "@/lib/instagram";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "アクセス",
  description: "自然とお肉 green の店舗情報とアクセス方法をご案内します。",
  alternates: { canonical: "/access" },
};

export default async function AccessPage() {
  const posts = await getInstagramPosts(3);

  return (
    <section className="section">
      <div className="mx-auto w-full max-w-4xl px-4 md:px-8">
        <SectionHeading overline="ACCESS" title="店舗情報・アクセス" />
        <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6">
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="font-medium">住所</dt>
              <dd className="mt-1 text-[var(--ink-600)]">{siteConfig.address}</dd>
            </div>
            <div>
              <dt className="font-medium">最寄駅</dt>
              <dd className="mt-1 text-[var(--ink-600)]">{siteConfig.stations.join(" / ")}</dd>
            </div>
            <div>
              <dt className="font-medium">営業時間</dt>
              <dd className="mt-1 text-[var(--ink-600)]">{siteConfig.businessHours}</dd>
            </div>
            <div>
              <dt className="font-medium">電話番号</dt>
              <dd className="mt-1 text-[var(--ink-600)]">{siteConfig.phoneDisplay}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`tel:${siteConfig.phone}`} className="btn btn-outline">
              お電話でのお問い合わせ
            </a>
            <a href={siteConfig.reservationUrl} target="_blank" rel="noreferrer" className="btn btn-solid">
              ご予約はこちら
            </a>
            <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
              Instagramを見る
            </a>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-black/10 bg-white">
          <iframe
            title="自然とお肉 green の地図"
            src={siteConfig.googleMapEmbedUrl}
            className="h-[300px] w-full md:h-[380px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-10">
          <SectionHeading overline="INSTAGRAM" title="最新投稿 3件" />
          <p className="mt-2 text-xs text-[var(--ink-500)]">※デモでは投稿内容をサンプル表示しています。</p>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {posts.map((post) => (
              <article key={post.id} className="rounded-2xl border border-black/10 bg-white p-4">
                <p className="text-xs text-[var(--ink-500)]">
                  {new Date(post.timestamp).toLocaleDateString("ja-JP")}
                </p>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--ink-600)]">{post.caption}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
