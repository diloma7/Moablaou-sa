import { Button } from "./ui/button";
import { getTranslationsForLocale } from "@/lib/translations";

type CTAProps = {
  locale: string;
};

export default function CTA({ locale }: CTAProps) {
  const t = getTranslationsForLocale(locale, "cta");

  return (
    <section className="max-w-7xl mx-auto px-6 py-16 bg-slate-900 text-white rounded-lg shadow-md text-center">
      <h2 className="text-2xl md:text-3xl font-semibold mb-3">
        {t.title}
      </h2>

      <p className="text-sm text-slate-200 mb-6 max-w-2xl mx-auto">
        {t.description}
      </p>

      <div className="flex justify-center gap-4 mt-2">
        <Button className="px-6 py-3 rounded-md" variant="default">
          {t.requestPricing}
        </Button>
        <Button className="px-6 py-3 rounded-md" variant="outline">
          {t.becomeDistributor}
        </Button>
      </div>
    </section>
  );
}
