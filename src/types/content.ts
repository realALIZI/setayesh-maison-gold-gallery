/* ==========================================================================
   SETAYESH MAISON — Strict TypeScript Schema for Zero-DB Admin Panel
   Matches public/data/site-content.json
   ========================================================================== */

export interface SiteMeta {
  pageTitle: string;
  metaDescription: string;
  brandNameFa: string;
  brandNameEn: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  side: "right" | "left";
}

export interface HeroContent {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  imageUrl: string;
  imageAlt: string;
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
}

export interface CurationContent {
  eyebrow: string;
  manifesto: string;
  imageUrl: string;
  imageAlt: string;
  captionFa: string;
  captionEn: string;
  pillars: PillarItem[];
}

export interface CategoryItem {
  id: string;
  label: string;
}

export interface PieceItem {
  id: string;
  refCode: string;
  name: string;
  categoryId: string;
  karat: string;
  weight: string;
  stone: string;
  description: string;
  imageUrl: string;
  featured: boolean;
  visible: boolean;
}

export interface CollectionsContent {
  eyebrow: string;
  title: string;
  categories: CategoryItem[];
  items: PieceItem[];
}

export interface ExperienceStep {
  index: string;
  latin: string;
  title: string;
  description: string;
}

export interface ExperienceContent {
  eyebrow: string;
  title: string;
  steps: ExperienceStep[];
}

export interface SocialChannel {
  label: string;
  handle: string;
  url: string;
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  description: string;
  address: string;
  workingHours: string;
  phone: string;
  phoneHref: string;
  whatsappNumber: string;
  mapUrl: string;
  locationLabel: string;
  locationCoords: string;
  socials: {
    instagram: SocialChannel;
    rubika: SocialChannel;
  };
}

export interface FooterContent {
  copyright: string;
  creditPrefix: string;
  creditBrand: string;
  creditUrl: string;
}

export interface SiteContent {
  meta: SiteMeta;
  navigation: NavItem[];
  hero: HeroContent;
  curation: CurationContent;
  collections: CollectionsContent;
  experience: ExperienceContent;
  contact: ContactContent;
  footer: FooterContent;
}
