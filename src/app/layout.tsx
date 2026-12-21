import { SiteHeader } from "@/components/SiteHeader";
import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_NAME, SITE_URL, pageMetadata } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...pageMetadata({ title: `${SITE_NAME} – Free Interactive Icons & Animated SVGs`, path: "/" }),
  metadataBase: new URL(SITE_URL),
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  applicationName: SITE_NAME,
  keywords: ["icons", "animated icons", "SVG icons", "React icons", "Vue icons", "Svelte icons", "icon library", "web components"],
  authors: [{ name: "Shubh Singh", url: "https://github.com/soshubh" }],
  creator: "Shubh Singh",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="mx-auto flex min-h-full w-full max-w-5xl flex-col px-4 sm:px-6">
        <SiteHeader />
        {children}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window,document,"clarity","script","zw4x7xe8ho");`}
        </Script>
      </body>
    </html>
  );
}
