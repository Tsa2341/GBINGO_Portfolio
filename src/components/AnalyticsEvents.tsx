"use client";

import { useEffect } from "react";
import { useReportWebVitals } from "next/web-vitals";
import { track } from "@/lib/analytics";

function contactMethod(href: string) {
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return "email";
  if (href.includes("wa.me/")) return "whatsapp";
  return null;
}

export function AnalyticsEvents() {
  useReportWebVitals((metric) => {
    track("web_vitals", {
      metric_name: metric.name,
      metric_value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
      metric_rating: metric.rating,
      metric_id: metric.id,
      non_interaction: true,
    });
  });

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const method = contactMethod(href);
      if (method) track("contact", { method, link_text: link.textContent?.trim().slice(0, 80) });
      else if (href.startsWith("#")) track("navigate_section", { section: href.slice(1) || "top" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
