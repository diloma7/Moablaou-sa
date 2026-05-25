"use client";

import React from "react";
import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";
import { partnerships, partnerImages } from "@/lib/content";
import { getTranslationsForLocale } from "@/lib/translations";

type PartnersProps = {
  locale: string;
};

export default function Partners({ locale }: PartnersProps) {
  const t = getTranslationsForLocale(locale, "partners");
  const uniquePartnerImages = Array.from(new Set(partnerImages));

  const slides = uniquePartnerImages.map((src, i) => {
    const partner = partnerships[i];
    const alt = partner?.name ?? `${t.imageAlt} ${i + 1}`;

    return (
      <div
        key={`slide-${src}-${i}`}
        className="rounded-full overflow-hidden bg-white dark:bg-slate-900 min-w-40 mx-3 shadow-md flex items-center justify-center"
      >
        <div className="relative w-40 h-40">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 640px) 100px, (max-width: 1024px) 100px, 160px"
            style={{ objectFit: "scale-down", objectPosition: "center" }}
            priority={i < 2}
          />
        </div>
      </div>
    );
  });

  return (
    <section id="partners" className="bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <div className="mt-10">
          <MarqueeCarousel slides={slides} label={t.marqueeLabel} />
        </div>
      </div>
    </section>
  );
}

function MarqueeCarousel({
  slides,
  label,
  speed = 100,
}: {
  slides: React.ReactNode[];
  label: string;
  speed?: number;
}) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const setRef = React.useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = React.useState(0);
  const [singleWidth, setSingleWidth] = React.useState(0);

  React.useEffect(() => {
    const container = containerRef.current;
    const set = setRef.current;
    if (!container || !set) return;

    const update = () => {
      requestAnimationFrame(() => {
        setContainerWidth(container.clientWidth || 0);
        setSingleWidth(set.scrollWidth || 0);
      });
    };

    update();

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(update);
      ro.observe(container);
      ro.observe(set);
      Array.from(set.children).forEach((child) => ro.observe(child as Element));
      return () => ro.disconnect();
    }

    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [slides.length]);

  if (slides.length === 0) {
    return null;
  }

  const shouldAnimate = slides.length > 1 && singleWidth > containerWidth;
  const duration = shouldAnimate ? singleWidth / speed : 0;

  return (
    <div ref={containerRef} className="relative overflow-x-hidden">
      <div
        className={`flex items-center marquee-track ${
          shouldAnimate ? "" : "justify-center"
        }`}
        style={
          shouldAnimate
            ? { animation: `marquee ${duration}s linear infinite` }
            : undefined
        }
        aria-label={label}
      >
        <div ref={setRef} className="flex gap-4 items-center">
          {slides.map((slide, i) => (
            <div key={`p-${i}`} className="shrink-0">
              {slide}
            </div>
          ))}
        </div>

        {shouldAnimate && (
          <div className="flex gap-4 items-center" aria-hidden="true">
            {slides.map((slide, i) => (
              <div key={`p-dup-${i}`} className="shrink-0">
                {slide}
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .marquee-track { will-change: transform; }
        .marquee-track:hover { animation-play-state: paused; }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
