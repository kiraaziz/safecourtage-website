import "server-only"

/**
 * Who sent a request, as far as the server can tell. Used for click-fraud monitoring and
 * lead rate limits only; the IP is forwarded to the CRM, which must keep it for a limited time.
 */

/**
 * Client IP behind Coolify's proxy, which appends the address it saw to X-Forwarded-For.
 * Entries on the left can be forged by the client, so the right-most one is used.
 * X-Real-Ip is only a fallback: not every proxy overwrites it.
 * If Cloudflare is later put in front of the site, switch to its CF-Connecting-IP header.
 */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",").map((part) => part.trim()).filter(Boolean)
  const ip = forwarded?.at(-1) ?? headers.get("x-real-ip")?.trim()
  return ip ? ip.slice(0, 64) : "unknown"
}

export type DeviceType = "mobile" | "tablet" | "desktop" | "bot"

const BOT_UA = /bot|crawl|spider|slurp|headless|phantom|puppeteer|playwright|selenium|curl|wget|python|java\/|go-http|axios|node-fetch|httpclient|scrapy/i

export function isBotUserAgent(userAgent: string): boolean {
  return userAgent === "" || BOT_UA.test(userAgent)
}

export function deviceType(userAgent: string): DeviceType {
  if (isBotUserAgent(userAgent)) return "bot"
  if (/ipad|tablet|(android(?!.*mobile))/i.test(userAgent)) return "tablet"
  if (/mobi|iphone|android/i.test(userAgent)) return "mobile"
  return "desktop"
}

export function requestInfo(headers: Headers) {
  const userAgent = (headers.get("user-agent") ?? "").slice(0, 400)
  return { ip: clientIp(headers), userAgent, device: deviceType(userAgent) }
}
