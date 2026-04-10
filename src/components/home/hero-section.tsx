"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { heroCopyCandidates, siteConfig } from "@/lib/site";

export function HeroSection() {
  const heading = useMemo(() => heroCopyCandidates[0], []);
  const heroImageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      "[data-hero-content]",
      { autoAlpha: 0, y: 20 },
      { autoAlpha: 1, y: 0, duration: 0.9, ease: "power2.out" }
    );

    const move = () => {
      const y = window.scrollY * 0.1;
      if (!heroImageWrapRef.current) return;
      gsap.to(heroImageWrapRef.current, { y, duration: 0.4, ease: "none" });
    };
    window.addEventListener("scroll", move);
    return () => window.removeEventListener("scroll", move);
  }, []);

  return (
    <section className="relative isolate overflow-hidden">
      <div ref={heroImageWrapRef} className="absolute inset-0 -z-20">
        <Image
          src={siteConfig.heroImage}
          alt="名物の親子丼"
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-black/20 to-[var(--charcoal)]/70" />
      <div className="mx-auto flex min-h-[78vh] w-full max-w-6xl items-end px-4 pb-12 pt-28 md:min-h-[86vh] md:px-8 md:pb-20">
        <div data-hero-content className="max-w-xl text-white">
          <p className="text-xs tracking-[0.24em] text-white/80">SHINMACHI OSAKA</p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">{heading}</h1>
          <p className="mt-4 text-sm leading-relaxed text-white/90 md:text-base">
            四ツ橋・西大橋で、炭焼きと土鍋ごはんを気軽に。名物「死ぬ前に食べたいのは親子丼です。」を中心に、
            ちゃんと美味しい夜をお届けします。
          </p>
          <div className="mt-7 hidden flex-wrap gap-3 md:flex">
            <a href={`tel:${siteConfig.phone}`} className="btn btn-solid">
              電話で予約する
            </a>
            <a href="/menu" className="btn btn-outline border-white/40 text-white">
              メニューを見る
            </a>
            <a href="/access" className="btn btn-outline border-white/40 text-white">
              アクセスを見る
            </a>
          </div>
          <p className="mt-5 hidden rounded-full bg-white/20 px-3 py-1 text-xs md:inline-block">
            名物 親子丼 / 炭焼き / 土鍋ごはん
          </p>
        </div>
      </div>
    </section>
  );
}
