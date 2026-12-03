import type { ReactNode } from 'react'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Verify Email',
  description: 'Verify your MORJAL Enterprises account email address.',
  path: '/verify-email',
  noindex: true,
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
