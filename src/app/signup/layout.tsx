import type { ReactNode } from 'react'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Create Account',
  description: 'Create a MORJAL Enterprises account to manage orders and addresses.',
  path: '/signup',
  noindex: true,
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
