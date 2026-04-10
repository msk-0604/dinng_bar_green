import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "こだわり",
  description: "自然とお肉 green が大切にする炭火・土鍋・空間への想い。",
  alternates: { canonical: "/concept" },
};

export default function ConceptPage() {
  return (
    <section className="section">
      <div className="mx-auto w-full max-w-4xl px-4 md:px-8">
        <SectionHeading
          overline="CONCEPT"
          title="自然とお肉 green の想い"
          description="炭火の香り、土鍋の湯気、会話がほどける温度感。料理と空間の両方で、また来たくなる体験を届けます。"
        />
        <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6 text-sm leading-relaxed text-[var(--ink-600)] md:text-base">
          <p>
            greenが目指すのは、気取らずに上質を楽しめる場所です。炭焼きの火入れは素材ごとに細かく調整し、
            土鍋ごはんは炊き上がりの香りまで主役に。普段使いでも、少し大切な夜でも、自然体で心地よい時間を用意しています。
          </p>
        </div>
      </div>
    </section>
  );
}
