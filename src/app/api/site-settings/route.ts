import { NextResponse } from "next/server";
import { getSiteSettingsDoc } from "@/lib/sanity/api";
import { transformSiteSettings } from "@/lib/transformers/site-settings";

export async function GET() {
  try {
    const sanitySiteSettings = await getSiteSettingsDoc();
    const siteSettings = transformSiteSettings(sanitySiteSettings);

    return NextResponse.json({
      success: true,
      data: siteSettings,
    });
  } catch (error) {
    console.error("Error fetching site settings:", error);

    // This content backs global chrome (header, footer, JSON-LD, homepage) —
    // fall back to defaults instead of failing the request.
    return NextResponse.json({
      success: true,
      data: transformSiteSettings(null),
    });
  }
}

export const revalidate = 60; // Revalidate every 60 seconds
