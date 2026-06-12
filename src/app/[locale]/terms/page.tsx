import { LegalPage, type LegalSection } from "@/components/legal-page";

const sections: LegalSection[] = [
  {
    title: "Acceptance of Terms",
    content: (
      <p>
        By accessing and using this website, you accept and agree to be bound by
        the terms and provision of this agreement. If you do not agree to abide
        by the above, please do not use this service.
      </p>
    ),
  },
  {
    title: "Use License",
    content: (
      <>
        <p>
          Permission is granted to temporarily download one copy of the
          materials on INFLOW&apos;s website for personal, non-commercial
          transitory viewing only. This is the grant of a license, not a
          transfer of title, and under this license you may not:
        </p>
        <ul>
          <li>Modify or copy the materials</li>
          <li>
            Use the materials for any commercial purpose or for any public
            display (commercial or non-commercial)
          </li>
          <li>
            Attempt to decompile or reverse engineer any software contained on
            the website
          </li>
          <li>
            Remove any copyright or other proprietary notations from the
            materials
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Disclaimer",
    content: (
      <p>
        The materials on INFLOW&apos;s website are provided on an &apos;as
        is&apos; basis. INFLOW makes no warranties, expressed or implied, and
        hereby disclaims and negates all other warranties including without
        limitation, implied warranties or conditions of merchantability, fitness
        for a particular purpose, or non-infringement of intellectual property
        or other violation of rights.
      </p>
    ),
  },
  {
    title: "Limitations",
    content: (
      <p>
        In no event shall INFLOW or its suppliers be liable for any damages
        (including, without limitation, damages for loss of data or profit, or
        due to business interruption) arising out of the use or inability to use
        the materials on INFLOW&apos;s website, even if INFLOW or an authorized
        representative has been notified orally or in writing of the possibility
        of such damage. Because some jurisdictions do not allow limitations on
        implied warranties, or limitations of liability for consequential or
        incidental damages, these limitations may not apply to you.
      </p>
    ),
  },
  {
    title: "User Content",
    content: (
      <>
        <p>
          By submitting content to our website (including but not limited to
          comments, messages, or feedback), you grant INFLOW a non-exclusive,
          royalty-free, perpetual, and worldwide license to use, reproduce,
          modify, and distribute such content.
        </p>
        <p>
          You are responsible for ensuring that any content you submit does not
          violate any third-party rights or applicable laws.
        </p>
      </>
    ),
  },
  {
    title: "Privacy",
    content: (
      <p>
        Your privacy is important to us. Please review our Privacy Policy, which
        also governs your use of the website, to understand our practices.
      </p>
    ),
  },
  {
    title: "Prohibited Uses",
    content: (
      <>
        <p>You may not use our service:</p>
        <ul>
          <li>
            For any unlawful purpose or to solicit others to act unlawfully
          </li>
          <li>
            To violate any international, federal, provincial, or state
            regulations, rules, laws, or local ordinances
          </li>
          <li>
            To infringe upon or violate our intellectual property rights or the
            intellectual property rights of others
          </li>
          <li>
            To harass, abuse, insult, harm, defame, slander, disparage,
            intimidate, or discriminate
          </li>
          <li>To submit false or misleading information</li>
          <li>To upload viruses or any other type of malicious code</li>
        </ul>
      </>
    ),
  },
  {
    title: "Termination",
    content: (
      <p>
        We may terminate or suspend access immediately, without prior notice or
        liability, for any reason whatsoever, including without limitation if
        you breach the Terms.
      </p>
    ),
  },
  {
    title: "Changes to Terms",
    content: (
      <p>
        INFLOW reserves the right to revise these terms of service at any time
        without notice. By using this website, you are agreeing to be bound by
        the then current version of these terms of service.
      </p>
    ),
  },
  {
    title: "Contact Information",
    content: (
      <>
        <p>
          If you have any questions about these Terms of Service, please contact
          us at:
        </p>
        <p>
          <strong>Email:</strong> legal@inflow.md
          <br />
          <strong>Address:</strong> Chisinau, Moldova
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      lastUpdated="January 2025"
      sections={sections}
    />
  );
}
