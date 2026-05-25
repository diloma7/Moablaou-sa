import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";
import { getTranslationsForLocale } from "@/lib/translations";

type TestimonialsProps = {
  locale: string;
};

export default function Testimonials({ locale }: TestimonialsProps) {
  const t = getTranslationsForLocale(locale, "testimonials");

  return (
    <section id="testimonials" className="bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item) => (
            <article
              key={item.company}
              className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-lg p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-4">
                {item.image && (
                  <div className="relative w-12 h-12 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="48px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                )}

                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {item.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {item.role}, {item.company}
                  </p>
                </div>
              </div>

              <p className="text-base leading-7 text-slate-800 dark:text-slate-200">
                “{item.quote}”
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
