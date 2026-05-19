type ClassValue = string | undefined | null | false | Record<string, boolean>

export function cn(...classes: ClassValue[]): string {
  return classes
    .flatMap((cls) => {
      if (!cls) return []
      if (typeof cls === 'string') return [cls]
      return Object.entries(cls)
        .filter(([, v]) => v)
        .map(([k]) => k)
    })
    .join(' ')
}

export function formatPrice(price: number): string {
  return `${price} zł`
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

export function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}
