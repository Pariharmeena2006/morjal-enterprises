import type { ReactNode } from 'react'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Reset Password',
  description: 'Choose a new password for your MORJAL Enterprises account.',
  path: '/reset-password',
  noindex: true,
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
