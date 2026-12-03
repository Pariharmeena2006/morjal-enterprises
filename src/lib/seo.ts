import type { Metadata } from 'next'

export const SITE_NAME = 'MORJAL Enterprises'
export const SITE_TAGLINE = 'Electrical Safety Products'
export const SITE_DESCRIPTION =
  'MORJAL Enterprises supplies premium electrical safety equipment, PPE and workplace protection essentials. Shop online with WhatsApp ordering and delivery across India.'
export const SITE_EMAIL = 'morjalenterprises555@gmail.com'
export const SITE_PHONES = ['+91 9694142555', '+91 8003351113']
export const SITE_ADDRESS = {
  streetAddress: 'Kaprain',
  addressLocality: 'Bundi',
  addressRegion: 'Rajasthan',
  postalCode: '323301',
  addressCountry: 'IN',
} as const

const FALLBACK_SITE_URL = 'https://morjalenterprises.in'

function isValidHttpUrl(value: string | undefined): value is string {
  if (!value) return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

function isLocalUrl(value: string): boolean {
  try {
    const host = new URL(value).hostname
    return host === 'localhost' || host === '127.0.0.1' || host.endsWith('.local')
  } catch {
    return false
  }
}

/** Canonical site origin. Env may override, but localhost values are ignored so SEO URLs never regress. */
export function getSiteUrl(): string {
  const candidates = [process.env.NEXT_PUBLIC_SITE_URL, process.env.NEXTAUTH_URL]
  for (const candidate of candidates) {
    if (isValidHttpUrl(candidate) && !isLocalUrl(candidate)) {
      return candidate.replace(/\/+$/, '')
    }
  }
  return FALLBACK_SITE_URL
}

export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//i.test(path)) return path
  const suffix = path.startsWith('/') ? path : `/${path}`
  return `${getSiteUrl()}${suffix === '/' ? '' : suffix}` || getSiteUrl()
}

interface PageMetadataOptions {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
}

export function pageMetadata({ title, description, path, image, type = 'website', noindex = false }: PageMetadataOptions): Metadata {
  const url = absoluteUrl(path)
  const usingDefaultImage = !image
  const ogImage = usingDefaultImage ? absoluteUrl('/banner-1.jpeg') : absoluteUrl(image)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type,
      locale: 'en_IN',
      images: [
        {
          url: ogImage,
          ...(usingDefaultImage ? { width: 1280, height: 720 } : {}),
          alt: `${SITE_NAME} — ${title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  }
}

export function organizationJsonLd() {
  const siteUrl = getSiteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: SITE_NAME,
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/logo.png'),
    },
    email: SITE_EMAIL,
    telephone: SITE_PHONES[0],
    founder: { '@type': 'Person', name: 'Devraj Mina' },
    address: {
      '@type': 'PostalAddress',
      ...SITE_ADDRESS,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_PHONES[0],
      email: SITE_EMAIL,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['en', 'hi'],
    },
  }
}

export function websiteJsonLd() {
  const siteUrl = getSiteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: SITE_NAME,
    url: siteUrl,
    publisher: { '@id': `${siteUrl}/#organization` },
    inLanguage: 'en-IN',
  }
}

export function localBusinessJsonLd() {
  const siteUrl = getSiteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteUrl}/#localbusiness`,
    name: SITE_NAME,
    image: absoluteUrl('/logo.png'),
    url: siteUrl,
    telephone: SITE_PHONES[0],
    email: SITE_EMAIL,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      ...SITE_ADDRESS,
    },
  }
}
