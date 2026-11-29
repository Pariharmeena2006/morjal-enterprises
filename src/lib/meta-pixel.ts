// Meta Pixel (Facebook) tracking utilities — client-side only.
// Event IDs enable future Conversions API deduplication (pass same eventID server-side).

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    _fbq?: (...args: unknown[]) => void
  }
}

// NEXT_PUBLIC_* is inlined at build time — env var takes precedence, official ID is the fallback
// so the pixel still works if the env var is missing from the Vercel build environment.
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '2174837113134082'
export const pixelEnabled = Boolean(META_PIXEL_ID)

export function fbq(...args: unknown[]) {
  if (typeof window !== 'undefined' && window.fbq) window.fbq(...args)
}

interface ProductParams {
  id: string
  name: string
  price: number
  quantity?: number
}

function contentPayload(p: ProductParams) {
  return {
    content_ids: [p.id],
    content_name: p.name,
    content_type: 'product',
    contents: [{ id: p.id, quantity: p.quantity ?? 1, item_price: p.price }],
    value: p.price * (p.quantity ?? 1),
    currency: 'INR',
    num_items: p.quantity ?? 1,
  }
}

export function trackPageView() {
  if (!pixelEnabled) return
  fbq('track', 'PageView')
}

export function trackViewContent(p: ProductParams) {
  if (!pixelEnabled) return
  fbq('track', 'ViewContent', contentPayload(p))
}

export function trackAddToCart(p: ProductParams) {
  if (!pixelEnabled) return
  fbq('track', 'AddToCart', contentPayload(p), { eventID: `atc_${p.id}_${Date.now()}` })
}

export function trackInitiateCheckout(items: ProductParams[], total: number) {
  if (!pixelEnabled) return
  fbq('track', 'InitiateCheckout', {
    content_ids: items.map((i) => i.id),
    content_type: 'product',
    contents: items.map((i) => ({ id: i.id, quantity: i.quantity ?? 1, item_price: i.price })),
    value: total,
    currency: 'INR',
    num_items: items.reduce((s, i) => s + (i.quantity ?? 1), 0),
  })
}

export function trackAddPaymentInfo(method: string, total: number) {
  if (!pixelEnabled) return
  fbq('track', 'AddPaymentInfo', { content_type: 'product', value: total, currency: 'INR' })
}

export function trackSearch(query: string) {
  if (!pixelEnabled || !query.trim()) return
  fbq('track', 'Search', { search_string: query.trim(), content_category: 'products' })
}

/** Fires Purchase exactly once per order — survives refresh via localStorage dedupe. */
export function trackPurchase(orderNumber: string, items: ProductParams[], total: number, paymentMethod: string) {
  if (!pixelEnabled || typeof window === 'undefined') return
  const key = `mp_purchase_${orderNumber}`
  if (localStorage.getItem(key)) return
  localStorage.setItem(key, '1')
  fbq('track', 'Purchase', {
    content_ids: items.map((i) => i.id),
    content_type: 'product',
    contents: items.map((i) => ({ id: i.id, quantity: i.quantity ?? 1, item_price: i.price })),
    value: total,
    currency: 'INR',
    num_items: items.reduce((s, i) => s + (i.quantity ?? 1), 0),
  }, { eventID: `purchase_${orderNumber}` })
}
