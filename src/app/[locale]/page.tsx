import { getSiteSettings } from "@/lib/api/client";
import { HomePageClient } from "@/components/home-page-client";

export default async function Home() {
  const siteSettings = await getSiteSettings();

  return <HomePageClient siteSettings={siteSettings} />;
}
