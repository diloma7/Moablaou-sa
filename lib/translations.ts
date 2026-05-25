import enMessages from "@/messages/en.json";
import frMessages from "@/messages/fr.json";

const messages = {
  en: enMessages,
  fr: frMessages,
} as const;

export type Locale = keyof typeof messages;
export type Messages = typeof enMessages;
export type Namespace = keyof Messages;

export const defaultLocale: Locale = "fr";
export const supportedLocales = Object.keys(messages) as Locale[];

export function isLocale(locale: string | undefined): locale is Locale {
  return typeof locale === "string" && locale in messages;
}

export function getLocale(locale: string | undefined): Locale {
  return isLocale(locale) ? locale : defaultLocale;
}

export function getMessagesForLocale(locale: string | undefined): Messages {
  return messages[getLocale(locale)] as Messages;
}

export function getTranslationsForLocale<N extends Namespace>(
  locale: string | undefined,
  namespace: N,
): Messages[N] {
  return getMessagesForLocale(locale)[namespace];
}

export function getNavTranslations(locale: string) {
  return getTranslationsForLocale(locale, "nav");
}

export function getFooterTranslations(locale: string) {
  return getTranslationsForLocale(locale, "footer");
}

export function localizeHref(locale: string, path = "/") {
  if (
    path.startsWith("#") ||
    path.startsWith("mailto:") ||
    path.startsWith("tel:") ||
    path.startsWith("http://") ||
    path.startsWith("https://")
  ) {
    return path;
  }

  const resolvedLocale = getLocale(locale);
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return normalizedPath === "/"
    ? `/${resolvedLocale}`
    : `/${resolvedLocale}${normalizedPath}`;
}
