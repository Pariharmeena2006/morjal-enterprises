import type { ReactNode } from 'react'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Track Your Order',
  description: 'Track your MORJAL Enterprises order status and delivery.',
  path: '/track-order',
  noindex: true,
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
