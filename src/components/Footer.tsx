import Link from "next/link";
import type { SiteSettings } from "@/types/strapi";

interface FooterProps {
  siteSettings: SiteSettings;
}

export default function Footer({ siteSettings }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: "Privacy", url: "/privacy" },
    { label: "Cookiebeleid", url: "/cookies" },
    { label: "Algemene voorwaarden", url: "/voorwaarden" },
    { label: "Contact", url: "/contact" },
  ];

  return (
    <footer className="bg-secondary text-white">
      <div className="container mx-auto px-4">
        {/* Main footer content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: About */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{siteSettings.siteName}</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              {siteSettings.footerText ||
                "Wij helpen u graag bij het oplossen van uw betalingsverplichtingen. Neem gerust contact met ons op."}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Snelle links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/brief-ontvangen"
                  className="text-gray-300 hover:text-white text-sm transition-colors"
                >
                  Brief ontvangen
                </Link>
              </li>
              <li>
                <Link
                  href="/betalen"
                  className="text-gray-300 hover:text-white text-sm transition-colors"
                >
                  Betalen
                </Link>
              </li>
              <li>
                <Link
                  href="/betalingsregeling"
                  className="text-gray-300 hover:text-white text-sm transition-colors"
                >
                  Betalingsregeling
                </Link>
              </li>
              <li>
                <Link
                  href="/hulp-bij-schulden"
                  className="text-gray-300 hover:text-white text-sm transition-colors"
                >
                  Hulp bij schulden
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Help */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Hulp nodig?</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/veelgestelde-vragen"
                  className="text-gray-300 hover:text-white text-sm transition-colors"
                >
                  Veelgestelde vragen
                </Link>
              </li>
              <li>
                <Link
                  href="/beslagvrije-voet"
                  className="text-gray-300 hover:text-white text-sm transition-colors"
                >
                  Beslagvrije voet
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-white text-sm transition-colors"
                >
                  Contact opnemen
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5 flex-shrink-0 mt-0.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                  />
                </svg>
                <span>088 - 123 4567</span>
              </li>
              <li className="flex items-start gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5 flex-shrink-0 mt-0.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                  />
                </svg>
                <span>info@zuyd-groep.nl</span>
              </li>
              <li className="flex items-start gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5 flex-shrink-0 mt-0.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <span>Ma - Vr: 08:30 - 17:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              &copy; {currentYear} {siteSettings.siteName}. Alle rechten voorbehouden.
            </p>
            <nav>
              <ul className="flex flex-wrap justify-center gap-6">
                {footerLinks.map((link) => (
                  <li key={link.url}>
                    <Link
                      href={link.url}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
