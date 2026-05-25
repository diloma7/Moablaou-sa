import { getTranslationsForLocale } from "@/lib/translations";

export type Category = {
  slug: string;
  name: string;
  description: string;
  tags: string[];
  icon?: string;
  featured?: boolean;
  recommendedFor?: string;
};

export type Product = {
  slug: string;
  category: string;
  name: string;
  description: string;
  images: string[];
  specs: Record<string, string>;
};

type CatalogMessages = {
  categories: Record<
    string,
    {
      name: string;
      description: string;
      tags: string[];
      recommendedFor?: string;
    }
  >;
  products: Record<
    string,
    {
      name: string;
      description: string;
      specs: Record<string, string>;
    }
  >;
};

const categoryRecords = [
  {
    slug: "eggs",
    icon: "🥚",
    featured: true,
  },
  {
    slug: "feed",
    icon: "🌾",
  },
  {
    slug: "fertilizer",
    icon: "🌱",
  },
];

const productRecords = [
  {
    slug: "large-eggs",
    category: "eggs",
    images: ["/collecte-calibrage.jpg", "/calibrating.jpg", "/centre-controle.jpg"],
  },
];

function getCatalogMessages(locale: string) {
  return getTranslationsForLocale(locale, "catalogData") as CatalogMessages;
}

export function getLocalizedCategories(locale: string): Category[] {
  const catalog = getCatalogMessages(locale);

  return categoryRecords.map((category) => {
    const translated = catalog.categories[category.slug];

    return {
      ...category,
      name: translated?.name ?? category.slug,
      description: translated?.description ?? "",
      tags: translated?.tags ?? [],
      recommendedFor: translated?.recommendedFor,
    };
  });
}

export function getLocalizedProducts(locale: string): Product[] {
  const catalog = getCatalogMessages(locale);

  return productRecords.map((product) => {
    const translated = catalog.products[product.slug];

    return {
      ...product,
      name: translated?.name ?? product.slug,
      description: translated?.description ?? "",
      specs: translated?.specs ?? {},
    };
  });
}

export const categories = getLocalizedCategories("en");
export const products = getLocalizedProducts("en");
