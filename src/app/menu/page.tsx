import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { courses, drinkCategories, foodCategories } from "@/lib/menu-data";

export const metadata: Metadata = {
  title: "メニュー",
  description: "自然とお肉 green の名物・おすすめメニューをご紹介します。",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <section className="section">
      <div className="mx-auto w-full max-w-5xl px-4 md:px-8">
        <SectionHeading
          overline="MENU"
          title="料理 / コース / ドリンク"
          description="価格は税込表記です。食べログ掲載情報をもとに構成しています。"
        />

        <div className="mt-8 flex flex-wrap gap-2">
          <a href="#food" className="btn btn-outline">
            料理
          </a>
          <a href="#course" className="btn btn-outline">
            コース
          </a>
          <a href="#drink" className="btn btn-outline">
            ドリンク
          </a>
        </div>

        <div id="food" className="mt-12 space-y-6">
          <h2 className="border-b border-black/10 pb-3 text-2xl font-semibold">料理</h2>
          {foodCategories.map((category) => (
            <section key={category.title} className="rounded-2xl border border-black/10 bg-white p-5 md:p-6">
              <h3 className="text-lg font-semibold">{category.title}</h3>
              <div className="mt-4 overflow-hidden rounded-xl border border-black/10">
                <table className="w-full text-sm">
                  <tbody>
                    {category.rows.map((row) => (
                      <tr key={`${category.title}-${row.name}`} className="border-b border-black/10 last:border-b-0">
                        <th className="bg-[var(--sand)]/55 p-3 text-left font-medium md:w-2/3">{row.name}</th>
                        <td className="p-3 text-right text-[var(--green-700)]">{row.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
          <p className="text-xs text-[var(--ink-500)]">※「ズッキーニ アンチョビマヨ」は食べログ掲載文に価格記載がないため、店舗確認表記としています。</p>
        </div>

        <div id="course" className="mt-14 space-y-6">
          <h2 className="border-b border-black/10 pb-3 text-2xl font-semibold">コース</h2>
          <section className="rounded-2xl border border-black/10 bg-white p-5 md:p-6">
            <div className="overflow-hidden rounded-xl border border-black/10">
              <table className="w-full text-sm">
                <tbody>
                  {courses.map((course) => (
                    <tr key={course.name} className="border-b border-black/10 last:border-b-0">
                      <th className="bg-[var(--sand)]/55 p-3 text-left font-medium md:w-2/3">{course.name}</th>
                      <td className="p-3 text-right text-[var(--green-700)]">{course.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div id="drink" className="mt-14 space-y-6">
          <h2 className="border-b border-black/10 pb-3 text-2xl font-semibold">ドリンク</h2>
          {drinkCategories.map((category) => (
            <section key={category.title} className="rounded-2xl border border-black/10 bg-white p-5 md:p-6">
              <h3 className="text-lg font-semibold">{category.title}</h3>
              <div className="mt-4 overflow-hidden rounded-xl border border-black/10">
                <table className="w-full text-sm">
                  <tbody>
                    {category.rows.map((row) => (
                      <tr key={`${category.title}-${row.name}`} className="border-b border-black/10 last:border-b-0">
                        <th className="bg-[var(--sand)]/55 p-3 text-left font-medium md:w-2/3">{row.name}</th>
                        <td className="p-3 text-right text-[var(--green-700)]">{row.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
          <p className="text-xs text-[var(--ink-500)]">※ドリンクは食べログ掲載のテキスト確認可能項目を記載。その他は店舗メニュー写真をご確認ください。</p>
        </div>
      </div>
    </section>
  );
}
