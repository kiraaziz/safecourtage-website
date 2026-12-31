"use client"

import { type PointerEvent, useEffect, useId, useRef, useState } from "react"
import { formatEuro, type PerYearPoint } from "@/lib/per/simulation"

const CAPITAL = "#6b2fb3"
const PAID = "#e0a100"
const HEIGHT = 240
const MARGIN = { top: 16, right: 84, bottom: 28, left: 44 }

/** Round axis maximum: 1, 2, 2.5 or 5 × a power of ten, above the largest value. */
function niceMax(value: number): number {
  if (value <= 0) return 1
  const power = 10 ** Math.floor(Math.log10(value))
  const step = [1, 2, 2.5, 5, 10].find((factor) => factor * power >= value) ?? 10
  return step * power
}

function shortEuro(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} M€`
  if (value >= 1_000) return `${Math.round(value / 1_000)} k€`
  return `${value} €`
}

/**
 * Projected capital against the payments made, year by year. Hover (or tap) shows the values at an age;
 * the same figures are in the table under the chart.
 */
export function PerChart({ series }: { series: PerYearPoint[] }) {
  const wrapper = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(640)
  const [active, setActive] = useState<number | null>(null)
  const gradientId = useId()

  useEffect(() => {
    const element = wrapper.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.max(280, Math.round(entry.contentRect.width)))
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const last = series[series.length - 1]
  const first = series[0]
  if (!last || !first || series.length < 2) return null

  const innerWidth = width - MARGIN.left - MARGIN.right
  const innerHeight = HEIGHT - MARGIN.top - MARGIN.bottom
  const maxY = niceMax(last.capital)
  const x = (index: number) => MARGIN.left + (index / (series.length - 1)) * innerWidth
  const y = (value: number) => MARGIN.top + innerHeight - (value / maxY) * innerHeight
  const line = (key: "capital" | "paid") =>
    series.map((point, index) => `${index === 0 ? "M" : "L"}${x(index).toFixed(1)},${y(point[key]).toFixed(1)}`).join("")
  const baseline = y(0)
  const area = `${line("capital")}L${x(series.length - 1).toFixed(1)},${baseline}L${x(0).toFixed(1)},${baseline}Z`
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((share) => share * maxY)
  // About one age label every 60 px, on round steps of years.
  const yearStep = [1, 2, 5, 10].find((step) => (innerWidth / (series.length - 1)) * step >= 60) ?? 10
  const xTicks = series.map((point, index) => ({ point, index })).filter(({ index }) => index % yearStep === 0)

  // End labels: pushed apart when the two lines finish too close.
  let capitalLabelY = y(last.capital)
  let paidLabelY = y(last.paid)
  if (paidLabelY - capitalLabelY < 16) {
    const middle = (capitalLabelY + paidLabelY) / 2
    capitalLabelY = middle - 8
    paidLabelY = middle + 8
  }

  const onPointer = (event: PointerEvent<SVGRectElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const share = (event.clientX - box.left) / box.width
    setActive(Math.round(Math.min(1, Math.max(0, share)) * (series.length - 1)))
  }
  const point = active === null ? null : series[active]

  return (
    <figure className="m-0">
      <figcaption className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-semibold text-slate-text sm:text-sm">
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-5 rounded-full" style={{ background: CAPITAL }} aria-hidden />
          Capital projeté
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0 w-5 border-t-2 border-dashed" style={{ borderColor: PAID }} aria-hidden />
          Versements cumulés
        </span>
      </figcaption>

      <div ref={wrapper} className="relative">
        <svg
          width={width}
          height={HEIGHT}
          viewBox={`0 0 ${width} ${HEIGHT}`}
          role="img"
          aria-label={`Capital projeté de ${formatEuro(last.capital)} à ${last.age} ans, pour ${formatEuro(last.paid)} versés.`}
          className="block h-auto w-full overflow-visible"
        >
          <defs>
            <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={CAPITAL} stopOpacity={0.18} />
              <stop offset="100%" stopColor={CAPITAL} stopOpacity={0.02} />
            </linearGradient>
          </defs>

          {yTicks.map((tick) => (
            <g key={tick}>
              <line x1={MARGIN.left} x2={MARGIN.left + innerWidth} y1={y(tick)} y2={y(tick)} stroke="#ede5f8" strokeWidth={1} />
              <text x={MARGIN.left - 8} y={y(tick)} dy="0.32em" textAnchor="end" className="fill-slate-text text-[11px]">
                {shortEuro(tick)}
              </text>
            </g>
          ))}
          {xTicks.map(({ point: tick, index }) => (
            <text key={tick.age} x={x(index)} y={HEIGHT - 8} textAnchor="middle" className="fill-slate-text text-[11px]">
              {tick.age} ans
            </text>
          ))}

          <path d={area} fill={`url(#${gradientId})`} />
          <path d={line("paid")} fill="none" stroke={PAID} strokeWidth={2} strokeDasharray="6 4" strokeLinecap="round" />
          <path d={line("capital")} fill="none" stroke={CAPITAL} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />

          <text x={MARGIN.left + innerWidth + 8} y={capitalLabelY} dy="0.32em" className="fill-navy text-[11px] font-bold">
            {shortEuro(last.capital)}
          </text>
          <text x={MARGIN.left + innerWidth + 8} y={paidLabelY} dy="0.32em" className="fill-slate-text text-[11px] font-semibold">
            {shortEuro(last.paid)} versés
          </text>

          {point && active !== null && (
            <g pointerEvents="none">
              <line x1={x(active)} x2={x(active)} y1={MARGIN.top} y2={baseline} stroke="#4b4458" strokeOpacity={0.35} strokeWidth={1} />
              <circle cx={x(active)} cy={y(point.paid)} r={4.5} fill={PAID} stroke="#fff" strokeWidth={2} />
              <circle cx={x(active)} cy={y(point.capital)} r={4.5} fill={CAPITAL} stroke="#fff" strokeWidth={2} />
            </g>
          )}

          {/* Hit area: the whole plot, so the nearest year is picked wherever the pointer is. */}
          <rect
            x={MARGIN.left}
            y={MARGIN.top}
            width={innerWidth}
            height={innerHeight}
            fill="transparent"
            onPointerMove={onPointer}
            onPointerDown={onPointer}
            onPointerLeave={() => setActive(null)}
          />
        </svg>

        {point && active !== null && (
          <div
            className="pointer-events-none absolute top-2 z-10 w-max rounded-xl border border-line bg-white px-3 py-2 text-xs shadow-lg"
            style={{
              left: Math.min(Math.max(x(active) - 80, 0), width - 170),
            }}
          >
            <p className="font-bold text-navy">À {point.age} ans</p>
            <p className="mt-1 flex items-center gap-2 text-slate-text">
              <span className="size-2 rounded-full" style={{ background: CAPITAL }} aria-hidden />
              Capital <span className="ml-auto pl-3 font-semibold text-navy">{formatEuro(point.capital)}</span>
            </p>
            <p className="flex items-center gap-2 text-slate-text">
              <span className="size-2 rounded-full" style={{ background: PAID }} aria-hidden />
              Versé <span className="ml-auto pl-3 font-semibold text-navy">{formatEuro(point.paid)}</span>
            </p>
          </div>
        )}
      </div>

      <details className="mt-3 text-xs text-slate-text sm:text-sm">
        <summary className="cursor-pointer font-semibold text-violet">Voir le détail année par année</summary>
        <div className="mt-2 max-h-64 overflow-y-auto rounded-xl border border-line">
          <table className="w-full text-left">
            <thead className="sticky top-0 bg-lavender text-navy">
              <tr>
                <th className="px-3 py-2 font-semibold">Âge</th>
                <th className="px-3 py-2 text-right font-semibold">Versements cumulés</th>
                <th className="px-3 py-2 text-right font-semibold">Capital projeté</th>
              </tr>
            </thead>
            <tbody>
              {series.slice(1).map((row) => (
                <tr key={row.age} className="border-t border-line">
                  <td className="px-3 py-1.5">{row.age} ans</td>
                  <td className="px-3 py-1.5 text-right tabular-nums">{formatEuro(row.paid)}</td>
                  <td className="px-3 py-1.5 text-right font-semibold text-navy tabular-nums">{formatEuro(row.capital)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  )
}
