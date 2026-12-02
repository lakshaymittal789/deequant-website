import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { Value } from "@/components/ui";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Important regulatory and risk information about ${site.name}.`,
  alternates: { canonical: "/disclaimer" },
};

// DRAFT – review with legal before launch.
export default function DisclaimerPage() {
  const { compliance } = site;
  return (
    <LegalPage title="Disclaimer">
      <h2>Registration</h2>
      <p>
        {site.name} registration details: <Value>{compliance.registration}</Value>
      </p>
      <p>
        {/* TODO: confirm the firm's exact regulatory status (e.g. AMFI-registered mutual fund
            distributor and/or SEBI-registered investment adviser) and describe it here. */}
        <Value>[Describe regulatory status and the services it covers]</Value>
      </p>

      <h2>Market risk</h2>
      <p>
        <strong>{compliance.riskDisclaimer}</strong>
      </p>
      <p>
        The value of investments, and any income from them, can go down as well as up. You may get
        back less than you invest. There is no assurance or guarantee that any investment
        objective will be achieved.
      </p>

      <h2>Information on this website</h2>
      <p>
        The content on this website is for general information only. It does not take account of
        your personal circumstances and is not an offer, solicitation or recommendation to buy or
        sell any financial product. Please speak to us before making any investment decision.
      </p>
      <p>
        The portfolio dashboard and client plan shown on the home page are a sample for
        illustration only. The figures are not real, do not belong to any client, and do not
        represent past or future returns.
      </p>

      <h2>Insurance</h2>
      <p>
        Insurance is the subject matter of solicitation. Policy terms, conditions and exclusions
        are set by the insurer; please read the policy documents carefully before buying.
      </p>

      <h2>Tax</h2>
      <p>
        Tax benefits depend on your individual circumstances and on tax laws, which may change. Any
        tax information on this website is general in nature.
      </p>

      <h2>Third-party links</h2>
      <p>
        Links to other websites (for example, WhatsApp) are provided for convenience. We are not
        responsible for their content or privacy practices.
      </p>
    </LegalPage>
  );
}
