import Script from "next/script"
import { CONSENT_COOKIE } from "./consent-store"

const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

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

/** Loads gtag.js once an ID is configured. Consent Mode decides what it may store. */
export function GoogleTag() {
  const ids = [ADS_ID, GA_ID].filter((id): id is string => Boolean(id))
  const [firstId] = ids
  if (!firstId) return null

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${firstId}`} strategy="afterInteractive" />
      <Script id="gtag-config" strategy="afterInteractive">
        {`gtag('js', new Date());${ids.map((id) => `gtag('config', ${JSON.stringify(id)});`).join("")}`}
      </Script>
    </>
  )
}
