/**
 * Service content, transcribed from the DeeQuant brochure (pages 03–07).
 * Drives the tabbed Services section on the home page and the
 * /services/[slug] pages. Edit copy here; order = tab order.
 */

export type GlyphName =
  | "growth"
  | "clock"
  | "document"
  | "shield"
  | "education"
  | "home"
  | "briefcase"
  | "pie"
  | "target"
  | "monitor"
  | "bars"
  | "bank"
  | "rupee"
  | "handshake"
  | "users"
  | "stethoscope"
  | "building"
  | "sun"
  | "sliders"
  | "lock"
  | "scale"
  | "umbrella"
  | "globe"
  | "heart"
  | "coins"
  | "flag"
  | "report"
  | "star";

export type ServiceItem = { title: string; note?: string; icon: GlyphName };

export type Service = {
  slug: string;
  /** Tab / menu label. */
  label: string;
  /** Page title. */
  title: string;
  /** Short summary for cards, menus and meta descriptions. */
  summary: string;
  icon: GlyphName;
  /** Headline lines, e.g. "Right capital. Right structure. Right time." */
  tagline: string[];
  intro?: string[];
  /** Small keyword row under the intro. */
  keywords?: string[];
  primary: { heading: string; items: ServiceItem[] };
  secondary?: { heading: string; items: ServiceItem[] };
  /** Highlight band, e.g. the "150+ banks & NBFCs" panel. */
  highlight?: { title: string; body?: string; points?: string[] };
  audience?: { heading: string; groups: string[] };
  quote?: { text: string[]; sub?: string };
  pillars: { title: string; icon: GlyphName }[];
};

export const services: Service[] = [
  {
    slug: "wealth-management",
    label: "Wealth Management",
    title: "Wealth Management & Investments",
    summary:
      "A future-ready portfolio built through research, risk management and continuous monitoring.",
    icon: "growth",
    tagline: ["Strategic investments.", "Sustainable wealth."],
    intro: [
      "We help you build a future-ready portfolio through a comprehensive investment approach backed by research, risk management and continuous monitoring.",
    ],
    primary: {
      heading: "Our investment products",
      items: [
        { title: "AIF", note: "Alternate Investment Funds", icon: "growth" },
        { title: "PMS", note: "Portfolio Management Services", icon: "briefcase" },
        { title: "Mutual funds", note: "Diversified, goal-oriented, flexible", icon: "pie" },
        { title: "SIF", note: "Specialised Investment Fund", icon: "target" },
        { title: "Stock trading terminal", note: "Nuvama Wealth", icon: "monitor" },
        { title: "NCDs", note: "Non-convertible debentures", icon: "document" },
        { title: "Bonds", note: "High-rated bonds", icon: "bars" },
        { title: "Capital gain bonds", note: "Section 54EC", icon: "shield" },
        { title: "Corporate FDs", note: "Fixed deposits from rated companies", icon: "bank" },
        { title: "And more", note: "Tailored solutions", icon: "rupee" },
      ],
    },
    quote: {
      text: [
        "We select investments within a strategy.",
        "We don’t build a strategy around products.",
      ],
      sub: "Your goals. Your risk. Your time horizon. Our expertise.",
    },
    pillars: [
      { title: "Research driven", icon: "report" },
      { title: "Risk aware", icon: "shield" },
      { title: "Client focused", icon: "handshake" },
      { title: "Long-term perspective", icon: "bars" },
    ],
  },
  {
    slug: "fund-raising",
    label: "Fund Raising",
    title: "Fund Raising (Loans & Advances)",
    summary:
      "Business, professional and property-backed funding through our network of Banks and NBFCs.",
    icon: "handshake",
    tagline: ["Right capital.", "Right structure.", "Right time."],
    primary: {
      heading: "Products we deal with",
      items: [
        { title: "Working capital finance", icon: "coins" },
        { title: "MSME finance", note: "For micro, small and medium enterprises", icon: "briefcase" },
        { title: "Professional loans", note: "For doctors and professionals", icon: "stethoscope" },
        { title: "Loan against property", note: "Leverage your idle properties", icon: "home" },
        { title: "Loan against securities (LAS)", note: "Against mutual funds and shares", icon: "pie" },
        { title: "Home loans", icon: "home" },
        { title: "Unsecured funding", icon: "lock" },
        { title: "Project funding", note: "New or existing projects", icon: "building" },
        { title: "Government scheme funding", icon: "flag" },
        { title: "Commercial solar funding", icon: "sun" },
        { title: "Tailor-made schemes", icon: "sliders" },
        { title: "Tailored funding solutions", icon: "star" },
      ],
    },
    highlight: {
      title: "We partner with 150+ Banks & NBFCs",
      body: "for your funding requirements.",
      points: [
        "Better options",
        "Competitive rates",
        "Faster approvals",
        "Hassle-free process",
        "End-to-end support",
      ],
    },
    pillars: [
      { title: "Right solution", icon: "target" },
      { title: "Right cost", icon: "rupee" },
      { title: "Right time", icon: "clock" },
      { title: "Right growth", icon: "growth" },
    ],
  },
  {
    slug: "risk-management",
    label: "Risk Management",
    title: "Risk Management",
    summary:
      "Identify, measure, manage and mitigate risk across your financial life and business.",
    icon: "shield",
    tagline: ["Protect today.", "Prosper tomorrow."],
    intro: [
      "Risk is unavoidable. Loss is optional.",
      "At DeeQuant Wealth Catalysts, we help you identify, measure, manage and mitigate risks across your financial life and business so that you can focus on growth with confidence.",
    ],
    keywords: ["Comprehensive risk solutions for individuals, families and businesses"],
    primary: {
      heading: "Our risk management solutions",
      items: [
        {
          title: "Insurance planning",
          note: "Comprehensive life, health, critical illness, disability and general insurance solutions to protect you and your family.",
          icon: "shield",
        },
        {
          title: "Investment risk management",
          note: "Diversified portfolio strategies to manage market volatility and protect your wealth.",
          icon: "growth",
        },
        {
          title: "Credit risk management",
          note: "Thorough credit assessment and structuring for safe lending and borrowing.",
          icon: "rupee",
        },
        {
          title: "Business risk management",
          note: "Identify operational, financial, regulatory and strategic risks in your business.",
          icon: "briefcase",
        },
        {
          title: "Legal & compliance risk",
          note: "Ensure compliance with laws and regulations, minimising legal exposures.",
          icon: "scale",
        },
        {
          title: "Estate & succession planning",
          note: "Protect your legacy with effective estate planning and smooth wealth transfer strategies.",
          icon: "umbrella",
        },
      ],
    },
    pillars: [
      { title: "Expertise you can trust", icon: "shield" },
      { title: "Solutions tailored to your needs", icon: "handshake" },
      { title: "Partnerships that strengthen", icon: "users" },
      { title: "Focus on growth, we manage the risks", icon: "bars" },
    ],
  },
  {
    slug: "multi-family-office",
    label: "Multi Family Office",
    title: "Multi Family Office",
    summary:
      "One office for your family’s investments, tax, risk, succession and governance, across generations.",
    icon: "users",
    tagline: ["One office.", "Many families.", "Generations of wealth."],
    intro: ["We protect. We grow. We transfer. Your legacy, our responsibility."],
    primary: {
      heading: "Why families choose our Multi Family Office",
      items: [
        {
          title: "Family-centric approach",
          note: "Aligned with your family values, goals and vision.",
          icon: "users",
        },
        {
          title: "Integrated wealth management",
          note: "All investments, tax, estate, risk and succession managed together.",
          icon: "pie",
        },
        {
          title: "Wealth preservation & growth",
          note: "Strategies designed to protect today and grow for tomorrow.",
          icon: "shield",
        },
        {
          title: "Next-gen ready",
          note: "Grooming and involving the next generation for seamless transition.",
          icon: "education",
        },
        {
          title: "Independent & objective",
          note: "Unbiased advice with complete transparency and confidentiality.",
          icon: "globe",
        },
        {
          title: "Trusted advisors",
          note: "A dedicated team of experts acting as your extended family office.",
          icon: "handshake",
        },
      ],
    },
    secondary: {
      heading: "What we manage for you",
      items: [
        { title: "Investment management", icon: "rupee" },
        { title: "Tax planning", icon: "document" },
        { title: "Risk management", icon: "umbrella" },
        { title: "Estate & succession planning", icon: "home" },
        { title: "Family governance", icon: "bank" },
        { title: "Philanthropy advisory", icon: "heart" },
        { title: "Consolidated reporting", icon: "report" },
        { title: "Confidentiality & privacy", icon: "lock" },
      ],
    },
    quote: {
      text: ["We don’t just manage wealth.", "We steward legacies."],
      sub: "Dedicated. Discreet. Dependable. That’s the DeeQuant Multi Family Office.",
    },
    pillars: [
      { title: "Aligned with your goals", icon: "target" },
      { title: "Protecting today, securing tomorrow", icon: "shield" },
      { title: "Creating wealth, generating impact", icon: "bars" },
      { title: "Building legacies for generations", icon: "users" },
    ],
  },
  {
    slug: "virtual-cfo",
    label: "Virtual CFO",
    title: "Virtual CFO",
    summary:
      "A dedicated financial partner for your business, without the cost of a full-time CFO.",
    icon: "briefcase",
    tagline: ["More clarity.", "Better decisions.", "Stronger business."],
    intro: ["Your dedicated financial partner without the cost of a full-time CFO."],
    keywords: ["Strategic guidance", "Financial control", "Sustainable growth"],
    primary: {
      heading: "What we do as your Virtual CFO",
      items: [
        { title: "Financial planning & analysis", icon: "report" },
        { title: "Budgeting & cash flow management", icon: "document" },
        { title: "Profitability improvement & cost optimisation", icon: "growth" },
        { title: "Risk management", icon: "shield" },
        { title: "Working capital management", icon: "rupee" },
        { title: "MIS, reporting & dashboards", icon: "monitor" },
        { title: "Strategic advisory for business growth", icon: "users" },
      ],
    },
    secondary: {
      heading: "Benefits to your business",
      items: [
        { title: "Clear vision for growth", icon: "target" },
        { title: "Better cost control", icon: "rupee" },
        { title: "Improved profits & cash flow", icon: "bars" },
        { title: "Reduced risks, better decisions", icon: "shield" },
        { title: "Save time, focus on core business", icon: "clock" },
        { title: "Stronger financial health", icon: "heart" },
      ],
    },
    audience: {
      heading: "Who is this for?",
      groups: [
        "Business owners",
        "Startups",
        "SMEs",
        "Professionals",
        "Growing enterprises",
        "Family businesses",
        "NGOs",
      ],
    },
    quote: {
      text: ["We don’t just manage numbers.", "We drive performance."],
      sub: "Insightful guidance. Timely decisions. Stronger tomorrow.",
    },
    pillars: [
      { title: "Experienced finance experts", icon: "users" },
      { title: "Confidential & secure", icon: "shield" },
      { title: "Customised solutions", icon: "star" },
      { title: "Measurable results", icon: "bars" },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
