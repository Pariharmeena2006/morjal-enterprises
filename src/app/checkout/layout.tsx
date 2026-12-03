import type { ReactNode } from 'react'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Checkout',
  description: 'Complete your MORJAL Enterprises order securely.',
  path: '/checkout',
  noindex: true,
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
