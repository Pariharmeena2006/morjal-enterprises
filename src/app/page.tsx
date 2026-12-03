import HomePage from '@/components/home-page'
import { prisma } from '@/lib/prisma'
import { pageMetadata } from '@/lib/seo'
import type { HomePageData } from '@/components/home-page'

export const revalidate = 300

const homeTitle = 'MORJAL Enterprises - Electrical Safety Products & PPE'

export const metadata = {
  ...pageMetadata({
    title: homeTitle,
    description:
      'Shop electrical safety equipment, PPE and workplace protection essentials from MORJAL Enterprises, Kaprain, Bundi, Rajasthan. Pan-India delivery and WhatsApp ordering.',
    path: '/',
  }),
  // The root segment does not pick up the layout title template, so set it absolutely.
  title: { absolute: homeTitle },
}

async function getHomeData(): Promise<HomePageData> {
  const [products, banners, settings] = await Promise.all([
    prisma.product
      .findMany({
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
          featured: true,
          images: {
            select: { url: true, alt: true },
            orderBy: { order: 'asc' },
          },
        },
        orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
      })
      .catch(() => []),
    prisma.banner
      .findMany({
        where: { isEnabled: true },
        orderBy: { order: 'asc' },
        select: {
          id: true,
          title: true,
          description: true,
          buttonText: true,
          buttonUrl: true,
          desktopImageUrl: true,
          mobileImageUrl: true,
          isEnabled: true,
          order: true,
        },
      })
      .catch(() => []),
    prisma.websiteSettings.findFirst().catch(() => null),
  ])

  return {
    products,
    banners,
    settings: settings
      ? {
          homeHeroFirstLine: settings.homeHeroFirstLine,
          homeHeroSecondLine: settings.homeHeroSecondLine,
          homeHeroDescription: settings.homeHeroDescription,
          homeFeaturedTitle: settings.homeFeaturedTitle,
          homeFeaturedDescription: settings.homeFeaturedDescription,
          homeFeaturedVisible: settings.homeFeaturedVisible,
          homeVideosVisible: settings.homeVideosVisible,
        }
      : null,
  }
}

export default async function Home() {
  const data = await getHomeData()
  return <HomePage {...data} />
}
