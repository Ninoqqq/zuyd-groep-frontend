// Strapi API Client
// This client handles all communication with the Strapi CMS backend
// Updated for Strapi v5 response format (no .attributes wrapper)

import type {
  Page,
  Navigation,
  SiteSettings,
  HomePageContent,
} from "@/types/strapi";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

// Strapi v5 response format
interface StrapiResponse<T> {
  data: T;
  meta?: object;
}

// Helper function to build headers
function getHeaders(): HeadersInit {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (STRAPI_API_TOKEN) {
    headers["Authorization"] = `Bearer ${STRAPI_API_TOKEN}`;
  }

  return headers;
}

// Helper function to build full URL for Strapi media
export function getStrapiMediaUrl(url: string | undefined): string {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  return `${STRAPI_URL}${url}`;
}

// Generic fetch function with error handling
// Uses Next.js caching with time-based revalidation for static generation
async function fetchFromStrapi<T>(endpoint: string): Promise<T | null> {
  try {
    const response = await fetch(`${STRAPI_URL}/api${endpoint}`, {
      headers: getHeaders(),
      next: { revalidate: 3600 }, // Cache for 1 hour, then revalidate in background
    });

    if (!response.ok) {
      console.error(`Strapi API error: ${response.status} ${response.statusText}`);
      return null;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch from Strapi:", error);
    return null;
  }
}

// Fetch all pages
export async function getPages(): Promise<Page[]> {
  const response = await fetchFromStrapi<StrapiResponse<Page[]>>("/pages?populate=*");

  if (!response?.data) return [];

  // Strapi v5: data is already flat, no .attributes
  return response.data;
}

// Fetch single page by slug
export async function getPageBySlug(slug: string): Promise<Page | null> {
  const response = await fetchFromStrapi<StrapiResponse<Page[]>>(
    `/pages?filters[slug][$eq]=${slug}&populate=*`
  );

  if (!response?.data?.[0]) return null;

  // Strapi v5: data is already flat, no .attributes
  return response.data[0];
}

// Fetch navigation
export async function getNavigation(): Promise<Navigation | null> {
  const response = await fetchFromStrapi<StrapiResponse<Navigation>>(
    "/navigation?populate=*"
  );

  if (!response?.data) return null;

  // Strapi v5: data is already flat, no .attributes
  return response.data;
}

// Fetch site settings
export async function getSiteSettings(): Promise<SiteSettings | null> {
  const response = await fetchFromStrapi<StrapiResponse<SiteSettings>>(
    "/site-setting?populate=*"
  );

  if (!response?.data) return null;

  // Strapi v5: data is already flat, no .attributes
  return response.data;
}

// Fetch homepage content
export async function getHomePageContent(): Promise<HomePageContent | null> {
  const response = await fetchFromStrapi<StrapiResponse<HomePageContent>>(
    "/home-page?populate=*"
  );

  if (!response?.data) return null;

  // Strapi v5: data is already flat, no .attributes
  return response.data;
}

// Default/fallback data for when Strapi is not connected
export const defaultNavigation: Navigation = {
  links: [
    { id: 1, label: "Brief ontvangen", url: "/brief-ontvangen", order: 1 },
    { id: 2, label: "Betalen", url: "/betalen", order: 2 },
    { id: 3, label: "Er is beslag gelegd", url: "/beslag-gelegd", order: 3 },
    { id: 4, label: "Hulp bij schulden", url: "/hulp-bij-schulden", order: 4 },
    { id: 5, label: "Beslagvrije voet", url: "/beslagvrije-voet", order: 5 },
    { id: 6, label: "Veelgestelde vragen", url: "/veelgestelde-vragen", order: 6 },
  ],
};

export const defaultSiteSettings: SiteSettings = {
  siteName: "Zuyd Groep",
  footerText: "Zuyd Groep - Overheidsincasso",
};

export const defaultHomePageContent: HomePageContent = {
  heroTitle: "Een betaalverzoek ontvangen?",
  heroSubtitle: "Samen lossen we het op!",
  actionCards: [
    {
      id: 1,
      title: "Een brief ontvangen",
      description: "Informatie over de brief die u heeft ontvangen",
      icon: "envelope",
      url: "/brief-ontvangen",
      order: 1,
    },
    {
      id: 2,
      title: "Een betalings-regeling aanvragen",
      description: "Vraag een betalingsregeling aan",
      icon: "calendar",
      url: "/betalingsregeling",
      order: 2,
    },
    {
      id: 3,
      title: "Direct eenvoudig betalen",
      description: "Betaal direct en eenvoudig online",
      icon: "credit-card",
      url: "/betalen",
      order: 3,
    },
    {
      id: 4,
      title: "Hulp bij schulden",
      description: "Wij helpen u graag verder",
      icon: "life-ring",
      url: "/hulp-bij-schulden",
      order: 4,
    },
    {
      id: 5,
      title: "Niet kunnen betalen",
      description: "Wat te doen als u niet kunt betalen",
      icon: "question",
      url: "/niet-kunnen-betalen",
      order: 5,
    },
    {
      id: 6,
      title: "Een vraag stellen",
      description: "Stel uw vraag aan ons",
      icon: "comments",
      url: "/contact",
      order: 6,
    },
  ],
};
