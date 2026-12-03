import type { ReactNode } from 'react'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Shopping Cart',
  description: 'Review the items in your MORJAL Enterprises cart.',
  path: '/cart',
  noindex: true,
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
