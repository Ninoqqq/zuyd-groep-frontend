"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Navigation, SiteSettings } from "@/types/strapi";

interface HeaderProps {
  navigation: Navigation;
  siteSettings: SiteSettings;
}

export default function Header({ navigation, siteSettings }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Top navigation links (secondary)
  const topLinks = [
    { label: "Over ons", url: "/over-ons" },
    { label: "Privacy", url: "/privacy" },
    { label: "Dossier online", url: "/dossier" },
    { label: "Klacht indienen", url: "/klacht" },
    { label: "Vacature", url: "/vacature" },
    { label: "Contact", url: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top bar with secondary links */}
      <div className="hidden lg:block border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-end items-center h-10">
            <nav className="flex gap-6">
              {topLinks.map((link) => (
                <Link
                  key={link.url}
                  href={link.url}
                  className="text-sm text-gray-600 hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Main header with logo and search */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logowhite.png"
              alt={siteSettings.siteName}
              width={180}
              height={60}
              className="h-12 lg:h-16 w-auto"
              priority
            />
          </Link>

          {/* Search and buttons (desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Search bar */}
            <div className="relative">
              <input
                type="search"
                placeholder="Zoeken"
                className="w-48 xl:w-64 h-10 pl-4 pr-10 rounded-full border border-gray-300 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary"
                aria-label="Zoeken"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                  />
                </svg>
              </button>
            </div>

            {/* External link button */}
            <a
              href="https://zuyd-groep.nl"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary-dark transition-colors"
            >
              Naar zuyd-groep.nl
            </a>

            {/* Language/Flag */}
            <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200">
              <div className="h-full flex flex-col">
                <div className="flex-1 bg-red-600"></div>
                <div className="flex-1 bg-white"></div>
                <div className="flex-1 bg-blue-800"></div>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 text-gray-600 hover:text-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu openen"
          >
            {mobileMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Main navigation bar */}
      <nav className="hidden lg:block bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <ul className="flex justify-center gap-8 h-12">
            {navigation.links
              .sort((a, b) => a.order - b.order)
              .map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.url}
                    className="flex items-center h-full text-sm font-medium text-gray-700 hover:text-primary border-b-2 border-transparent hover:border-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-white z-40 overflow-y-auto">
          <div className="container mx-auto px-4 py-6">
            {/* Search bar mobile */}
            <div className="relative mb-6">
              <input
                type="search"
                placeholder="Zoeken"
                className="w-full h-12 pl-4 pr-12 rounded-full border border-gray-300 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                aria-label="Zoeken"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                  />
                </svg>
              </button>
            </div>

            {/* Main nav links */}
            <nav className="mb-8">
              <ul className="space-y-1">
                {navigation.links
                  .sort((a, b) => a.order - b.order)
                  .map((link) => (
                    <li key={link.id}>
                      <Link
                        href={link.url}
                        className="block py-3 px-4 text-gray-700 hover:bg-gray-50 hover:text-primary rounded-lg font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>

            {/* Secondary nav links */}
            <nav className="border-t border-gray-100 pt-6">
              <ul className="space-y-1">
                {topLinks.map((link) => (
                  <li key={link.url}>
                    <Link
                      href={link.url}
                      className="block py-2 px-4 text-sm text-gray-600 hover:text-primary"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* External link */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <a
                href="https://zuyd-groep.nl"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-primary text-white rounded-full text-center font-medium hover:bg-primary-dark transition-colors"
              >
                Naar zuyd-groep.nl
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
