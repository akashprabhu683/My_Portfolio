export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-JWNTZ99QE6";

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js" | "set",
      targetIdOrEventName: string | Date,
      params?: Record<string, unknown>
    ) => void;
    dataLayer?: unknown[];
  }
}

type EventParams = Record<string, string | number | boolean | undefined>;

/**
 * Dispatches an event to Google Analytics 4 (GA4) via window.gtag.
 * Ensures non-PII compliance and safe execution during SSR.
 */
export function trackEvent(eventName: string, params?: EventParams): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  // Filter out any undefined or null parameters to keep payloads clean
  const sanitizedParams: Record<string, string | number | boolean> = {};
  if (params) {
    for (const [key, val] of Object.entries(params)) {
      if (val !== undefined && val !== null) {
        sanitizedParams[key] = val;
      }
    }
  }

  window.gtag("event", eventName, sanitizedParams);
}

/**
 * Tracks social profile outbound clicks (GitHub, LinkedIn, X).
 * Uses safe destination identifiers rather than raw URLs to prevent parameter leakage.
 */
export function trackSocialClick(
  platform: "github" | "linkedin" | "x",
  destination?: string
): void {
  trackEvent("click_social", {
    platform,
    destination: destination || `${platform}_profile`,
  });
}

/**
 * Tracks contact/inquiry initiation without recording personal identifiers.
 * Only records the communication method (e.g., 'email'); zero PII is sent.
 */
export function trackContactClick(method: "email" | "phone" | "whatsapp"): void {
  trackEvent("click_contact", {
    contact_method: method,
  });
}

/**
 * Tracks project live demonstration outbound clicks.
 * Uses safe destination identifiers (e.g., 'storefront_demo', 'admin_portal') rather than raw URLs.
 */
export function trackProjectDemoClick(
  projectName: string,
  destination: string = "live_demo",
  interfaceType?: "storefront" | "admin" | "live"
): void {
  trackEvent("click_project_demo", {
    project_name: projectName,
    destination,
    interface_type: interfaceType || "live",
  });
}

/**
 * Tracks project source code repository outbound clicks.
 * Uses safe destination identifiers rather than raw URLs.
 */
export function trackProjectGithubClick(
  projectName: string,
  destination: string = "github_repository"
): void {
  trackEvent("click_project_github", {
    project_name: projectName,
    destination,
  });
}

/**
 * Tracks official resume PDF downloads.
 */
export function trackResumeDownload(documentName = "Akash_Prabhu_Resume.pdf"): void {
  trackEvent("download_resume", {
    document_name: documentName,
    file_extension: "pdf",
  });
}

/**
 * Tracks Curriculum Vitae PDF views.
 */
export function trackCVView(documentName = "Akash_Prabhu_CV.pdf"): void {
  trackEvent("view_cv", {
    document_name: documentName,
    file_extension: "pdf",
  });
}

/**
 * Tracks service-package enquiry intent without collecting visitor information.
 */
export function trackServiceEnquiry(serviceName: string, startingPrice: string): void {
  trackEvent("select_service", {
    content_type: "service_package",
    item_id: serviceName,
    starting_price: startingPrice,
  });
}


/**
 * Tracks a visitor's attempt to send a structured project enquiry.
 * Deliberately excludes names, email addresses, phone numbers and free-text descriptions.
 */
export function trackEnquiryStart(
  method: "email" | "whatsapp",
  projectType: string,
  budgetRange: string
): void {
  trackEvent("generate_lead", {
    method,
    project_type: projectType,
    budget_range: budgetRange,
  });
}
