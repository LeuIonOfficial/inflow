import { LegalPage, type LegalSection } from "@/components/legal-page";

const sections: LegalSection[] = [
  {
    title: "Information We Collect",
    content: (
      <>
        <p>
          We collect information you provide directly to us, such as when you:
        </p>
        <ul>
          <li>Subscribe to our newsletter</li>
          <li>Contact us through our contact form</li>
          <li>Attend our performances or events</li>
        </ul>
        <p>
          This may include your name, email address, and any message content you
          send us.
        </p>
      </>
    ),
  },
  {
    title: "How We Use Your Information",
    content: (
      <>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Send you updates about our music, tours, and performances</li>
          <li>Respond to your inquiries and requests</li>
          <li>Improve our website and services</li>
          <li>Comply with legal obligations</li>
        </ul>
      </>
    ),
  },
  {
    title: "Information Sharing",
    content: (
      <>
        <p>
          We do not sell, trade, or otherwise transfer your personal information
          to third parties without your consent, except as described in this
          policy. We may share your information with:
        </p>
        <ul>
          <li>Service providers who assist us in operating our website</li>
          <li>Legal authorities when required by law</li>
        </ul>
      </>
    ),
  },
  {
    title: "Data Security",
    content: (
      <p>
        We implement appropriate technical and organizational measures to
        protect your personal information against unauthorized access,
        alteration, disclosure, or destruction.
      </p>
    ),
  },
  {
    title: "Your Rights",
    content: (
      <>
        <p>You have the right to:</p>
        <ul>
          <li>Access your personal information</li>
          <li>Correct inaccurate information</li>
          <li>Delete your personal information</li>
          <li>Unsubscribe from our communications at any time</li>
        </ul>
      </>
    ),
  },
  {
    title: "Cookies",
    content: (
      <>
        <p>
          Our website uses cookies to enhance your browsing experience. These
          include:
        </p>
        <ul>
          <li>Essential cookies for website functionality</li>
          <li>Analytics cookies to understand how you use our site</li>
          <li>Preference cookies to remember your settings</li>
        </ul>
        <p>
          You can manage your cookie preferences through your browser settings.
        </p>
      </>
    ),
  },
  {
    title: "Contact Us",
    content: (
      <>
        <p>
          If you have any questions about this Privacy Policy, please contact us
          at:
        </p>
        <p>
          <strong>Email:</strong> privacy@inflow.md
          <br />
          <strong>Address:</strong> Chisinau, Moldova
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="January 2025"
      sections={sections}
    />
  );
}
