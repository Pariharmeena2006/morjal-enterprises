import ProductsBrowser from '@/components/products-browser'
import { prisma } from '@/lib/prisma'
import { pageMetadata } from '@/lib/seo'
import type { ProductListItem } from '@/components/products-browser'

export const revalidate = 300

export const metadata = pageMetadata({
  title: 'Shop Electrical Safety Products',
  description:
    'Browse MORJAL Enterprises’ range of electrical safety equipment, PPE and workplace protection products. Filter by category, compare prices and order online.',
  path: '/products',
})

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string }
}) {
  let products: ProductListItem[] = []
  try {
    products = await prisma.product.findMany({
      where: { isPublished: true },
      select: {
        id: true,
        name: true,
        slug: true,
        shortDescription: true,
        sellingPrice: true,
        mrp: true,
        stockQuantity: true,
        isOutOfStock: true,
        category: true,
        images: {
          select: { url: true, alt: true },
          orderBy: { order: 'asc' },
        },
      },
      orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
    })
  } catch {
    products = []
  }

  return <ProductsBrowser initialProducts={products} initialCategory={searchParams?.category || 'all'} />
}
