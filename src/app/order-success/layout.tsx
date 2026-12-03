import type { ReactNode } from 'react'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Order Confirmed',
  description: 'Your MORJAL Enterprises order has been placed.',
  path: '/order-success',
  noindex: true,
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
