"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";

/**
 * Renders the Google Analytics 4 tag using Next.js official third-parties integration.
 * Page views on initial load are dispatched via gtag('config'), and subsequent App Router
 * client-side navigations are captured automatically by GA4 Enhanced Measurement's
 * browser-history tracking, avoiding duplicate page_view events.
 */
export function Analytics() {
  if (!GA_MEASUREMENT_ID) return null;

  return <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />;
}
