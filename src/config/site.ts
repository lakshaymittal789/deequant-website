/**
 * Single source of truth for business details and page copy.
 *
 * Anything wrapped in [square brackets] is a placeholder. It renders on the
 * site, highlighted, so it can't be missed. Replace every value marked TODO
 * before launch. Search the repo for "TODO" to find them all.
 */

export const site = {
  name: "DeeQuant Wealth Catalysts",
  shortName: "DeeQuant",
  tagline: "Wealth Catalysts",
  // One-line company summary (brochure cover), used in the footer.
  aboutLine:
    "Integrated wealth management, investment solutions, business finance and family office services for a secure and prosperous future.",
  description:
    "DeeQuant Wealth Catalysts offers integrated wealth management, investment solutions, business finance and family office services in Bathinda, guided personally by Dr. Sanjay Mittal, Chartered Wealth Manager® (USA) and former Regional Head at ICICI Bank.",

  // TODO: set NEXT_PUBLIC_SITE_URL to the production domain (used for
  // canonical URLs, sitemap, Open Graph and JSON-LD).
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  contact: {
    phoneDisplay: "81466 24667",
    phoneHref: "tel:+918146624667",
    phoneE164: "+918146624667",
    whatsappHref: "https://wa.me/918146624667",
    // Second number, from the business card in the brochure.
    phone2Display: "95920 00921",
    phone2Href: "tel:+919592000921",
    phone2E164: "+919592000921",
    email: "deequantwealth@gmail.com",
    // From the business card in the brochure.
    address: "SCF 95, First Floor, Model Town Phase II, Opp. SBI Zonal Office, Bathinda, Punjab 151001",
    addressParts: {
      street: "SCF 95, First Floor, Model Town Phase II, Opp. SBI Zonal Office",
      locality: "Bathinda",
      region: "Punjab",
      postalCode: "151001",
      country: "IN",
    },
  },

  compliance: {
    registration: "AMFI ARN 63720",
    riskDisclaimer:
      "Mutual fund investments are subject to market risks. Read all scheme-related documents carefully. Past performance is not indicative of future returns.",
    sampleDataNote:
      "Sample client view for illustration only. Figures are not real and do not represent returns.",
  },

  ceo: {
    name: "Dr. Sanjay Mittal",
    shortName: "Dr. Mittal",
    role: "Founder & CEO",
    qualifications: "Chartered Wealth Manager® (USA)",
    experience: "28+ years of banking & financial services experience",
    // Credentials list, from page 02 of the brochure.
    highlights: [
      "28+ years of banking & financial services experience",
      "Former Regional Head, ICICI Bank",
      "Expertise in wealth management, credit, risk, treasury & business finance",
      "Chartered Wealth Manager® (USA)",
      "Strong academic background and commitment to professional excellence",
    ],
    bio: [
      "A seasoned banker and financial expert with nearly three decades of experience in banking, credit, wealth management, risk and financial advisory. Dr. Mittal built his career at ICICI Bank, rising to Regional Head.",
      "He founded DeeQuant Wealth Catalysts to give every client the same disciplined, honest guidance that large private banks offer their biggest customers, with the personal attention of an advisor who knows your family.",
    ],
  },

  legal: {
    // TODO: name and contact of the grievance officer (DPDP Act, 2023).
    grievanceOfficer: "[Grievance officer name and contact]",
    // TODO: date the legal pages were last reviewed.
    lastUpdated: "[Last updated date]",
  },

  copyrightYear: 2026,
} as const;

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "How we work", href: "/#how" },
  { label: "Our CEO", href: "/#ceo" },
  { label: "Publications", href: "/#publications" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export const footerNav = [
  { label: "Services", href: "/#services" },
  { label: "Our CEO", href: "/#ceo" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Disclaimer", href: "/disclaimer" },
] as const;

export const steps = [
  {
    title: "Understand",
    body: "An initial conversation about your income, family, existing investments and what you want your money to do.",
  },
  {
    title: "Plan",
    body: "A written plan covering investments, insurance and tax, explained in plain language before anything is done.",
  },
  {
    title: "Invest",
    body: "We handle the paperwork and set everything up, so the plan starts working without delay.",
  },
  {
    title: "Review",
    body: "Regular reviews keep the plan in step with markets, tax rules and changes in your life.",
  },
] as const;

export const about = {
  // Copy from pages 01–02 of the brochure.
  tagline: ["One strategic partner.", "Infinite possibilities."],
  intro:
    "DeeQuant Wealth Catalysts is a boutique financial advisory and solutions company dedicated to helping individuals, families and businesses create, grow, protect and preserve their wealth.",
  body: "With deep expertise in investments, credit, risk management, family office and business finance, we bring together the right people, processes and platforms to deliver integrated and personalised solutions.",
  purpose:
    "To be our clients’ most trusted financial partner, empowering them to make better financial decisions and achieve their life and business goals.",
  motto: "Your wealth. Your business. Your legacy. Our commitment.",
  values: [
    { title: "Advice first", body: "We recommend only what fits your plan, and explain why." },
    {
      title: "Banking discipline",
      body: "Processes and risk checks shaped by years inside a leading bank.",
    },
    { title: "Always reachable", body: "A real person answers your call, not a ticket number." },
  ],
} as const;

export const books = [
  {
    title: "Sunshine for the Sunset",
    subtitle: "A Complete Retirement Planning Guide",
    topic: "Retirement planning",
    blurb:
      "A practical, step-by-step guide to planning a secure and comfortable retirement: how much you need, where to invest it, and how to make it last.",
    amazonHref: "https://www.amazon.in/dp/9362615223",
    cover: "bookSunshine",
  },
  {
    title: "The CIBIL Mirage",
    subtitle: "Dissecting the Myths of Credit Reporting",
    topic: "Credit & CIBIL",
    blurb:
      "A plain-language look at how credit scores really work in India, the myths around them, and how to build and protect a healthy CIBIL score.",
    amazonHref: "https://www.amazon.in/dp/B0F6D6S5ZZ",
    cover: "bookCibil",
  },
] as const;

export const preferredTimes = [
  { value: "morning", label: "Morning (9 am – 12 pm)" },
  { value: "afternoon", label: "Afternoon (12 – 4 pm)" },
  { value: "evening", label: "Evening (4 – 7 pm)" },
  { value: "anytime", label: "Any time" },
] as const;

/** True for values still set to a [bracketed placeholder]. */
export function isPlaceholder(value: string): boolean {
  return /^\[.*\]$/.test(value.trim());
}
