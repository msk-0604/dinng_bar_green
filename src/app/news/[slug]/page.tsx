import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNewsBySlug, getNewsList } from "@/lib/microcms";

type NewsDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const list = await getNewsList(20);
  return list.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: NewsDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getNewsBySlug(slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.excerpt,
    alternates: { canonical: `/news/${item.slug}` },
  };
}

export default async function NewsDetailPage({ params }: NewsDetailProps) {
  const { slug } = await params;
  const item = await getNewsBySlug(slug);
  if (!item) notFound();

  return (
    <article className="section">
      <div className="mx-auto w-full max-w-3xl px-4 md:px-8">
        <p className="text-xs text-[var(--ink-500)]">
          {new Date(item.publishedAt).toLocaleDateString("ja-JP")}
        </p>
        <h1 className="mt-2 text-3xl font-semibold">{item.title}</h1>
        <p className="mt-6 whitespace-pre-wrap leading-relaxed text-[var(--ink-600)]">{item.body}</p>
      </div>
    </article>
  );
}
