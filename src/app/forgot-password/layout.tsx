import type { ReactNode } from 'react'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Forgot Password',
  description: 'Reset your MORJAL Enterprises account password.',
  path: '/forgot-password',
  noindex: true,
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
