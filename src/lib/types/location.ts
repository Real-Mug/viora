/**
 * Location pages exist only for markets Viora Hosting genuinely serves. There is
 * deliberately no generator that fans a template out across every Canadian
 * city - each record must carry unique, locally useful content.
 */
import type { Province } from "./property";

export type ServiceArea = {
  slug: string;
  /** Display name: the city, or the province for a province hub. */
  city: string;
  province: Province;
  /**
   * "province" marks a province-wide hub page (e.g. /locations/ontario/). Hubs
   * are left out of the city lists around the site and link to the city pages
   * in that province instead. Defaults to "city".
   */
  scope?: "city" | "province";
  /**
   * Which managed homes the page shows. Defaults to homes whose locationSlug
   * is this page's slug.
   */
  propertyQuery?: { city?: string; province?: Province };
  /** Blog post slugs to list first under "Guides". */
  guides?: string[];
  /** True once the team has confirmed they actively take work in this market. */
  active: boolean;
  /** One sentence for the /locations index. */
  summary: string;
  /** Page intro paragraphs - must be specific to this market. */
  intro: string[];
  /**
   * What managing a home here involves. Shown first on the page, for cities
   * where the team runs a home. Must be specific to the market.
   */
  management?: {
    heading: string;
    intro: string[];
    points: { title: string; body: string }[];
  };
  /** Questions local owners ask. Same sourcing rules as localNotes. */
  faqs?: { question: string; answer: string }[];
  /** Date the page content last really changed (sitemap lastmod). */
  updatedAt?: string;
  /** Neighbourhoods or sub-regions covered. */
  areasServed: string[];
  /**
   * Genuinely local operating context: licensing regimes, seasonality, guest
   * mix. PLACEHOLDER entries must be replaced with verified local facts, and
   * regulatory notes must be checked against the current municipal bylaw.
   */
  localNotes: { title: string; body: string }[];
  /** Slugs of services emphasised in this market. */
  highlightedServices: string[];
  /** Page H1. Falls back to "Short-term rental management in {city}". */
  heading?: string;
  seoTitle: string;
  seoDescription: string;
  coordinates?: { lat: number; lng: number };
};
