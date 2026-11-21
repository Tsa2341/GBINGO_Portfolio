import Script from "next/script";
import { analyticsConfig, analyticsEnabled, CONSENT_KEY } from "@/lib/analytics";
import { AnalyticsEvents } from "./AnalyticsEvents";
import { ConsentBanner } from "./ConsentBanner";

export const consentDefaultsScript = `
window.dataLayer = window.dataLayer || [];
window.gtag = function(){ window.dataLayer.push(arguments); };
var stored = null;
try { stored = localStorage.getItem(${JSON.stringify(CONSENT_KEY)}); } catch (e) {}
var state = stored === "granted" ? "granted" : "denied";
gtag("consent", "default", {
  ad_storage: state,
  ad_user_data: state,
  ad_personalization: state,
  analytics_storage: state,
  functionality_storage: "granted",
  security_storage: "granted",
  wait_for_update: 500
});
gtag("set", "ads_data_redaction", true);
gtag("set", "url_passthrough", true);
`;

export function Analytics() {
  if (!analyticsEnabled) return null;
  const { gtmId, gaId, clarityId } = analyticsConfig;

  return (
    <>
      {gtmId ? (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(gtmId)});`}
        </Script>
      ) : gaId ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`gtag("js", new Date()); gtag("config", ${JSON.stringify(gaId)});`}
          </Script>
        </>
      ) : null}

      {clarityId && (
        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(clarityId)});
var c = null; try { c = localStorage.getItem(${JSON.stringify(CONSENT_KEY)}); } catch (e) {}
var s = c === "granted" ? "granted" : "denied";
window.clarity("consentv2", { ad_Storage: s, analytics_Storage: s });`}
        </Script>
      )}

      <AnalyticsEvents />
      <ConsentBanner />
    </>
  );
}
