import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { Value } from "@/components/ui";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal information.`,
  alternates: { canonical: "/privacy" },
};

// DRAFT – review with legal before launch.
export default function PrivacyPage() {
  const { contact } = site;
  return (
    <LegalPage title="Privacy Policy">
      <p>
        {site.name} (“DeeQuant”, “we”, “us”) respects your privacy. This policy explains what
        personal information we collect through this website, why we collect it, and the choices
        you have. It is intended to align with the Digital Personal Data Protection Act, 2023 and
        other applicable Indian law.
      </p>

      <h2>Information we collect</h2>
      <p>When you fill in the contact form, we collect:</p>
      <ul>
        <li>your name and phone number;</li>
        <li>your email address, if you choose to give it;</li>
        <li>your preferred time to be contacted and any message you write.</li>
      </ul>
      <p>
        Like most websites, our hosting provider may also record basic technical information such
        as your IP address, browser type and the pages you visit, for security and to keep the
        site running. We do not use advertising or tracking cookies.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>to respond to your enquiry and arrange a consultation;</li>
        <li>to contact you by phone, WhatsApp or email about that enquiry, with your consent;</li>
        <li>to protect the website against spam and abuse;</li>
        <li>to meet our legal and regulatory obligations.</li>
      </ul>
      <p>We do not sell your personal information or use it for unrelated marketing.</p>

      <h2>Who we share it with</h2>
      <p>
        We share information only with service providers who help us run this website and
        deliver your enquiry to us (for example, our website host and our email delivery
        provider), and where required by law or a regulator. These providers may process data
        outside India under appropriate safeguards.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiry details only for as long as needed to respond to you and to meet legal or
        regulatory record-keeping requirements, after which they are deleted.
      </p>

      <h2>Your rights</h2>
      <p>
        You may ask to access, correct or delete your personal information, or withdraw your
        consent to being contacted, at any time. Withdrawing consent does not affect anything we
        did before you withdrew it.
      </p>

      <h2>Contact and grievances</h2>
      <p>
        To exercise your rights or raise a concern, email{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a> or call{" "}
        <a href={contact.phoneHref}>{contact.phoneDisplay}</a>.
      </p>
      <p>
        Grievance officer: <Value>{site.legal.grievanceOfficer}</Value>
        <br />
        Address: <Value>{contact.address}</Value>
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The latest version will always be available
        on this page.
      </p>
    </LegalPage>
  );
}
