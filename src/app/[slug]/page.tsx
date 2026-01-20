import { notFound } from "next/navigation";
import { Accordion, AccordionItem } from "@/components/Accordion";
import { getPageBySlug, getPages } from "@/lib/strapi";

// Revalidate every hour - pages are statically generated at build time
// and refreshed in the background when the revalidation period expires
export const revalidate = 3600;

// Sample page content for demo (before Strapi is connected)
const samplePages: Record<
  string,
  {
    title: string;
    intro: string;
    accordionItems?: { title: string; content: string }[];
    content?: string;
  }
> = {
  "brief-ontvangen": {
    title: "Brief ontvangen",
    intro:
      "Heeft u een brief van Zuyd Groep ontvangen? Hieronder vindt u meer informatie over wat dit betekent en welke stappen u kunt nemen.",
    accordionItems: [
      {
        title: "Wat betekent deze brief?",
        content:
          "De brief die u heeft ontvangen is een aanmaning voor een openstaande vordering. Dit kan een onbetaalde bekeuring, strafvordering of gemeentelijke vordering betreffen. In de brief staat exact vermeld waar het om gaat en welk bedrag u nog moet betalen.",
      },
      {
        title: "Welke gegevens staan in de brief?",
        content:
          "In de brief vindt u: uw dossiernummer, het totaal openstaande bedrag, de oorspronkelijke vordering, eventuele kosten en rente, de betalingstermijn, en onze contactgegevens. Houd uw dossiernummer bij de hand wanneer u contact met ons opneemt.",
      },
      {
        title: "Wat kan ik nu doen?",
        content:
          "U heeft verschillende mogelijkheden: direct betalen via onze website, een betalingsregeling aanvragen als u niet in één keer kunt betalen, of contact met ons opnemen als u vragen heeft over de vordering.",
      },
      {
        title: "Ik ben het niet eens met de vordering",
        content:
          "Als u het niet eens bent met de vordering, neem dan zo snel mogelijk contact met ons op. Wij kunnen dan samen met u bekijken of de vordering correct is. Houd er rekening mee dat bezwaar maken de betalingsverplichting niet automatisch opschort.",
      },
    ],
  },
  betalen: {
    title: "Betalen",
    intro:
      "U kunt uw openstaande vordering op verschillende manieren betalen. Kies de methode die het beste bij u past.",
    accordionItems: [
      {
        title: "Online betalen",
        content:
          "De snelste manier om te betalen is via iDEAL op onze beveiligde betaalpagina. U heeft hiervoor uw dossiernummer nodig dat in uw brief staat vermeld. Na betaling ontvangt u direct een bevestiging.",
      },
      {
        title: "Betalen via overschrijving",
        content:
          "U kunt ook betalen door het bedrag over te maken naar ons rekeningnummer. Vermeld hierbij altijd uw dossiernummer zodat wij de betaling kunnen verwerken. Het kan enkele werkdagen duren voordat de betaling is verwerkt.",
      },
      {
        title: "Betalingsregeling",
        content:
          "Kunt u niet in één keer betalen? Dan kunt u een betalingsregeling aanvragen. Wij bekijken samen met u wat er mogelijk is. Houd er rekening mee dat bij een regeling kosten in rekening kunnen worden gebracht.",
      },
    ],
  },
  "beslag-gelegd": {
    title: "Er is beslag gelegd",
    intro:
      "De gerechtsdeurwaarder heeft aan u bekend gemaakt dat er beslag op uw loon, uitkering, inboedel, motorvoertuig of bankrekening is gelegd. Formeel gezegd heeft hij een exploot van executoriaal derdenbeslag overbetekend. U leest hier wat dit betekent en wat de vervolgstappen zijn.",
    accordionItems: [
      {
        title: "Beslagvrije voet",
        content:
          "Hoe hoog het bedrag is dat u zelf blijft ontvangen, vindt u op de pagina met de uitleg of berekening beslagvrije voet. Als u volledig inzicht geeft in uw leefsituatie en bronnen van inkomsten, kan dat tot een verhoging van de beslagvrije voet leiden. Indien u geen woonadres in Nederland heeft of wanneer u alleen een briefadres in Nederland heeft, dan geldt een andere berekening van de beslagvrije voet.",
      },
      {
        title: "Beslag op andere inkomsten",
        content:
          "Naast uw hoofdinkomen kan er ook beslag worden gelegd op andere inkomsten zoals toeslagen, vakantiegeld of een dertiende maand. Neem contact met ons op voor meer informatie over uw specifieke situatie.",
      },
      {
        title: "Beslag op uw inkomen",
        content:
          "Bij loonbeslag wordt een deel van uw salaris ingehouden door uw werkgever en rechtstreeks aan ons overgemaakt. U ontvangt zelf het deel dat overblijft na toepassing van de beslagvrije voet.",
      },
      {
        title: "Beslag op uw auto of ander motorvoertuig",
        content:
          "Bij beslag op uw voertuig kan dit in bepaalde gevallen worden verkocht om de schuld af te lossen. Neem direct contact met ons op om te bespreken welke mogelijkheden er zijn.",
      },
      {
        title: "Beslag op uw bankrekening",
        content:
          "Bij bankbeslag wordt het saldo op uw rekening (gedeeltelijk) bevroren. Ook hierbij geldt een beslagvrije voet. Neem contact op met uw bank en met ons voor meer informatie.",
      },
    ],
  },
  "hulp-bij-schulden": {
    title: "Hulp bij schulden",
    intro:
      "Om uw schulden op te lossen, is het van belang dat u een goed overzicht heeft van uw huidige situatie. Op de website van Schuldenwijzer kunt u snel en eenvoudig online inzicht krijgen van de beslagen op uw inkomsten.",
    content: `
      <h3 class="text-lg font-semibold text-primary mb-3">Schuldenwijzer</h3>
      <p class="mb-4">Via Schuldenwijzer krijgt u inzicht in alle beslagen die op uw inkomen liggen. Dit helpt u om overzicht te krijgen en de juiste stappen te zetten.</p>

      <h3 class="text-lg font-semibold text-primary mb-3">Hulp van de gemeente</h3>
      <p class="mb-4">Voor hulp bij uw schulden kunt u zich ook melden bij uw gemeente. De gemeente is verplicht om u te helpen met advies of een aanvraag voor schuldbemiddeling of schuldsanering. Zij hebben veel mogelijkheden en connecties met schuldhulpverleners en bewindvoerders.</p>

      <h3 class="text-lg font-semibold text-primary mb-3">Gratis hulp</h3>
      <p class="mb-4">Er zijn verschillende organisaties die gratis hulp bieden bij schulden:</p>
      <ul class="list-disc pl-5 mb-4 space-y-2">
        <li>Uw gemeente (schuldhulpverlening)</li>
        <li>Het Juridisch Loket</li>
        <li>Sociaal raadslieden</li>
        <li>Schuldhulpmaatje</li>
      </ul>
    `,
  },
  "beslagvrije-voet": {
    title: "Beslagvrije voet",
    intro:
      "De beslagvrije voet is het deel van uw inkomen waar geen beslag op mag worden gelegd. Dit bedrag heeft u nodig om in uw levensonderhoud te voorzien.",
    accordionItems: [
      {
        title: "Wat is de beslagvrije voet?",
        content:
          "De beslagvrije voet is een wettelijk vastgesteld minimumbedrag dat u maandelijks overhoudt bij beslag op uw inkomen. Dit bedrag is bedoeld om uw vaste lasten en basisbehoeften te kunnen betalen.",
      },
      {
        title: "Hoe wordt de beslagvrije voet berekend?",
        content:
          "De beslagvrije voet wordt berekend op basis van uw persoonlijke situatie: uw leeftijd, woonsituatie, gezinssamenstelling en eventuele toeslagen. De berekening is vastgelegd in de wet.",
      },
      {
        title: "Mijn beslagvrije voet klopt niet",
        content:
          "Als u denkt dat uw beslagvrije voet niet correct is berekend, neem dan contact met ons op. Wij kunnen dan samen met u de berekening doorlopen en indien nodig aanpassen.",
      },
    ],
  },
  "veelgestelde-vragen": {
    title: "Veelgestelde vragen",
    intro:
      "Hieronder vindt u antwoorden op de meest gestelde vragen. Staat uw vraag er niet bij? Neem dan contact met ons op.",
    accordionItems: [
      {
        title: "Hoe kan ik contact opnemen?",
        content:
          "U kunt ons bereiken via telefoon (088 - 123 4567), e-mail (info@zuyd-groep.nl) of door het contactformulier op onze website in te vullen. Wij zijn bereikbaar van maandag t/m vrijdag van 08:30 tot 17:00 uur.",
      },
      {
        title: "Waar vind ik mijn dossiernummer?",
        content:
          "Uw dossiernummer staat vermeld in de brief die u van ons heeft ontvangen. Het staat meestal bovenaan de brief bij 'Ons kenmerk' of 'Dossiernummer'.",
      },
      {
        title: "Kan ik een betalingsregeling treffen?",
        content:
          "Ja, in veel gevallen is het mogelijk om een betalingsregeling te treffen. Neem contact met ons op om de mogelijkheden te bespreken. Houd er rekening mee dat bij een regeling kosten in rekening kunnen worden gebracht.",
      },
      {
        title: "Wat gebeurt er als ik niet betaal?",
        content:
          "Als u niet betaalt, kunnen er extra kosten bij komen en kunnen verdere incassomaatregelen worden genomen, zoals beslag op uw inkomen of bezittingen. Neem daarom zo snel mogelijk contact met ons op als u niet kunt betalen.",
      },
      {
        title: "Ik heb al betaald, maar krijg nog steeds brieven",
        content:
          "Het kan enkele werkdagen duren voordat uw betaling is verwerkt. Als u na een week nog steeds brieven ontvangt, neem dan contact met ons op met uw betaalbewijs.",
      },
    ],
  },
  contact: {
    title: "Contact",
    intro: "Heeft u vragen of wilt u contact met ons opnemen? Dat kan op verschillende manieren.",
    content: `
      <div class="grid md:grid-cols-2 gap-8 mt-8">
        <div>
          <h3 class="text-lg font-semibold text-primary mb-4">Contactgegevens</h3>
          <ul class="space-y-3 text-gray-600">
            <li class="flex items-start gap-3">
              <strong>Telefoon:</strong> 088 - 123 4567
            </li>
            <li class="flex items-start gap-3">
              <strong>E-mail:</strong> info@zuyd-groep.nl
            </li>
            <li class="flex items-start gap-3">
              <strong>Openingstijden:</strong> Ma - Vr: 08:30 - 17:00 uur
            </li>
          </ul>
        </div>
        <div>
          <h3 class="text-lg font-semibold text-primary mb-4">Bezoekadres</h3>
          <address class="text-gray-600 not-italic">
            Zuyd Groep<br/>
            Voorbeeldstraat 123<br/>
            1234 AB Maastricht
          </address>
        </div>
      </div>

      <div class="mt-8 p-6 bg-gray-50 rounded-xl">
        <h3 class="text-lg font-semibold text-primary mb-4">Tip: Houd uw dossiernummer bij de hand</h3>
        <p class="text-gray-600">Als u contact met ons opneemt, zorg dan dat u uw dossiernummer bij de hand heeft. Dit staat in de brief die u van ons heeft ontvangen. Zo kunnen wij u sneller helpen.</p>
      </div>
    `,
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;

  // Try to fetch from Strapi first
  const strapiPage = await getPageBySlug(slug);

  // Fall back to sample content if Strapi is not connected
  const pageData = strapiPage
    ? { title: strapiPage.title, intro: strapiPage.content, content: strapiPage.content }
    : samplePages[slug];

  if (!pageData) {
    notFound();
  }

  const sampleContent = samplePages[slug];

  return (
    <div className="py-8 lg:py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Page title */}
          <h1 className="text-3xl lg:text-4xl font-bold text-primary mb-6">{pageData.title}</h1>

          {/* Intro text */}
          <div className="border-b border-gray-200 pb-6 mb-6">
            <p className="text-gray-600 leading-relaxed">{pageData.intro}</p>
          </div>

          {/* Accordion items if available */}
          {sampleContent?.accordionItems && sampleContent.accordionItems.length > 0 && (
            <Accordion>
              {sampleContent.accordionItems.map((item, index) => (
                <AccordionItem key={index} title={item.title} defaultOpen={index === 0}>
                  <p className="leading-relaxed">{item.content}</p>
                </AccordionItem>
              ))}
            </Accordion>
          )}

          {/* Rich content if available */}
          {sampleContent?.content && (
            <div
              className="prose prose-gray max-w-none"
              dangerouslySetInnerHTML={{ __html: sampleContent.content }}
            />
          )}

          {/* Call to action */}
          <div className="mt-12 p-6 bg-hero-gradient rounded-xl">
            <h3 className="text-lg font-semibold text-primary mb-3">Nog vragen?</h3>
            <p className="text-gray-600 mb-4">
              Heeft u nog vragen of wilt u meer informatie? Neem gerust contact met ons op.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/contact"
                className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary-dark transition-colors"
              >
                Contact opnemen
              </a>
              <a
                href="/veelgestelde-vragen"
                className="inline-flex items-center px-4 py-2 border border-primary text-primary rounded-full text-sm font-medium hover:bg-primary hover:text-white transition-colors"
              >
                Veelgestelde vragen
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Generate static params for known pages
export async function generateStaticParams() {
  // Try to get pages from Strapi
  const pages = await getPages();

  if (pages.length > 0) {
    return pages.map((page) => ({
      slug: page.slug,
    }));
  }

  // Fall back to sample pages
  return Object.keys(samplePages).map((slug) => ({
    slug,
  }));
}
