import Script from "next/script";
import { HeroSection } from "@/components/home/hero-section";
import { OpeningLoader } from "@/components/home/opening-loader";
import {
  AccessSection,
  ConceptSection,
  FaqSection,
  InteriorSection,
  NewsSection,
  SceneSection,
  SignatureSection,
  TrustSection,
} from "@/components/home/top-sections";
import { getNewsList } from "@/lib/microcms";
import { getInstagramPosts } from "@/lib/instagram";
import { siteConfig } from "@/lib/site";

export default async function Home() {
  const news = await getNewsList(3);
  const instagramPosts = await getInstagramPosts(3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.name,
    url: siteConfig.url,
    telephone: siteConfig.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressCountry: "JP",
    },
    image: [siteConfig.heroImage, siteConfig.interiorImage, siteConfig.wagyuImage],
    servesCuisine: ["居酒屋", "炭焼き", "和食"],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "ひとりでも入りやすいですか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "カウンター中心のため、お一人様のご利用も多く、気軽にお食事いただけます。",
        },
      },
      {
        "@type": "Question",
        name: "ランチとディナー、どちらも予約できますか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "どちらもお電話・予約ページから受付しています。混雑日程は早めのご予約がおすすめです。",
        },
      },
    ],
  };

  return (
    <>
      <Script
        id="restaurant-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Script
        id="faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <OpeningLoader />
      <HeroSection />
      <ConceptSection />
      <SignatureSection />
      <SceneSection />
      <InteriorSection />
      <TrustSection />
      <NewsSection news={news} />
      <FaqSection />
      <AccessSection posts={instagramPosts} />
    </>
  );
}
