import type { ReactNode } from 'react'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Login with OTP',
  description: 'Sign in to your MORJAL Enterprises account with a one-time password.',
  path: '/login-otp',
  noindex: true,
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
