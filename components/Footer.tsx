import Link from "next/link";
import GoogleMap from "./GoogleMap";
import { getFooterTranslations, localizeHref } from "@/lib/translations";

type FooterProps = {
  locale: string;
};

export default function Footer({ locale }: FooterProps) {
  const t = getFooterTranslations(locale);

  return (
    <footer className="bg-[#01321f] text-[#EAF9F0] border-t border-[#02381f]">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        <div>
          <div className="text-lg font-semibold">Moablaou</div>
          <p className="text-sm text-[#cfe6d7] mt-2">{t.description}</p>
        </div>

        <div>
          <div className="font-semibold mb-2">{t.quickLinks}</div>
          <nav className="flex flex-col gap-2 text-sm">
            <Link
              href={localizeHref(locale, "/about")}
              className="text-[#cfe6d7] hover:text-[#F8D840]"
            >
              {t.links.about}
            </Link>
            <Link
              href={localizeHref(locale, "/products")}
              className="text-[#cfe6d7] hover:text-[#F8D840]"
            >
              {t.links.products}
            </Link>
            <Link
              href={localizeHref(locale, "/contact")}
              className="text-[#cfe6d7] hover:text-[#F8D840]"
            >
              {t.links.contact}
            </Link>
          </nav>
        </div>

        <div>
          <div className="font-semibold mb-2">{t.contact}</div>
          <p className="text-sm text-[#cfe6d7]">
            {t.emailLabel}: sales@moablaou.example
          </p>
          <p className="text-sm text-[#cfe6d7] mt-1">
            {t.phoneLabel}: +1 (555) 123-4567
          </p>
        </div>

        <div className="h-64">
          <div className="font-semibold mb-2 text-sm">{t.contact}</div>
          <GoogleMap address="Arrondissement 12, Avenue Père Joseph Wresinski, Ouaga 2000" />
        </div>
      </div>

      <div className="border-t border-[#02381f]">
        <div className="max-w-7xl mx-auto py-4 text-sm text-[#cfe6d7] text-center px-6">
          © {new Date().getFullYear()} Moablaou. {t.copyright}
        </div>
      </div>
    </footer>
  );
}
