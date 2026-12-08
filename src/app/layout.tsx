import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import {
  Geist_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { TawkToWidget } from "@/components/TawkToWidget";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { PwaRegister } from "@/components/PwaRegister";
import { getCategories } from "@/lib/woocommerce";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#121619",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://smartsolution-bd.com"),
  applicationName: "SMART",
  appleWebApp: {
    capable: true,
    title: "SMART",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: "/icons/icon-192x192.png",
    apple: "/apple-touch-icon.png",
  },
  title: {
    default:
      "Smart Solution | Industrial Sewing Machine and Spare Parts Supplier in Bangladesh.",
    template:
      "%s - Smart Solution | Industrial Sewing Machine and Spare Parts Supplier in Bangladesh.",
  },
  description:
    "We are able to supply all kinds of sewing machines and original Spare Parts including YAMATO, JUKI, INVENTEX CAD/CAM, MERROW, SUPREME, HASHIMA, EFATECH, Jam International, CNDING, GBOS LASER, MKJ, HO-HSING, WEISHI, NISHO, RACING, SIRUBA, EASTMAN, NAOMOTO, SICAMA, GOANG LIH in Bangladesh.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-video-preview": -1,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    url: "https://smartsolution-bd.com/",
    siteName:
      "Smart Solution | Industrial Sewing Machine and Spare Parts Supplier in Bangladesh.",
    title:
      "Home - Smart Solution | Industrial Sewing Machine and Spare Parts Supplier in Bangladesh.",
    description:
      "Shop industrial sewing machines, servo motors, fusing belts, and genuine spare parts for JUKI, YAMATO, EFATECH, NAOMOTO, WEISHI, Racing, Hashima, and Eastman in Bangladesh.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Home - Smart Solution | Industrial Sewing Machine and Spare Parts Supplier in Bangladesh.",
    description:
      "Shop industrial sewing machines, servo motors, fusing belts, and genuine spare parts for JUKI, YAMATO, EFATECH, NAOMOTO, WEISHI, Racing, Hashima, and Eastman in Bangladesh.",
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const categories = await getCategories();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${playfair.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col overflow-x-hidden bg-[#f8faf7] text-[#1f2428]"
      >
        <WishlistProvider>
          <CartProvider>
            <Header categories={categories} />
            <CartDrawer />
            <main className="flex-1 pb-20 md:pb-0">{children}</main>
            <Footer />
            <Suspense fallback={null}>
              <MobileBottomNav />
            </Suspense>
            <TawkToWidget />
            <PwaRegister />
          </CartProvider>
        </WishlistProvider>
      </body>
    </html>
  );
}
