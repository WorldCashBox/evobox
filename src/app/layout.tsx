import type { Metadata } from "next";
import localFont from "next/font/local";
import { YandexMetrika } from "@/components/analytics/YandexMetrika";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { ClientShell } from "@/components/layout/ClientShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/data/site";
import { baseUrl } from "@/lib/seo";
import { organizationJsonLd } from "@/lib/schema";
import "./globals.css";

const yandexVerification = process.env.YANDEX_WEBMASTER_VERIFICATION?.trim();

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: `%s · ${siteConfig.siteName}`,
  },
  description: siteConfig.seo.defaultDescription,
  keywords: [...siteConfig.seo.keywords],
  authors: [{ name: siteConfig.siteName }],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: baseUrl,
    siteName: siteConfig.siteName,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [
      {
        url: `${baseUrl.replace(/\/$/, "")}${siteConfig.seo.ogImage}`,
        width: 1200,
        height: 630,
        alt: siteConfig.siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [`${baseUrl.replace(/\/$/, "")}${siteConfig.seo.ogImage}`],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: baseUrl },
  ...(yandexVerification
    ? {
        verification: {
          yandex: yandexVerification,
          google: "x758QRWXvTuQ23CFLSjjeCgkx1I6UI5BOr5NpgUhhgE",
        },
      }
    : {
        verification: {
          google: "x758QRWXvTuQ23CFLSjjeCgkx1I6UI5BOr5NpgUhhgE",
        },
      }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} min-h-screen font-[family-name:var(--font-geist-sans),system-ui,sans-serif] antialiased`}
      >
        <JsonLd data={organizationJsonLd()} />
        <YandexMetrika />
        <GoogleAnalytics />
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
