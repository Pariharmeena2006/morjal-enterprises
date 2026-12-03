import type { ReactNode } from 'react'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Contact Us',
  description: 'Contact MORJAL Enterprises for product enquiries, bulk orders and support. Call, email or WhatsApp us — Kaprain, Bundi, Rajasthan.',
  path: '/contact',
  noindex: false,
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
