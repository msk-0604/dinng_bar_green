import { createClient } from "microcms-js-sdk";
import { NewsItem } from "@/types/news";

const serviceDomain = process.env.MICROCMS_SERVICE_DOMAIN;
const apiKey = process.env.MICROCMS_API_KEY;

const client =
  serviceDomain && apiKey
    ? createClient({
        serviceDomain,
        apiKey,
      })
    : null;

const fallbackNews: NewsItem[] = [
  {
    id: "1",
    slug: "spring-donabe",
    title: "春の土鍋ごはん、はじめました",
    excerpt: "旬の山菜と炭焼き鶏を合わせた、季節限定の土鍋ごはんです。",
    body: "旬の山菜と炭焼き鶏を合わせた、季節限定の土鍋ごはんをご用意しました。ランチ・ディナーともにご提供しています。",
    publishedAt: "2026-04-01T09:00:00.000Z",
    category: "季節メニュー",
  },
  {
    id: "2",
    slug: "lunch-updated",
    title: "ランチ営業の時間を更新しました",
    excerpt: "平日のランチタイムを11:30-14:30に変更しました。",
    body: "平日のランチタイムを11:30-14:30に変更しました。名物親子丼もランチでご注文いただけます。",
    publishedAt: "2026-03-20T09:00:00.000Z",
    category: "営業情報",
  },
  {
    id: "3",
    slug: "private-party",
    title: "少人数での貸切相談を受付中",
    excerpt: "女子会や会食で使いやすい、少人数貸切の相談を承ります。",
    body: "女子会や会食で使いやすい、少人数貸切の相談を承ります。まずはお電話でお気軽にお問い合わせください。",
    publishedAt: "2026-03-08T09:00:00.000Z",
    category: "お知らせ",
  },
];

type MicroCmsNewsResponse = {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  body: string;
  category?: string;
  publishedAt: string;
};

export async function getNewsList(limit = 3): Promise<NewsItem[]> {
  if (!client) return fallbackNews.slice(0, limit);
  const response = await client.getList<MicroCmsNewsResponse>({
    endpoint: "news",
    queries: { limit, orders: "-publishedAt" },
  });
  return response.contents.map((item) => ({
    id: item.id,
    slug: item.slug,
    title: item.title,
    excerpt: item.excerpt ?? item.body.slice(0, 80),
    body: item.body,
    category: item.category,
    publishedAt: item.publishedAt,
  }));
}

export async function getNewsBySlug(slug: string): Promise<NewsItem | null> {
  const list = await getNewsList(50);
  return list.find((item) => item.slug === slug) ?? null;
}
