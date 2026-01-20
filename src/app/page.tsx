import Hero from "@/components/Hero";
import { getHomePageContent, defaultHomePageContent } from "@/lib/strapi";
import type { ContactBox } from "@/types/strapi";

// Revalidate every hour - page is statically generated
export const revalidate = 3600;

// Icon component for contact boxes
function ContactIcon({ icon }: { icon: string }) {
  const iconClass = "w-6 h-6 text-primary";

  switch (icon) {
    case "clock":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className={iconClass}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
          />
        </svg>
      );
    case "phone":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className={iconClass}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
          />
        </svg>
      );
    case "email":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className={iconClass}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
          />
        </svg>
      );
    default:
      return null;
  }
}

export default async function HomePage() {
  // Fetch homepage content from Strapi, with fallback to defaults
  const content = (await getHomePageContent()) || defaultHomePageContent;

  // Default contact boxes if not in Strapi
  const defaultContactBoxes: ContactBox[] = [
    {
      id: 1,
      title: "Openingstijden",
      line1: "Maandag t/m vrijdag",
      line2: "08:30 - 17:00 uur",
      icon: "clock",
      order: 1,
    },
    {
      id: 2,
      title: "Telefonisch bereikbaar",
      line1: "088 - 123 4567",
      line2: "Lokaal tarief",
      icon: "phone",
      order: 2,
    },
    {
      id: 3,
      title: "E-mail",
      line1: "info@zuyd-groep.nl",
      line2: "Reactie binnen 2 werkdagen",
      icon: "email",
      order: 3,
    },
  ];

  const contactBoxes = content.contactBoxes?.length
    ? content.contactBoxes
    : defaultContactBoxes;

  return (
    <>
      <Hero content={content} />

      {/* Additional sections below the hero */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl lg:text-3xl font-bold text-primary mb-6">
              {content.introTitle || "Wij helpen u graag"}
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              {content.introText ||
                "Heeft u een brief van ons ontvangen? Geen zorgen, wij begrijpen dat dit vervelend kan zijn. Op deze website vindt u alle informatie die u nodig heeft om uw zaak op te lossen. Of u nu direct wilt betalen, een betalingsregeling wilt treffen, of hulp nodig heeft - wij staan voor u klaar."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={content.ctaButtonUrl || "/betalen"}
                className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-dark transition-colors"
              >
                {content.ctaButtonText || "Direct betalen"}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-4 h-4 ml-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>
              <a
                href={content.ctaSecondaryUrl || "/contact"}
                className="inline-flex items-center px-6 py-3 border-2 border-primary text-primary rounded-full font-medium hover:bg-primary hover:text-white transition-colors"
              >
                {content.ctaSecondaryText || "Contact opnemen"}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Info boxes section */}
      <section className="py-12 lg:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {contactBoxes
              .sort((a, b) => a.order - b.order)
              .map((box) => (
                <div key={box.id} className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <ContactIcon icon={box.icon} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {box.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {box.line1}
                    {box.line2 && (
                      <>
                        <br />
                        {box.line2}
                      </>
                    )}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
