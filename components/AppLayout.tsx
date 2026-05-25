import Navbar from "./Navbar";
import Footer from "./Footer";

type AppLayoutProps = {
  children: React.ReactNode;
  locale: string;
};

export default function AppLayout({ children, locale }: AppLayoutProps) {
  return (
    <>
      <Navbar locale={locale} />
      {children}
      <Footer locale={locale} />
    </>
  );
}
