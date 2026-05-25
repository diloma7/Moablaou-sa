import Link from "next/link";
import { getLocalizedCategories } from "@/lib/products";
import { getTranslationsForLocale, localizeHref } from "@/lib/translations";

type ProductsProps = {
  locale: string;
};

export default function Products({ locale }: ProductsProps) {
  const t = getTranslationsForLocale(locale, "products");
  const categories = getLocalizedCategories(locale);

  return (
    <main className="max-w-7xl mx-auto px-6 py-20 space-y-12">
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-5xl text-[#038839] font-bold mb-4">
            {t.title}
          </h1>

          <p className="text-lg text-gray-600 mb-4">
            {t.description}
          </p>

          <p className="text-sm text-gray-500 mb-6">
            {t.subtitle}
          </p>

          <div className="flex gap-4">
            <a
              href="#categories"
              className="bg-[#038839] text-white px-6 py-3 rounded-md shadow-sm"
            >
              {t.browseCategories}
            </a>

            <Link
              href={localizeHref(locale, "/contact")}
              className="border px-6 py-3 rounded-md text-slate-700 hover:text-[#038839]"
            >
              {t.contactUs}
            </Link>
          </div>
        </div>

        <div className="bg-[#F6FFF1] border-b border-[#E6F6EA] shadow-sm p-6 rounded-xl space-y-3">
          <h3 className="font-semibold text-lg">{t.atAGlance}</h3>

          <p>
            {categories.length} {t.productCategories}
          </p>
          <p>{t.retailBulk}</p>
          <p>{t.distributionFocus}</p>
        </div>
      </section>

      <section className="grid md:grid-cols-4 gap-6 text-sm">
        {t.features.map((item, i) => (
          <div key={i} className="border p-4 rounded-lg text-center">
            {item}
          </div>
        ))}
      </section>

      <section id="categories">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl text-[#038839] font-bold">
            {t.categoriesTitle}
          </h2>
          <span className="text-sm text-gray-500">
            {categories.length} {t.available}
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={localizeHref(locale, `/products/${cat.slug}`)}
              className="border border-[#E6F6EA] shadow-sm  rounded-xl p-6 hover:shadow-md transition-shadow duration-150 flex flex-col justify-between h-full"
            >
              <div className="">
                <div className="text-3xl mb-3">{cat.icon}</div>

                <h3 className="text-xl font-semibold mb-2">{cat.name}</h3>

                <p className="text-gray-600 mb-4">{cat.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {cat.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs bg-[#F6FFF1] px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <span className="text-[#038839] font-medium">
                {t.exploreCategory} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 p-8 rounded-xl text-center">
        <h3 className="text-2xl font-semibold mb-3">
          {t.needHelpTitle}
        </h3>

        <p className="text-gray-600 mb-6">
          {t.needHelpDescription}
        </p>

        <Link
          href={localizeHref(locale, "/contact")}
          className="bg-[#038839] text-white px-6 py-3 rounded-md shadow-sm"
        >
          {t.talkToUs}
        </Link>
      </section>
    </main>
  );
}
