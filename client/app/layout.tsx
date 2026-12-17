import type { Metadata } from "next"
import { Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"

import { Nav } from "@/components/nav/nav"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: {
    template: "%s | Shop Template",
    default: "Shop Template",
  },
  description:
    "Shop storefront template with admin dashboard built with Next.js, Express, and PostgreSQL.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.className} min-h-screen antialiased`}
    >
      <body className="flex flex-col">
        <ThemeProvider>
          <TooltipProvider>
            <Nav />
            <main className="flex min-w-0 flex-1 flex-col">{children}</main>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
