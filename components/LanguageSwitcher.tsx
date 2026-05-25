"use client";

import { useRouter, usePathname } from "next/navigation";
import { LanguagesIcon } from "lucide-react";
import { getTranslationsForLocale } from "@/lib/translations";

type LanguageSwitcherProps = {
  locale: string;
};

export default function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();
  const t = getTranslationsForLocale(locale, "language");

  const handleLanguageChange = (newLocale: string) => {
    const [, , ...segments] = pathname.split("/");
    const pathWithoutLocale = segments.join("/");

    router.push(
      pathWithoutLocale ? `/${newLocale}/${pathWithoutLocale}` : `/${newLocale}`,
    );
  };

  const otherLocale = locale === "en" ? "fr" : "en";
  const otherLabel = locale === "en" ? t.french : t.english;

  return (
    <button
      onClick={() => handleLanguageChange(otherLocale)}
      className="flex items-center gap-2 px-3 py-1 rounded-md text-sm font-medium transition-colors duration-150 hover:bg-white/20"
      title={`${t.switchTo} ${otherLabel}`}
      aria-label={`${t.switchTo} ${otherLabel}`}
    >
      <LanguagesIcon size={16} />
      <span>{otherLabel}</span>
    </button>
  );
}
