/**
 * Days a visitor can pick for their callback: the next working days (Monday–Friday, French public
 * holidays excluded).
 * Today counts only before the last callback hour, so an advisor can still call.
 */

const LAST_CALLBACK_HOUR = 17
const MAX_DAYS_AHEAD = 31

export type CallbackDay = { value: string; label: string }

/** Local calendar date as YYYY-MM-DD (not UTC, which can be the previous or next day). */
export function isoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${date.getFullYear()}-${month}-${day}`
}

/** Easter Sunday (Meeus/Jones/Butcher algorithm). */
function easterSunday(year: number): Date {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return new Date(year, month - 1, day)
}

/** French public holidays of a year, as YYYY-MM-DD. */
function publicHolidays(year: number): Set<string> {
  const fixed = ["01-01", "05-01", "05-08", "07-14", "08-15", "11-01", "11-11", "12-25"].map((day) => `${year}-${day}`)
  const easter = easterSunday(year)
  const fromEaster = [1, 39, 50].map((offset) =>
    isoDate(new Date(easter.getFullYear(), easter.getMonth(), easter.getDate() + offset)),
  )
  return new Set([...fixed, ...fromEaster])
}

function isWorkingDay(date: Date): boolean {
  const day = date.getDay()
  return day !== 0 && day !== 6 && !publicHolidays(date.getFullYear()).has(isoDate(date))
}

const DAY_FORMAT = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" })

/** "lundi 21 décembre" for a YYYY-MM-DD value. */
export function formatCallbackDate(value: string): string {
  const [year, month, day] = value.split("-").map(Number)
  return DAY_FORMAT.format(new Date(year ?? 1970, (month ?? 1) - 1, day ?? 1))
}

export function callbackDays(now: Date, count = 6): CallbackDay[] {
  const days: CallbackDay[] = []
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  if (now.getHours() >= LAST_CALLBACK_HOUR) cursor.setDate(cursor.getDate() + 1)
  const today = isoDate(now)
  const tomorrow = isoDate(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1))

  while (days.length < count) {
    if (isWorkingDay(cursor)) {
      const value = isoDate(cursor)
      const date = formatCallbackDate(value)
      const label =
        value === today ? "Aujourd'hui" : value === tomorrow ? "Demain" : `${date.charAt(0).toUpperCase()}${date.slice(1)}`
      days.push({ value, label })
    }
    cursor.setDate(cursor.getDate() + 1)
  }
  return days
}

/** Server check: a real calendar date, from yesterday (time zones) up to a month ahead. */
export function isAcceptableCallbackDate(value: string, now: Date): boolean {
  const [year, month, day] = value.split("-").map(Number)
  if (!year || !month || !day) return false
  const date = new Date(year, month - 1, day)
  if (isoDate(date) !== value) return false
  const earliest = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)
  const latest = new Date(now.getFullYear(), now.getMonth(), now.getDate() + MAX_DAYS_AHEAD)
  return date >= earliest && date <= latest
}
