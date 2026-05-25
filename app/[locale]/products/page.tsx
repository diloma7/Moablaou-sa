import Products from "@/components/Products";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ProductsPage({ params }: Props) {
  const { locale } = await params;

  return (
    <main className="max-w-7xl mx-auto px-6 py-16 space-y-20">
      <Products locale={locale} />
    </main>
  );
}
