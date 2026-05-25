import Hero from "@/components/Hero";
import HomeOverview from "@/components/AboutOverView";
import Partners from "@/components/Partners";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale } = await params;

  return (
    <main>
      <Hero locale={locale} />
      <Stats locale={locale} />
      <HomeOverview locale={locale} />
      <Partners locale={locale} />
      <Testimonials locale={locale} />
    </main>
  );
}
