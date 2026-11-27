import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/env";
import { themeScript } from "@/components/ThemeToggle";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} | سفير — خطط رحلتك معنا`, template: `%s | ${SITE_NAME}` },
  description: "سفير للسفر: نخطط رحلتك ونرسل لك الخطة والتكاليف على واتساب. سياحة علاجية، دينية، عائلية وكل أنواع السياحة.",
  openGraph: { type: "website", locale: "ar_AR", siteName: SITE_NAME },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0A2540" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&family=Inter:wght@400;500;600;700&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
