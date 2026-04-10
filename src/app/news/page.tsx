import type { Metadata } from "next";
import Link from "next/link";
import { getNewsList } from "@/lib/microcms";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "お知らせ",
  description: "自然とお肉 green の最新情報をお届けします。",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const news = await getNewsList(20);
  return (
    <section className="section">
      <div className="mx-auto w-full max-w-4xl px-4 md:px-8">
        <SectionHeading overline="NEWS" title="お知らせ一覧" />
        <div className="mt-8 grid gap-3">
          {news.map((item) => (
            <Link
              href={`/news/${item.slug}`}
              key={item.id}
              className="rounded-2xl border border-black/10 bg-white p-5 hover:border-[var(--green-700)]"
            >
              <p className="text-xs text-[var(--ink-500)]">
                {new Date(item.publishedAt).toLocaleDateString("ja-JP")}
              </p>
              <h2 className="mt-1 text-lg font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm text-[var(--ink-600)]">{item.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
