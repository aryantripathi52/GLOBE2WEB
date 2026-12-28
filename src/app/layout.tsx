import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { SITE_CONFIG } from "@/config/site";
import { absoluteUrl, buildPageMetadata, getSiteUrl } from "@/lib/seo";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { InquiryProvider } from "@/components/inquiry-provider";
import { SiteHeader } from "@/components/site-header";
import { StickyFooter } from "@/components/sticky-footer";
import { ContactDrawer } from "@/components/contact-drawer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0d10" },
    { media: "(prefers-color-scheme: light)", color: "#f7f5f0" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  applicationName: SITE_CONFIG.brand,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
    shortcut: ["/favicon.ico"],
  },
  ...buildPageMetadata({
    title: "Glode2Web — Glow + Code Web Design & Engineering Studio",
    description:
      "Glode2Web blends radiant UI/UX design (Glow), clean Next.js engineering (Code), and high-speed technical SEO to launch websites built to convert.",
    path: "/",
  }),
  verification: gscVerification ? { google: gscVerification } : undefined,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${getSiteUrl()}/#organization`,
      name: SITE_CONFIG.brand,
      legalName: SITE_CONFIG.legalName,
      url: absoluteUrl("/"),
      email: SITE_CONFIG.email,
      description: SITE_CONFIG.seo.description,
      logo: absoluteUrl(SITE_CONFIG.logo),
      image: absoluteUrl("/opengraph-image"),
      sameAs: SITE_CONFIG.socials
        .map((s) => s.href)
        .filter((href) => {
          try {
            return new URL(href).pathname.replace(/\//g, "").length > 0;
          } catch {
            return false;
          }
        }),
    },
    {
      "@type": "WebSite",
      "@id": `${getSiteUrl()}/#website`,
      url: absoluteUrl("/"),
      name: SITE_CONFIG.brand,
      description: SITE_CONFIG.seo.description,
      publisher: { "@id": `${getSiteUrl()}/#organization` },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-[100svh] bg-bg font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[6px] focus:bg-accent focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-accent-ink"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <ThemeProvider>
          <SmoothScrollProvider>
            <InquiryProvider>
              <SiteHeader />
              <main
                id="main-content"
                className="theme-surface relative z-10 min-h-[100svh] bg-bg"
              >
                {children}
              </main>
              <StickyFooter />
              <ContactDrawer />
            </InquiryProvider>
          </SmoothScrollProvider>
        </ThemeProvider>

        {gaId ? (
          <>
            <Script
              id="ga4-script"
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}

        {clarityId ? (
          <Script id="clarity-init" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${clarityId}");`}
          </Script>
        ) : null}
      </body>
    </html>
  );
}
