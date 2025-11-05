import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { PWAInstaller, PWAStatus } from "@/components/pwa-installer";
import { ErrorBoundary } from "@/components/error-boundary";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://ku-assistant.vercel.app"
  ),
  title: "Asisten Virtual Khoiru Ummah",
  description:
    "Asisten virtual bertenaga AI untuk sekolah Khoiru Ummah. Dapatkan bantuan instan untuk informasi sekolah dan konsultasi.",
  manifest: "/site.webmanifest",
  keywords: [
    "Khoiru Ummah",
    "Asisten Virtual",
    "AI",
    "Sekolah",
    "Pendidikan",
    "Chat",
    "Asisten",
    "Indonesia",
  ],
  authors: [{ name: "Khoiru Ummah" }],
  creator: "Khoiru Ummah",
  publisher: "Khoiru Ummah",
  robots: "index, follow",
  openGraph: {
    type: "website",
    title: "Asisten Virtual Khoiru Ummah",
    description: "Asisten virtual bertenaga AI untuk sekolah Khoiru Ummah",
    siteName: "Asisten KU",
    images: [
      {
        url: "/images/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "Logo Asisten KU",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Asisten Virtual Khoiru Ummah",
    description: "Asisten virtual bertenaga AI untuk sekolah Khoiru Ummah",
    images: ["/images/android-chrome-512x512.png"],
  },
  icons: {
    icon: [
      { url: "/images/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      {
        url: "/images/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    other: [
      {
        rel: "android-chrome",
        url: "/images/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        rel: "android-chrome",
        url: "/images/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#8B5CF6" },
    { media: "(prefers-color-scheme: dark)", color: "#9F7AEA" },
  ],
  colorScheme: "light dark",
  initialScale: 1,
  width: "device-width",
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
        {/* PWA Meta Tags */}
        <meta name="application-name" content="Asisten KU" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-mobile-web-app-title" content="Asisten KU" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#8B5CF6" />
        <meta name="msapplication-tap-highlight" content="no" />
        <meta name="format-detection" content="telephone=no" />

        {/* Favicon Links */}
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/images/favicon-16x16.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/images/favicon-32x32.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/images/apple-touch-icon.png"
        />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Additional PWA Meta Tags */}
        <meta
          name="mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-touch-fullscreen" content="yes" />
        <meta name="full-screen" content="yes" />
        <meta name="browsermode" content="application" />

        {/* Microsoft Tiles */}
        <meta
          name="msapplication-TileImage"
          content="/images/android-chrome-192x192.png"
        />
        <meta name="msapplication-config" content="none" />
      </head>
      <body className={cn("font-body antialiased")}>
        <ErrorBoundary>
          {children}
          <Toaster />
          <PWAInstaller />
          <PWAStatus />
        </ErrorBoundary>
      </body>
    </html>
  );
}
