'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { META_PIXEL_ID, pixelEnabled, trackPageView } from '@/lib/meta-pixel'

/** Global Meta Pixel loader. Skips /admin routes entirely. */
export default function MetaPixel() {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith('/admin')
  const lastPath = useRef<string | null>(null)

  // PageView on initial load + SPA navigations (deduped by pathname)
  useEffect(() => {
    if (!pixelEnabled || isAdmin) return
    if (lastPath.current === pathname) return
    lastPath.current = pathname ?? null
    // Small delay so fbq queue exists after script load
    const t = setTimeout(trackPageView, 300)
    return () => clearTimeout(t)
  }, [pathname, isAdmin])

  if (!pixelEnabled || isAdmin) return null

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
          n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
          document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${META_PIXEL_ID}');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{ display: 'none' }} alt="" src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`} />
      </noscript>
    </>
  )
}
