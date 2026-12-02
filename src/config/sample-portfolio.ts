/**
 * Illustrative data for the sample dashboard on the home page.
 * These figures are NOT real and must never be presented as returns.
 * The disclaimer in site.compliance.sampleDataNote is rendered beneath them.
 */

export type ChipTone = "green" | "blue" | "amber";

export const portfolio = {
  total: "₹ 4,82,36,500",
  managed: "₹ 3,15,80,000",
  elsewhere: "₹ 1,66,56,500",
  // Polyline points on a 600×200 viewBox.
  chartPoints:
    "0,178 25,170 50,160 75,158 100,150 125,142 150,146 175,140 200,144 225,136 250,138 275,128 300,120 325,104 350,96 375,104 400,92 425,88 450,90 475,84 500,98 520,94 545,74 565,58 585,44 600,40",
  ranges: ["1M", "6M", "1Y", "3Y", "5Y"],
  activeRange: "1Y",
  managedHoldings: [
    { name: "Equity mutual funds", note: "Long-term growth", value: "₹ 1,48,20,000" },
    { name: "Debt & hybrid funds", note: "Stability and income", value: "₹ 92,40,000" },
    { name: "Retirement corpus", note: "Target age 60", value: "₹ 54,60,000" },
    { name: "Child education fund", note: "Goal year 2034", value: "₹ 20,60,000" },
  ],
  elsewhereHoldings: [
    { name: "Bank fixed deposits", note: "Tracked for visibility", value: "₹ 1,10,00,000" },
    { name: "Direct stocks", note: "Demat account", value: "₹ 56,56,500" },
  ],
  quickActions: [
    { title: "Start a SIP", body: "Invest a fixed amount every month." },
    { title: "Consolidate", body: "Bring scattered folios into one plan." },
    { title: "Review cover", body: "Check life and health insurance gaps." },
  ],
};

export const familyPlan: { label: string; status: string; tone: ChipTone }[] = [
  { label: "Investments", status: "On track", tone: "green" },
  { label: "Tax saving", status: "On track", tone: "green" },
  { label: "Insurance", status: "On track", tone: "green" },
  { label: "Retirement", status: "On track", tone: "green" },
  { label: "Goals", status: "2 new goals added", tone: "blue" },
];

export const reviewMeeting = {
  when: "Saturday at 11:00 am",
  duration: "45 min with",
  agenda: [
    "What matters most to your family",
    "What can be invested now",
    "Where tax can be saved",
    "Next steps for the year",
  ],
};

export const familySecurity: { label: string; status: string; tone: ChipTone }[] = [
  { label: "Emergency fund", status: "12 months ready", tone: "green" },
  { label: "Nominations", status: "Updated", tone: "green" },
  { label: "Health cover", status: "Adequate", tone: "green" },
  { label: "Term life cover", status: "Review due", tone: "amber" },
  { label: "Will & succession", status: "In progress", tone: "blue" },
];
