/**
 * Business facts shown across the site. Values left `null` are hidden until Safe Courtage
 * confirms them, so the site never displays a placeholder or an invented figure.
 */
export const SITE = {
  /** Public origin, used for canonical URLs, the sitemap and social previews. */
  url: "https://comparateur.safecourtage.fr",
  name: "Safe Courtage",
  phone: { display: "01 89 71 18 76", href: "tel:0189711876" },
  hours: "du lundi au vendredi, de 9h à 18h",
  /** Number of partner insurers compared. */
  insurers: 9,
  /** ORIAS registration number, e.g. "23001234". */
  orias: null as string | null,
  /** Google Business rating, e.g. { rating: 4.8, count: 212 }. */
  googleRating: null as { rating: number; count: number } | null,
} as const

export function formatRating(rating: number): string {
  return new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(rating)
}
