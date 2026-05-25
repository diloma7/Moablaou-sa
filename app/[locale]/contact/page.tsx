import { getTranslationsForLocale } from "@/lib/translations";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  const t = getTranslationsForLocale(locale, "contact");

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <section className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-[#038839]">
              {t.title}
            </h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              {t.description}
            </p>
          </div>

          <div className="rounded-lg border border-[#E6F6EA] bg-[#F6FFF1] p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">
              {t.commercialTeam}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {t.commercialDescription}
            </p>
            <div className="mt-5 space-y-2 text-sm text-slate-700">
              <p>
                {t.emailLabel}:{" "}
                <a
                  className="font-medium text-[#038839]"
                  href="mailto:sales@moablaou.example"
                >
                  sales@moablaou.example
                </a>
              </p>
              <p>
                {t.phoneLabel}:{" "}
                <a className="font-medium text-[#038839]" href="tel:+15551234567">
                  +1 (555) 123-4567
                </a>
              </p>
            </div>
          </div>
        </div>

        <form className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">
            {t.formTitle}
          </h2>
          <input
            className="w-full rounded-md border border-gray-200 p-3"
            name="name"
            placeholder={t.namePlaceholder}
          />
          <input
            className="w-full rounded-md border border-gray-200 p-3"
            name="email"
            placeholder={t.emailPlaceholder}
            type="email"
          />
          <textarea
            className="min-h-36 w-full rounded-md border border-gray-200 p-3"
            name="message"
            placeholder={t.messagePlaceholder}
          />
          <button
            type="submit"
            className="rounded-md bg-[#038839] px-6 py-3 text-sm font-semibold text-white"
          >
            {t.submit}
          </button>
        </form>
      </section>
    </main>
  );
}
