import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { StableFavicon } from "@/components/stable-favicon";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SITE_NAME } from "@/lib/utils";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} | Premium Luxury Fashion`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Premium luxury fashion store. Senator suits, agbada, ankara, and music-star inspired styles for children, men, and women.",
  keywords: [
    "luxury fashion",
    "senator suit",
    "agbada",
    "ankara",
    "West African fashion",
    SITE_NAME,
  ],
  openGraph: {
    title: `${SITE_NAME} | Premium Luxury Fashion`,
    description: "Luxury fashion inspired by music-star culture — children's, men's, and women's wear.",
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body>
        <StableFavicon />
        <Providers>
          <Header />
          <main className="min-h-screen bg-page">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
