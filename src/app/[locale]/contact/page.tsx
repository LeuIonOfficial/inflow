import { getSiteSettings } from "@/lib/api/client";
import { ContactPageClient } from "@/components/contact-page-client";

export default async function ContactPage() {
  const siteSettings = await getSiteSettings();

  return (
    <ContactPageClient
      contact={siteSettings.contact}
      socials={siteSettings.socials}
    />
  );
}
