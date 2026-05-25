import AboutOverView from "@/components/AboutOverView";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;

  return <AboutOverView locale={locale} />;
}
