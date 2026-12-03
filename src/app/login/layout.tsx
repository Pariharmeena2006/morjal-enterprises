import type { ReactNode } from 'react'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Customer Login',
  description: 'Sign in to your MORJAL Enterprises account.',
  path: '/login',
  noindex: true,
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
