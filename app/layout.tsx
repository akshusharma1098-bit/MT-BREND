import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { MobileMenu } from "@/components/MobileMenu";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchOverlay } from "@/components/SearchOverlay";
import { QuickView } from "@/components/QuickView";
import { CustomCursor } from "@/components/CustomCursor";
import { Footer } from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MT BREND | Wear Your Identity",
    template: "%s | MT BREND",
  },
  description:
    "Luxury editorial fashion house and 3D digital showroom offering architectural tailoring, womenswear, menswear, Italian leather footwear, and accessories.",
  keywords: [
    "MT BREND",
    "luxury fashion",
    "contemporary clothing",
    "menswear",
    "womenswear",
    "leather sneakers",
    "editorial fashion India",
  ],
  openGraph: {
    title: "MT BREND | Wear Your Identity",
    description:
      "Wear Your Identity. Explore the 2026 MT BREND digital showroom.",
    type: "website",
    siteName: "MT BREND",
    images: ["/images/mt-brend-logo.jpg"],
  },
  icons: {
    icon: "/images/mt-brend-logo.jpg",
    apple: "/images/mt-brend-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-[#F8F2E7] text-[#111111] antialiased flex flex-col">
        <StoreProvider>
          <CustomCursor />
          <AnnouncementBar />
          <Navbar />
          <MobileMenu />
          <CartDrawer />
          <SearchOverlay />
          <QuickView />
          <main className="flex-1">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
