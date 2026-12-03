import type { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'
import { getSiteUrl } from '@/lib/seo'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl()
  const staticRoutes = [
    '', '/products', '/about', '/contact', '/faq', '/news', '/owner',
    '/cancellation-policy', '/privacy-policy', '/refund-policy',
    '/return-policy', '/shipping-policy', '/terms-and-conditions',
  ].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.7,
  }))

  try {
    const [products, articles] = await Promise.all([
      prisma.product.findMany({
        where: { isPublished: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.news.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
      }),
    ])
    const productRoutes = products.map((product) => ({
      url: `${base}/products/${product.slug}`,
      lastModified: product.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))
    const articleRoutes = articles.map((article) => ({
      url: `${base}/news/${article.slug}`,
      lastModified: article.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))
    return [...staticRoutes, ...productRoutes, ...articleRoutes]
  } catch {
    return staticRoutes
  }
}
