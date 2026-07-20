import type React from "react"
import type { Metadata } from "next"
import { Noto_Serif_Display, Kumbh_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ScrollToTop } from "@/components/scroll-to-top"
import { AccessibilityProvider } from "@/contexts/accessibility-context"
import { AccessibilityPanel } from "@/components/accessibility-panel"
import "./globals.css"

// Updated fonts to Noto Serif Display and Kumbh Sans per brand guidelines
const _notoSerifDisplay = Noto_Serif_Display({ subsets: ["latin"], variable: "--font-noto-serif" })
const _kumbhSans = Kumbh_Sans({ subsets: ["latin"], variable: "--font-kumbh" })

export const metadata: Metadata = {
  title: "ALH Senior Solutions | Compassionate Senior Living Guidance",
  description:
    "Expert help finding the perfect Assisted Living or Memory Care community in St. Louis. 100% Free for families.",
  generator: "v0.app",
  icons: {
    icon: "/images/logo-alhss.png",
    apple: "/images/logo-alhss.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <AccessibilityProvider>
          <ScrollToTop />
          {children}
          <AccessibilityPanel />
        </AccessibilityProvider>
        <Analytics />
      </body>
    </html>
  )
}
