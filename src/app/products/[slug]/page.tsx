import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import ProductDetailClient, { type ProductDetail } from '@/components/product-detail'
import { absoluteUrl, pageMetadata, SITE_NAME } from '@/lib/seo'

export const revalidate = 300

const productSelect = {
  id: true,
  name: true,
  slug: true,
  shortDescription: true,
  description: true,
  sellingPrice: true,
  mrp: true,
  stockQuantity: true,
  isOutOfStock: true,
  category: true,
  brand: true,
  sku: true,
  features: true,
  specifications: true,
  applications: true,
  material: true,
  dimensions: true,
  weight: true,
  safetyInstructions: true,
  warranty: true,
  faq: true,
  shippingInfo: true,
  videoUrl: true,
  images: {
    select: { url: true, alt: true },
    orderBy: { order: 'asc' as const },
  },
} as const

async function getProduct(slug: string): Promise<ProductDetail | null> {
  try {
    return await prisma.product.findFirst({
      where: { slug, isPublished: true },
      select: productSelect,
    })
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = await getProduct(params.slug)
  if (!product) {
    return pageMetadata({ title: 'Product not found', description: 'This product is not available.', path: `/products/${params.slug}`, noindex: true })
  }
  const image = product.images[0]?.url
  const meta = pageMetadata({
    title: `${product.name} — Buy Online`,
    description: product.shortDescription || `${product.name} from ${SITE_NAME}. ${product.category}.`,
    path: `/products/${product.slug}`,
    ...(image ? { image } : {}),
  })
  return meta
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug)
  if (!product) notFound()

  let relatedProducts: ProductDetail[] = []
  try {
    relatedProducts = await prisma.product.findMany({
      where: { isPublished: true, category: product.category, id: { not: product.id } },
      select: productSelect,
      orderBy: { createdAt: 'desc' },
      take: 4,
    })
  } catch {
    relatedProducts = []
  }

  const settings = await prisma.websiteSettings.findFirst().catch(() => null)
  const whatsappNumber = settings?.whatsappNumber || ''

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription || product.description || undefined,
    sku: product.sku || undefined,
    brand: product.brand ? { '@type': 'Brand', name: product.brand } : undefined,
    image: product.images.map((image) => image.url),
    url: absoluteUrl(`/products/${product.slug}`),
    offers: {
      '@type': 'Offer',
      url: absoluteUrl(`/products/${product.slug}`),
      priceCurrency: 'INR',
      price: product.sellingPrice,
      availability: product.isOutOfStock || product.stockQuantity < 1
        ? 'https://schema.org/OutOfStock'
        : 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
        whatsappNumber={whatsappNumber}
      />
    </>
  )
}
