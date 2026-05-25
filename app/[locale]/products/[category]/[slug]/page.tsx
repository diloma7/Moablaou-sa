import { notFound } from "next/navigation";
import { getLocalizedProducts } from "@/lib/products";
import ProductGallery from "@/components/ProductGallery";
import ProductSpecs from "@/components/ProductSpecs";
import QuoteForm from "@/components/QuoteForm";
import { getTranslationsForLocale } from "@/lib/translations";

type Props = {
  params: Promise<{ locale: string; category: string; slug: string }>;
};

export default async function ProductPage({ params }: Props) {
  const { locale, category, slug } = await params;
  const products = getLocalizedProducts(locale);
  const t = getTranslationsForLocale(locale, "productPage");
  const specTranslations = getTranslationsForLocale(locale, "productSpecs");

  const product = products.find(
    (p) => p.slug === slug && p.category === category,
  );

  if (!product) return notFound();

  return (
    <main className="max-w-7xl mx-auto px-6 py-16 space-y-16">
      <section className="grid md:grid-cols-2 gap-10">
        <ProductGallery images={product.images} productName={product.name} />

        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

          <p className="text-gray-600 mb-6">{product.description}</p>

          <div className="bg-[#F6FFF1] p-4 rounded-lg mb-6 text-sm">
            {t.badge}
          </div>

          <a
            href="#quote"
            className="inline-flex bg-[#038839] text-white px-6 py-3 rounded-xl"
          >
            {t.requestQuote}
          </a>
        </div>
      </section>

      <section id="quote" className="grid md:grid-cols-2 gap-10">
        <ProductSpecs specs={product.specs} title={specTranslations.title} />
        <QuoteForm locale={locale} productName={product.name} />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">{t.detailsTitle}</h2>

        <p className="text-gray-600 max-w-3xl">{t.detailsDescription}</p>
      </section>

      <section className="bg-gray-50 p-8 rounded-xl text-center">
        <h3 className="text-xl font-semibold mb-2">{t.trustTitle}</h3>

        <p className="text-gray-600">{t.trustDescription}</p>
      </section>
    </main>
  );
}
