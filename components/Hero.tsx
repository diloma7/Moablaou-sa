import Link from "next/link";
import HeroCarousel from "./HeroCarousel";
import { Button } from "./ui/button";
import { getTranslationsForLocale, localizeHref } from "@/lib/translations";

type HeroProps = {
  locale: string;
};

export default function Hero({ locale }: HeroProps) {
  const t = getTranslationsForLocale(locale, "hero");
  const images = [
    "/calibrating.jpg",
    "/centre-controle.jpg",
    "/chickens-eating.jpg",
    "/chicks.jpg",
    "/collecte-calibrage.jpg",
    "/batiment-p3-p.jpg",
  ];

  return (
    <section className="relative overflow-hidden pb-12 pt-12 sm:pt-16 text-white">
      <HeroCarousel images={images} interval={7000} transition={1200} />
      <div className="absolute inset-0 bg-black/60 z-10" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-9">
            <span className="inline-flex rounded-full border border-amber-400/30 bg-amber-300/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-amber-200">
              {t.badge}
            </span>

            <div className="space-y-4">
              <h1 className="max-w-4xl text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">
                {t.title}
              </h1>
              <p className="max-w-2xl text-lg text-slate-200">
                {t.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                variant="default"
                className="rounded-md px-5 py-2 text-sm font-semibold"
              >
                <Link href={localizeHref(locale, "/about")}>
                  {t.exploreBusiness}
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="rounded-md px-5 py-2 text-sm font-semibold"
              >
                <a href="#partners">{t.viewPartners}</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
