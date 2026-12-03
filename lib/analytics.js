const EVENT_NAMES = new Set([
  "experience_selected", "booking_cta_click", "booking_form_started",
  "booking_request_attempt", "booking_request_submitted", "booking_request_error",
  "booking_phone_click", "booking_email_click",
]);
const TRIP_TYPES = new Set(["inshore", "offshore", "bowfishing", "not_selected"]);
const GUEST_COUNTS = new Set(["1", "2", "3", "4", "5", "6", "7+", "not_selected"]);
const SOURCES = new Set([
  "direct", "homepage-experience-card", "floating-book-button",
  "footer-contact", "navigation-booking", "homepage-planning",
  "bowfishing-hero", "bowfishing-pricing", "bowfishing-floating-button",
  "rod-reel-hero", "rod-reel-pricing", "rod-reel-bottom-cta",
  "rod-reel-small-party-note", "rod-reel-floating-button",
]);
const PAGE_TITLES = {
  "/": "Hooked on Tails | New Orleans Fishing & Bowfishing Charters",
  "/bowfishing": "New Orleans Bowfishing Charters | Night Trips from Hooked on Tails",
  "/rod-and-reel": "New Orleans Fishing Charters | Hooked on Tails",
  "/captain": "Meet Captain John | Hooked on Tails",
  "/faq": "FAQ | Hooked on Tails",
  "/contact": "Contact & Booking | Hooked on Tails",
  "/privacy": "Privacy | Hooked on Tails",
};
const PRODUCTION_HOSTS = new Set(["hookedontailsbowfishing.com", "www.hookedontailsbowfishing.com"]);

export function normalizeLeadSource(source) {
  return SOURCES.has(source) ? source : "direct";
}

export function getGoogleAnalyticsId(value = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID) {
  const id = typeof value === "string" ? value.trim().toUpperCase() : null;
  return id && /^G-[A-Z0-9]+$/.test(id) ? id : null;
}

export function isAnalyticsHost() {
  if (typeof window === "undefined") return false;
  try {
    const url = new URL(window.location.origin);
    return url.protocol === "https:" && PRODUCTION_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}

function pageParameters(pathname = window.location.pathname) {
  if (!Object.hasOwn(PAGE_TITLES, pathname)) return null;
  return {
    page_path: pathname,
    page_title: PAGE_TITLES[pathname],
    // Only known page paths and titles are sent, never form values or URL queries.
    page_location: `${window.location.origin}${pathname}`,
  };
}

function initialReferrer() {
  try {
    if (!document.referrer) return "";
    const referrer = new URL(document.referrer);
    if (!["http:", "https:"].includes(referrer.protocol)) return "";
    if (referrer.origin === window.location.origin) {
      return pageParameters(referrer.pathname)?.page_location || referrer.origin;
    }
    return referrer.origin;
  } catch {
    return "";
  }
}

export function initializeGoogleAnalytics(measurementId) {
  if (!isAnalyticsHost()) return false;
  const id = measurementId === undefined
    ? getGoogleAnalyticsId(window.__hookedOnTailsGA4) || getGoogleAnalyticsId()
    : getGoogleAnalyticsId(measurementId);
  if (!id) return false;
  if (window.__hookedOnTailsGA4 === id) return true;
  const page = pageParameters();
  if (!page) return false;

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }

  const referrer = initialReferrer();
  const collectionSettings = {
    send_page_view: false,
    allow_ad_personalization_signals: false,
    allow_google_signals: false,
  };

  try {
    // Connected destinations can initialize on js before the stream config runs.
    window.gtag("set", {
      ...collectionSettings,
      ...page,
      page_referrer: referrer,
    });
    window.gtag("js", new Date());
    window.gtag("config", id, collectionSettings);
  } catch {
    return false;
  }
  window.__hookedOnTailsGA4 = id;
  window.__hookedOnTailsPagePath = undefined;
  window.__hookedOnTailsPageLocation = undefined;
  window.__hookedOnTailsPageReferrer = referrer;
  return true;
}

export function trackPageView(pathname, measurementId) {
  if (typeof window === "undefined" || typeof pathname !== "string") return;
  const parameters = pageParameters(pathname);
  if (!parameters || !initializeGoogleAnalytics(measurementId)) return;
  if (window.__hookedOnTailsPagePath === parameters.page_path) return;
  const page = {
    ...parameters,
    page_referrer: window.__hookedOnTailsPageLocation || window.__hookedOnTailsPageReferrer,
  };
  try {
    // Update the shared page context so engagement events follow client navigation.
    window.gtag("set", page);
    window.gtag("event", "page_view", { ...page, send_to: window.__hookedOnTailsGA4 });
    window.__hookedOnTailsPagePath = parameters.page_path;
    window.__hookedOnTailsPageLocation = parameters.page_location;
    window.__hookedOnTailsPageReferrer = page.page_referrer;
  } catch {
    // Analytics must not interrupt navigation.
  }
}

export function trackEvent(eventName, parameters = {}) {
  if (typeof window === "undefined" || !EVENT_NAMES.has(eventName)) return;
  const page = pageParameters();
  if (!page || !initializeGoogleAnalytics()) return;
  const safeParameters = parameters && typeof parameters === "object" ? parameters : {};

  const eventParameters = {
    ...page,
    page_referrer: window.__hookedOnTailsPageLocation && window.__hookedOnTailsPageLocation !== page.page_location
      ? window.__hookedOnTailsPageLocation
      : window.__hookedOnTailsPageReferrer,
    send_to: window.__hookedOnTailsGA4,
  };
  if ("trip_type" in safeParameters) eventParameters.trip_type = TRIP_TYPES.has(safeParameters.trip_type) ? safeParameters.trip_type : "not_selected";
  if ("guest_count" in safeParameters) eventParameters.guest_count = GUEST_COUNTS.has(String(safeParameters.guest_count)) ? String(safeParameters.guest_count) : "not_selected";
  if ("lead_source" in safeParameters) eventParameters.lead_source = normalizeLeadSource(safeParameters.lead_source);
  if ("link_source" in safeParameters) eventParameters.link_source = normalizeLeadSource(safeParameters.link_source);
  if (["bowfishing", "rod-and-reel"].includes(safeParameters.experience)) eventParameters.experience = safeParameters.experience;

  try {
    window.gtag("event", eventName, eventParameters);
  } catch {
    // An unavailable analytics tag must not interrupt a booking request.
  }
}

export function trackBookingClick({ tripType, source, action = "booking" }) {
  const eventName = action === "phone"
    ? "booking_phone_click"
    : action === "email" ? "booking_email_click" : "booking_cta_click";

  trackEvent(eventName, {
    trip_type: tripType || "not_selected",
    link_source: source,
  });
}
