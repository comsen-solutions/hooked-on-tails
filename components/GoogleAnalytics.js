"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { getGoogleAnalyticsId, isAnalyticsHost, trackPageView } from "@/lib/analytics";

export default function GoogleAnalytics({ measurementId: configuredMeasurementId } = {}) {
  const measurementId = getGoogleAnalyticsId(configuredMeasurementId);
  const pathname = usePathname();
  const [allowedHost, setAllowedHost] = useState(false);

  useEffect(() => {
    const allowed = isAnalyticsHost();
    setAllowedHost(allowed);
    if (measurementId && allowed) trackPageView(pathname, measurementId);
  }, [measurementId, pathname]);

  if (!measurementId || !allowedHost) return null;

  return (
    <Script
      id="google-analytics"
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      strategy="afterInteractive"
    />
  );
}
