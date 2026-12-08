"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    Tawk_API?: Record<string, unknown>;
    Tawk_LoadStart?: Date;
  }
}

export function TawkToWidget() {
  const propertyId = process.env.NEXT_PUBLIC_TAWKTO_PROPERTY_ID;
  const widgetId = process.env.NEXT_PUBLIC_TAWKTO_WIDGET_ID;

  useEffect(() => {
    if (!propertyId || !widgetId) return;
    if (document.getElementById("tawkto-script")) return;

    const isMobile = window.innerWidth < 768;
    window.Tawk_API = {
      ...(window.Tawk_API || {}),
      customStyle: {
        visibility: {
          desktop: {
            position: "br",
            xOffset: 20,
            yOffset: 20,
          },
          mobile: {
            position: "br",
            xOffset: 14,
            yOffset: isMobile ? 96 : 20,
          },
        },
      },
    };
    window.Tawk_LoadStart = new Date();

    const script = document.createElement("script");
    script.id = "tawkto-script";
    script.async = true;
    script.src = `https://embed.tawk.to/${propertyId}/${widgetId}`;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");
    document.body.appendChild(script);
  }, [propertyId, widgetId]);

  return null;
}
