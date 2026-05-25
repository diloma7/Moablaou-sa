"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { navRoutes } from "../lib/routes";
import { Button } from "./ui/button";
import LanguageSwitcher from "./LanguageSwitcher";
import { getNavTranslations, localizeHref } from "@/lib/translations";

type NavbarProps = {
  locale: string;
};

export default function Navbar({ locale }: NavbarProps) {
  const t = getNavTranslations(locale);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsMenuOpen(false);

  const isActive = (path: string): boolean => {
    const href = `/${locale}${path}`;
    // Check if the current pathname matches the link's href
    return pathname === href || (path === "/" && pathname === `/${locale}`);
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#F6FFF1] text-[#034f2f] border-b border-[#E6F6EA] shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 py-3 px-6">
        <Link href={`/${locale}`} className="flex items-center gap-3">
          <Image
            src="/logo-linkedin.png"
            alt="Moablaou logo"
            width={80}
            height={80}
            className="object-contain"
            style={{ width: "auto", height: "auto" }}
          />
          <span className="sr-only">Moablaou</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-6 items-center">
          {navRoutes.map((route) => {
            const href = `/${locale}${route.path}`;
            const active = isActive(route.path);

            return (
              <Link
                key={route.path}
                href={href}
                className={`relative px-3 py-1 transition-colors duration-150 rounded-md font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#038839]/35 focus-visible:ring-offset-2 ${
                  active
                    ? "text-[#038839] border-b-2 border-[#038839]"
                    : "text-[#034f2f] hover:text-[#038839]"
                }`}
              >
                {t[route.translationKey] || route.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} />
          {/* Desktop CTA Button */}
          <Button asChild variant="default" className="hidden md:inline-flex">
            <Link href={localizeHref(locale, "/contact")}>
              {t.distributorCta}
            </Link>
          </Button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-[#E6F6EA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#038839]/35"
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-[#E6F6EA] bg-[#F6FFF1]">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3">
            {navRoutes.map((route) => {
              const active = isActive(route.path);
              return (
                <Link
                  key={route.path}
                  href={`/${locale}${route.path}`}
                  onClick={closeMenu}
                  className={`px-3 py-2 rounded-md font-medium transition-colors ${
                    active
                      ? "bg-[#E6F6EA] text-[#038839] border-l-2 border-[#038839]"
                      : "text-[#034f2f] hover:bg-[#E6F6EA] hover:text-[#038839]"
                  }`}
                >
                  {t[route.translationKey] || route.name}
                </Link>
              );
            })}
            <Button
              asChild
              variant="default"
              className="w-full mt-2"
              onClick={closeMenu}
            >
              <Link href={localizeHref(locale, "/contact")}>
                {t.distributorCta}
              </Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
