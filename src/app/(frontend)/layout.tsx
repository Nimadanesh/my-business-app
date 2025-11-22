import CheckUserToken from "@/components/auth/CheckUserToken";
import { QueryProvider } from "@/components/query-provider";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { getLocalApi } from "@/lib/getLocalApi";
import { Metadata } from "next";
import Script from "next/script";
import React from "react";
import { Toaster } from "react-hot-toast";
import HolyLoader from "holy-loader";
import UnsupportedBrowserNotification from "@/components/UnsupportedBrowserNotification";
import "./global.css";

const isProduction = process.env.NODE_ENV === "production";
const APP_URL = isProduction
  ? process.env.NEXT_PUBLIC_SERVER_URL_PRODUCTION!
  : process.env.NEXT_PUBLIC_SERVER_URL!;

export async function generateMetadata(): Promise<Metadata> {
  const localApi = await getLocalApi();
  const appSetting = await localApi.findGlobal({ slug: "app-setting" });

  return {
    title: {
      template: `%s | ${appSetting.app_title || ""}`,
      default: appSetting.app_title || "",
    },
    description: appSetting.app_description || "",
    metadataBase: new URL(APP_URL),
    alternates: {
      canonical: "/",
    },
    robots: {
      index: false,
      follow: false,
    },
    icons:
      appSetting?.favicon && typeof appSetting.favicon !== "string" && appSetting.favicon.url
        ? {
            icon: appSetting.favicon.url,
          }
        : undefined,
    viewport: {
      width: "device-width",
      initialScale: 1,
      maximumScale: 1,
    },
    openGraph: {
      title: appSetting.app_title || "",
      description: appSetting.app_description || "",
      url: APP_URL,
      siteName: appSetting.app_title || "",
      images:
        appSetting.og_image && typeof appSetting.og_image !== "string" && appSetting.og_image.url
          ? [
              {
                url: appSetting.og_image.url || "",
                width: 1200,
                height: 630,
                alt: appSetting.app_title || "",
              },
            ]
          : [],
      locale: "fa_IR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: appSetting.app_title || "",
      description: appSetting.app_description || "",
      images:
        appSetting.og_image && typeof appSetting.og_image !== "string"
          ? [
              {
                url: appSetting.og_image.url || "",
                width: 1200,
                height: 630,
                alt: appSetting.app_title || "",
              },
            ]
          : [],
    },
  };
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;

  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <UnsupportedBrowserNotification />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MEASUREMENT_ID"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-MEASUREMENT_ID');
          `}
        </Script>

        <QueryProvider>
          <ThemeProvider>
            <CheckUserToken />
            <div className="md:max-w-screen-sm mx-auto">
              <HolyLoader dir="rtl" color="#197fe6" height="0.2rem" showSpinner={false} />
              {children}
            </div>
            <Toaster />
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
