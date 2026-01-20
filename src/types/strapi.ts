// Strapi API Response Types

export interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiData<T> {
  id: number;
  attributes: T;
}

// Content Types
export interface Page {
  title: string;
  slug: string;
  content: string;
  metaDescription?: string;
  featuredImage?: StrapiMedia;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface StrapiMedia {
  data: {
    id: number;
    attributes: {
      url: string;
      alternativeText?: string;
      width: number;
      height: number;
      formats?: {
        thumbnail?: MediaFormat;
        small?: MediaFormat;
        medium?: MediaFormat;
        large?: MediaFormat;
      };
    };
  } | null;
}

export interface MediaFormat {
  url: string;
  width: number;
  height: number;
}

export interface NavigationLink {
  id: number;
  label: string;
  url: string;
  order: number;
}

export interface Navigation {
  links: NavigationLink[];
}

export interface SiteSettings {
  siteName: string;
  logo?: StrapiMedia;
  footerText?: string;
}

// Action Card for homepage
export interface ActionCard {
  id: number;
  title: string;
  description?: string;
  icon: string;
  url: string;
  order: number;
}

// Contact Box for homepage
export interface ContactBox {
  id: number;
  title: string;
  line1?: string;
  line2?: string;
  icon: "clock" | "phone" | "email";
  order: number;
}

export interface HomePageContent {
  heroTitle: string;
  heroSubtitle: string;
  actionCards: ActionCard[];
  introTitle?: string;
  introText?: string;
  ctaButtonText?: string;
  ctaButtonUrl?: string;
  ctaSecondaryText?: string;
  ctaSecondaryUrl?: string;
  contactBoxes?: ContactBox[];
}

// FAQ/Accordion item for content pages
export interface AccordionItem {
  id: number;
  title: string;
  content: string;
  order: number;
}

export interface ContentPage extends Page {
  accordionItems?: AccordionItem[];
}
