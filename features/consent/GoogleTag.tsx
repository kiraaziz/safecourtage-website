import Script from "next/script"
import { CONSENT_COOKIE } from "./consent-store"

const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
/** Google Tag Manager container. Keep GA4/Ads tags out of it while gtag.js below loads them, or hits double. */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-K5L6CRJR"

/**
 * Google Consent Mode v2. Everything is denied until the visitor accepts; a choice saved
 * on an earlier visit is replayed right away so tags never fire before it is known.
 * Must render in <head> so it runs before any Google tag.
 */
const CONSENT_DEFAULTS = `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);
gtag('set','url_passthrough',true);
try{var m=document.cookie.match(/(?:^|; )${CONSENT_COOKIE}=([^;]*)/);if(m){var c=JSON.parse(decodeURIComponent(m[1]));var a=c.ads?'granted':'denied';gtag('consent','update',{ad_storage:a,ad_user_data:a,ad_personalization:a,analytics_storage:c.analytics?'granted':'denied'});}}catch(e){}
`

export function ConsentDefaults() {
  // biome-ignore lint/security/noDangerouslySetInnerHtml: static inline bootstrap, no user input
  return <script id="consent-defaults" dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULTS }} />
}

/** Loads gtag.js (Ads + GA4) and the Tag Manager container. Consent Mode decides what they may store. */
export function GoogleTag() {
  const ids = [ADS_ID, GA_ID].filter((id): id is string => Boolean(id))
  const [firstId] = ids

  return (
    <>
      {GTM_ID && (
        <Script id="gtm" strategy="afterInteractive">
          {`dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});(function(d){var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+${JSON.stringify(GTM_ID)};d.head.appendChild(s);})(document);`}
        </Script>
      )}
      {firstId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${firstId}`} strategy="afterInteractive" />
          <Script id="gtag-config" strategy="afterInteractive">
            {`gtag('js', new Date());${ids.map((id) => `gtag('config', ${JSON.stringify(id)});`).join("")}`}
          </Script>
        </>
      )}
    </>
  )
}
