import { siteConfig } from "@/lib/site";

export type InstagramPost = {
  id: string;
  caption: string;
  permalink: string;
  timestamp: string;
};

const fallbackPosts: InstagramPost[] = [
  {
    id: "fallback-1",
    caption: "名物親子丼の湯気までごちそう。今日のおすすめを更新しました。",
    permalink: siteConfig.instagramUrl,
    timestamp: "2026-04-08T12:00:00.000Z",
  },
  {
    id: "fallback-2",
    caption: "木の温もりが心地よいカウンター。ディナーのご予約受付中です。",
    permalink: siteConfig.instagramUrl,
    timestamp: "2026-04-05T12:00:00.000Z",
  },
  {
    id: "fallback-3",
    caption: "炭焼き和牛の香りと余韻。ランチでも人気の一皿です。",
    permalink: siteConfig.instagramUrl,
    timestamp: "2026-04-02T12:00:00.000Z",
  },
];

type GraphMedia = {
  id: string;
  caption?: string;
  permalink: string;
  timestamp: string;
};

type GraphResponse = {
  data: GraphMedia[];
};

export async function getInstagramPosts(limit = 3): Promise<InstagramPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return fallbackPosts.slice(0, limit);

  try {
    const url = `https://graph.instagram.com/me/media?fields=id,caption,permalink,timestamp&access_token=${token}&limit=${limit}`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return fallbackPosts.slice(0, limit);
    const json = (await res.json()) as GraphResponse;
    return json.data.slice(0, limit).map((item) => ({
      id: item.id,
      caption: item.caption ?? "Instagram投稿をご覧ください。",
      permalink: item.permalink,
      timestamp: item.timestamp,
    }));
  } catch {
    return fallbackPosts.slice(0, limit);
  }
}
