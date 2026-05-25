import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getLocalizedCategories,
  getLocalizedProducts,
} from "@/lib/products";
import { getTranslationsForLocale, localizeHref } from "@/lib/translations";

type Props = {
  params: Promise<{ locale: string; category: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { locale, category } = await params;
  const t = getTranslationsForLocale(locale, "categoryPage");
  const categories = getLocalizedCategories(locale);
  const products = getLocalizedProducts(locale);

  const categoryData = categories.find((c) => c.slug === category);

  if (!categoryData) return notFound();

  const filteredProducts = products.filter((p) => p.category === category);

  return (
    <main className="max-w-7xl mx-auto px-6 py-16 space-y-20">
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-5xl font-bold mb-4">{categoryData.name}</h1>

          <p className="text-lg text-gray-600 mb-4">
            {categoryData.description}
          </p>

          <p className="text-sm text-gray-500 mb-6">
            {t.designedFor.replace("{tags}", categoryData.tags.join(", "))}
          </p>

          <div className="flex gap-4">
            <a
              href="#products"
              className="bg-[#038839] text-white px-6 py-3 rounded-xl"
            >
              {t.browseProducts}
            </a>

            <Link
              href={localizeHref(locale, "/contact")}
              className="border px-6 py-3 rounded-xl"
            >
              {t.talkToSales}
            </Link>
          </div>
        </div>

        <div className="bg-[#F6FFF1] p-6 rounded-xl space-y-3">
          <h3 className="font-semibold text-lg">{t.categoryOverview}</h3>

          <p>
            {t.productsCount.replace(
              "{count}",
              String(filteredProducts.length),
            )}
          </p>
          <p>{categoryData.tags.join(" • ")}</p>
          <p>{t.bulkRetailReady}</p>
        </div>
      </section>

      <section className="grid md:grid-cols-4 gap-6 text-sm">
        {t.features.map((item, i) => (
          <div key={i} className="border p-4 rounded-lg text-center">
            {item}
          </div>
        ))}
      </section>

      <section id="products">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">{t.availableProducts}</h2>

          <span className="text-sm text-gray-500">
            {filteredProducts.length} {t.items}
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Link
              key={product.slug}
              href={localizeHref(
                locale,
                `/products/${category}/${product.slug}`,
              )}
              className="border rounded-xl p-6 hover:shadow-lg transition flex flex-col justify-between h-full"
            >
              <div>
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>

                <p className="text-gray-600 mb-4">{product.description}</p>

                <div className="text-sm text-gray-500 space-y-1 mb-4">
                  {Object.entries(product.specs)
                    .slice(0, 2)
                    .map(([key, value]) => (
                      <p key={key}>
                        • {key}: {value}
                      </p>
                    ))}
                </div>
              </div>

              <span className="text-[#038839] font-medium">
                {t.viewDetails} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 p-8 rounded-xl text-center">
        <h3 className="text-2xl font-semibold mb-3">{t.notSureTitle}</h3>

        <p className="text-gray-600 mb-6">{t.notSureDescription}</p>

        <Link
          href={localizeHref(locale, "/contact")}
          className="bg-[#038839] text-white px-6 py-3 rounded-xl"
        >
          {t.expertGuidance}
        </Link>
      </section>
    </main>
  );
}
