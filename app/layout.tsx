import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { BottomNavigation } from "@/components/navigation"
import { Suspense } from "react"
import { AuthProvider } from "@/contexts/auth-context"

export const metadata: Metadata = {
  title: "DonoGram - Social Giving Platform",
  description: "Connect with causes that matter. Share your impact. Build a community of changemakers.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <AuthProvider>
          <Suspense fallback={null}>
            {children}
            <BottomNavigation />
          </Suspense>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
