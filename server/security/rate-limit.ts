import "server-only"

/**
 * In-memory sliding-window counter, per key (e.g. an IP). Enough for one server process
 * (the Coolify deployment); counts reset when the app restarts.
 */
export class SlidingWindowCounter {
  private readonly hits = new Map<string, number[]>()

  constructor(private readonly windowMs: number, private readonly maxKeys = 50_000) {}

  /** Records a hit for `key` and returns how many hits it has in the window, this one included. */
  hit(key: string, now = Date.now()): number {
    const recent = this.recent(key, now)
    recent.push(now)
    this.hits.set(key, recent)
    if (this.hits.size > this.maxKeys) this.prune(now)
    return recent.length
  }

  /** Hits in the window, without recording a new one. */
  count(key: string, now = Date.now()): number {
    return this.recent(key, now).length
  }

  private recent(key: string, now: number): number[] {
    return (this.hits.get(key) ?? []).filter((time) => now - time < this.windowMs)
  }

  private prune(now: number): void {
    for (const [key, times] of this.hits) {
      if (times.every((time) => now - time >= this.windowMs)) this.hits.delete(key)
    }
  }
}
