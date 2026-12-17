import type { Metadata } from "next"
import { NotFoundContent } from "@/features/not-found/NotFoundContent"

export const metadata: Metadata = {
  title: "Page introuvable – Safe Courtage",
  robots: { index: false, follow: false },
}

/**
 * 404 for pages inside the site layout (e.g. an unknown slug caught by `[id]`).
 * The `(site)` layout already renders the header and footer, so only the content goes here;
 * `app/not-found.tsx` keeps its own header/footer for URLs that match no route at all.
 */
export default function SiteNotFound() {
  return <NotFoundContent />
}
