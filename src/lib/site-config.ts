export type SocialLinkKey = "instagram" | "youtube";

export type ContactMap = {
  email: string | null;
  whatsapp: string | null;
  telegram: string | null;
  instagram: string | null;
  youtube: string | null;
};

export type SiteConfig = {
  legalLastUpdated: string;
  publicLocation: string;
  legalBusinessName: string | null;
  businessAddress: string | null;
  privacyEmail: string | null;
  eligibility: string | null;
  jurisdiction: string | null;
  supportEmail: string | null;
  whatsapp: string | null;
  telegram: string | null;
  instagram: string | null;
  youtube: string | null;
  paymentProvider: string | null;
  pushProvider: string | null;
  hostingProvider: string | null;
  analyticsProvider: string | null;
  retention: string | null;
  appealContact: string | null;
  refundContact: string | null;
  socialLinks: Record<SocialLinkKey, string | null>;
  contact: ContactMap;
};

export const SITE_CONFIG: SiteConfig = {
  legalLastUpdated: "2026-12-11",
  publicLocation: "Tirwa Khas, Kannauj, Uttar Pradesh 209732, India",
  // TODO(owner): Confirm legal business identity and public contact details before launch.
  legalBusinessName: null,
  businessAddress: null,
  privacyEmail: "battlenix2025@gmail.com",
  eligibility: "18+ only",
  jurisdiction: "Indian law; courts at Kannauj, Uttar Pradesh, subject to applicable law",
  supportEmail: "battlenix2025@gmail.com",
  whatsapp: "https://whatsapp.com/channel/0029VbDyGYcCxoAuvQF9VI1r",
  telegram: null,
  instagram: "https://www.instagram.com/battlenix",
  youtube: "https://youtube.com/@battlenix-in",
  paymentProvider: "ZapUPI",
  pushProvider: "Firebase Cloud Messaging",
  hostingProvider: "Vercel (website) and AWS Lightsail (backend)",
  analyticsProvider: "No separate analytics or crash-reporting provider is configured",
  retention: "Account data is removed within 90 days after deletion, except legally required records",
  appealContact: null,
  refundContact: null,
  socialLinks: {
    instagram: "https://www.instagram.com/battlenix",
    youtube: "https://youtube.com/@battlenix-in",
  },
  contact: {
    email: "battlenix2025@gmail.com",
    whatsapp: "https://whatsapp.com/channel/0029VbDyGYcCxoAuvQF9VI1r",
    telegram: null,
    instagram: "https://www.instagram.com/battlenix",
    youtube: "https://youtube.com/@battlenix-in",
  },
};

export function getConfigValue(
  value: string | null,
  developmentFallback = "[TO BE CONFIRMED]",
  productionFallback = "not provided on this page",
) {
  if (value) {
    return value;
  }

  if (process.env.NODE_ENV === "production") {
    return productionFallback;
  }

  return developmentFallback;
}

export function formatDisplayDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}
