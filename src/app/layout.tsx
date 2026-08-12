import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

const SITE_URL = "https://hostpro-rental-consulting.amsitservices.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HostPro Rental Consulting — Short-Term Rental Revenue & Hospitality Experts",
    template: "%s | HostPro Rental Consulting",
  },
  description:
    "HostPro Rental Consulting helps property owners maximize occupancy, revenue, and five-star guest experiences with listing optimization, dynamic pricing, guest experience systems, cleaning operations, marketing, compliance, and owner training.",
  keywords: [
    "short-term rental consulting",
    "Airbnb management",
    "Vrbo optimization",
    "dynamic pricing",
    "vacation rental revenue",
    "guest experience",
    "hosting services",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "HostPro Rental Consulting",
    title: "HostPro Rental Consulting — Short-Term Rental Revenue & Hospitality Experts",
    description:
      "Maximize occupancy, revenue, and guest experience for your short-term rental with HostPro's proven consulting systems.",
    images: [{ url: "/images/og.jpg", width: 1200, height: 675, alt: "HostPro Rental Consulting" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HostPro Rental Consulting",
    description: "Short-term rental revenue & hospitality experts.",
    images: ["/images/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f4c5c",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="min-h-dvh font-sans">
        {/* Soft gradient blobs behind content */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="blob -top-[10%] -left-[10%] size-[42rem] bg-primary/20" />
          <div className="blob top-[28%] -right-[15%] size-[36rem] bg-accent/20" />
          <div className="blob -bottom-[18%] left-[18%] size-[34rem] bg-primary/15" />
        </div>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
