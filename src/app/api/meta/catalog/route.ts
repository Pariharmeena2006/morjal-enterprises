import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

const SITE_URL = (process.env.NEXTAUTH_URL || 'https://morjalenterprises.in').replace(/\/$/, '')

// Meta commerce policy denylist — weapons, self-defense weapons and regulated items.
// Anything matching is excluded by default; only ordinary safety/home products ship in the feed.
const DENYLIST = /shock|stun|taser|baton|weapon|gun|firearm|pistol|rifle|knife|blade|pepper\s*spray|mace|dart|sling|crossbow|ammo|bullet|electro\s*shock|paralyzer|self[-\s]?defen[cs]e\s*(weapon|device|product)|combat|brass\s*knuckle/i

function csvEscape(value: string) {
  if (/[",\n\r]/.test(value)) return `"${value.replace(/"/g, '""')}"`
  return value
}

function stripHtml(html: string) {
  return html
    .replace(/<[^>]*>/g, ' ')
    // strip Markdown syntax for clean plain-text feed descriptions
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_~`#>|-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function inr(value: number) {
  return `${value.toFixed(2)} INR`
}

export async function GET(request: NextRequest) {
  try {
    const products = await prisma.product.findMany({
      where: { isPublished: true },
      include: { images: { orderBy: { order: 'asc' }, take: 1 } },
      orderBy: { createdAt: 'desc' },
    })

    const rows = products
      .filter((p) => !DENYLIST.test(`${p.name} ${p.shortDescription} ${p.category}`))
      .map((p) => {
        const inStock = p.stockQuantity > 0 && !p.isOutOfStock
        const hasDiscount = Boolean(p.mrp && p.mrp > p.sellingPrice)
        const imageUrl = p.images[0]?.url
        const absoluteImage = imageUrl
          ? imageUrl.startsWith('http') ? imageUrl : `${SITE_URL}${imageUrl.startsWith('/') ? '' : '/'}${imageUrl}`
          : ''
        return [
          p.id,                                        // matches Pixel content_ids
          p.name,
          stripHtml(p.description || p.shortDescription || p.name).slice(0, 5000),
          inStock ? 'in_stock' : 'out_of_stock',
          'new',
          inr(p.mrp && p.mrp > p.sellingPrice ? p.mrp : p.sellingPrice),
          hasDiscount ? inr(p.sellingPrice) : '',
          `${SITE_URL}/products/${p.slug}`,
          absoluteImage,
          p.brand || 'MORJAL Enterprises',
        ]
      })
      .filter((r) => r[9]) // require an image for Meta catalog eligibility

    const header = ['id', 'title', 'description', 'availability', 'condition', 'price', 'sale_price', 'link', 'image_link', 'brand']
    const csv = [header, ...rows].map((r) => r.map((c) => csvEscape(String(c ?? ''))).join(',')).join('\r\n')

    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'inline; filename="morjal-meta-catalog.csv"',
        'Cache-Control': 'public, max-age=300',
      },
    })
  } catch (error) {
    console.error('Meta catalog feed failed:', error instanceof Error ? error.name : 'UnknownError')
    return NextResponse.json({ error: 'Feed unavailable' }, { status: 500 })
  }
}
