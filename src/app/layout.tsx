import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/site-chrome";
import AuthSessionProvider from "@/components/auth/session-provider";
import MetaPixel from "@/components/meta-pixel";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'https://morjalenterprises.in'),
  title: {
    default: 'MORJAL Enterprises - Electrical Safety Products',
    template: '%s | MORJAL Enterprises',
  },
  description: 'Premium electrical safety equipment and PPE for industrial and workplace safety. Shop online with WhatsApp ordering and pan-India delivery.',
  openGraph: {
    siteName: 'MORJAL Enterprises',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'MORJAL Enterprises',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Kaprain',
                addressLocality: 'Bundi',
                addressRegion: 'Rajasthan',
                postalCode: '323301',
                addressCountry: 'IN',
              },
            }),
          }}
        />
        <AuthSessionProvider>
          <MetaPixel />
          <SiteChrome>{children}</SiteChrome>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
