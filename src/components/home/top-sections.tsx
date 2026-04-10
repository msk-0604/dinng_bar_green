import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { NewsItem } from "@/types/news";
import { InstagramPost } from "@/lib/instagram";
import { siteConfig } from "@/lib/site";

const specialties = [
  {
    title: "死ぬ前に食べたいのは親子丼です。",
    text: "炭火で香りをまとわせた鶏と、ふわとろ卵。ひと口目で記憶に残る一杯。",
    price: "2,398円",
    image: siteConfig.heroImage,
  },
  {
    title: "鶏の炭焼きおまかせ3種",
    text: "炭火で香ばしく焼き上げた鶏を、部位違いで3種盛りで。",
    price: "1,078円",
    image: siteConfig.wagyuImage,
  },
  {
    title: "黒毛和牛とごぼうの土鍋ご飯",
    text: "和牛の甘みとごぼうの香りを炊き立てで楽しむ、人気の土鍋ご飯。",
    price: "2,398円",
    image: siteConfig.interiorImage,
  },
];

export function ConceptSection() {
  return (
    <section className="section">
      <Reveal className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <SectionHeading
          overline="CONCEPT"
          title="炭焼きと土鍋ごはんを、もっと気軽に、もっと上質に。"
          description="自然とお肉 greenは、普段使いからデート、女子会、会食まで、どんな日にも寄り添う和モダン酒場。温かい空気感と、香りまで美味しい料理を大切にしています。"
        />
      </Reveal>
    </section>
  );
}

export function SignatureSection() {
  return (
    <section className="section bg-[var(--sand)]/55">
      <Reveal className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <SectionHeading
          overline="SIGNATURE"
          title="名物とおすすめ"
          description="からあげ、炭焼き、土鍋ごはん、和牛、鶏、魚、野菜。迷ったらまずはこの3品から。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {specialties.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative aspect-[4/3]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm font-medium text-[var(--green-700)]">{item.price}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-600)]">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/menu" className="btn btn-solid">
            メニューを見る
          </Link>
          <a href={siteConfig.reservationUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
            ご予約はこちら
          </a>
        </div>
      </Reveal>
    </section>
  );
}

const scenes = ["仕事終わりの一杯に", "大切な人との食事に", "女子会や少人数の集まりに", "ひとりでも心地よく"];

export function SceneSection() {
  return (
    <section className="section">
      <Reveal className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <SectionHeading overline="SCENES" title="こんな時に、greenへ。" />
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {scenes.map((scene) => (
            <div key={scene} className="rounded-2xl border border-black/10 bg-white p-5 text-sm md:text-base">
              {scene}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function InteriorSection() {
  return (
    <section className="section bg-[var(--paper)]">
      <Reveal className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 md:grid-cols-2 md:px-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src={siteConfig.interiorImage}
            alt="温かみのある店内カウンター"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <SectionHeading
            overline="SPACE"
            title="落ち着いて過ごせる、温かい空間。"
            description="木の質感とやわらかな灯りに包まれた店内。カウンター中心で、お一人様でも会話を楽しむ夜でも、心地よく過ごせます。"
          />
        </div>
      </Reveal>
    </section>
  );
}

export function NewsSection({ news }: { news: NewsItem[] }) {
  return (
    <section className="section bg-[var(--sand)]/55">
      <Reveal className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <div className="flex items-end justify-between">
          <SectionHeading overline="NEWS" title="お知らせ" />
          <Link href="/news" className="text-sm hover:text-[var(--green-700)]">
            一覧を見る
          </Link>
        </div>
        <div className="mt-6 grid gap-3">
          {news.map((item) => (
            <Link
              href={`/news/${item.slug}`}
              key={item.id}
              className="rounded-2xl border border-black/10 bg-white p-5 transition hover:border-[var(--green-700)]"
            >
              <p className="text-xs text-[var(--ink-500)]">
                {new Date(item.publishedAt).toLocaleDateString("ja-JP")}
              </p>
              <h3 className="mt-1 text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-[var(--ink-600)]">{item.excerpt}</p>
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function AccessSection({ posts }: { posts: InstagramPost[] }) {
  return (
    <section className="section" id="access">
      <Reveal className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <SectionHeading overline="ACCESS" title="店舗情報・アクセス" />
        <div className="mt-6 overflow-hidden rounded-2xl border border-black/10 bg-white">
          <table className="w-full text-sm">
            <tbody>
              <tr className="border-b border-black/10">
                <th className="w-1/3 bg-[var(--sand)] p-3 text-left font-medium">住所</th>
                <td className="p-3">{siteConfig.address}</td>
              </tr>
              <tr className="border-b border-black/10">
                <th className="bg-[var(--sand)] p-3 text-left font-medium">最寄駅</th>
                <td className="p-3">{siteConfig.stations.join(" / ")}</td>
              </tr>
              <tr className="border-b border-black/10">
                <th className="bg-[var(--sand)] p-3 text-left font-medium">営業時間</th>
                <td className="p-3">{siteConfig.businessHours}</td>
              </tr>
              <tr className="border-b border-black/10">
                <th className="bg-[var(--sand)] p-3 text-left font-medium">定休日</th>
                <td className="p-3">{siteConfig.holiday}</td>
              </tr>
              <tr>
                <th className="bg-[var(--sand)] p-3 text-left font-medium">電話番号</th>
                <td className="p-3">{siteConfig.phoneDisplay}</td>
              </tr>
            </tbody>
          </table>
        </div>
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
          <div className="flex items-end justify-between">
            <SectionHeading overline="INSTAGRAM" title="最新投稿" />
            <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="text-sm hover:text-[var(--green-700)]">
              Instagramを見る
            </a>
          </div>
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
      </Reveal>
    </section>
  );
}

const faqs = [
  {
    q: "ひとりでも入りやすいですか？",
    a: "カウンター中心のため、お一人様のご利用も多く、気軽にお食事いただけます。",
  },
  {
    q: "ランチとディナー、どちらも予約できますか？",
    a: "どちらもお電話・予約ページから受付しています。混雑日程は早めのご予約がおすすめです。",
  },
  {
    q: "会食や女子会での利用は可能ですか？",
    a: "少人数の会食・女子会でも使いやすい席構成です。ご要望は事前にご相談ください。",
  },
];

export function FaqSection() {
  return (
    <section className="section bg-[var(--sand)]/45">
      <Reveal className="mx-auto w-full max-w-4xl px-4 md:px-8">
        <SectionHeading
          overline="FAQ"
          title="はじめての方へ"
          description="来店前によくいただくご質問をまとめました。"
        />
        <div className="mt-8 space-y-3">
          {faqs.map((item) => (
            <details key={item.q} className="rounded-2xl border border-black/10 bg-white p-5">
              <summary className="cursor-pointer text-sm font-semibold md:text-base">{item.q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-600)]">{item.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

const trustPoints = ["四ツ橋・西大橋から徒歩圏内", "ランチ / ディナーどちらも利用しやすい", "公式サイトから情報を迷わず確認できる"];

export function TrustSection() {
  return (
    <section className="section">
      <Reveal className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <SectionHeading overline="RELIABILITY" title="迷わず使える、公式サイト品質。" />
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {trustPoints.map((point) => (
            <div key={point} className="rounded-2xl border border-black/10 bg-white p-5 text-sm">
              {point}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
