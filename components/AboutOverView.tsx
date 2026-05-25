import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { getTranslationsForLocale, localizeHref } from "@/lib/translations";

type AboutOverViewProps = {
  locale: string;
};

export default function AboutOverView({ locale }: AboutOverViewProps) {
  const t = getTranslationsForLocale(locale, "about");

  return (
    <>
      <section className="bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <SectionHeader
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              {t.cards.map((n) => (
                <article
                  key={n.title}
                  className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-lg p-6 shadow-sm"
                >
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {n.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-7">
                    {n.description}
                  </p>
                </article>
              ))}
            </div>

            <aside className="space-y-6">
              <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-lg p-6 shadow-sm">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t.operationalTimeline}
                </h4>
                <ol className="mt-4 space-y-4">
                  {t.timeline.map((item) => (
                    <li key={item.year} className="flex gap-4">
                      <div className="shrink-0">
                        <div className="text-[#038839] font-semibold">
                          {item.year}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                          {item.title}
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-lg p-6 shadow-sm">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t.contactTeamTitle}
                </h4>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {t.contactTeamDescription}
                </p>
                <div className="mt-4">
                  <Button asChild variant="default" className="w-full">
                    <Link href={localizeHref(locale, "/contact")}>
                      {t.contactTeamCta}
                    </Link>
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
