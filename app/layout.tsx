
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./components/global/Navbar";
import Footer from "./components/global/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lasata.com.np"),

  title: {
    default: "Lasata Department Stores | Quality Products in Nepal",
    template: "%s | Lasata Department Stores",
  },

  description:
    "Discover quality products at Lasata Department Stores. Explore our products, services, and shopping experience in Nepal.",

  applicationName: "Lasata Department Stores",

  keywords: [
    "Lasata",
    "Lasata Department Stores",
    "Lasata Nepal",
    "Department Store Nepal",
    "Shopping in Nepal",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Lasata Department Stores",
    description:
      "Discover quality products and a better shopping experience with Lasata Department Stores.",
    url: "https://lasata.com.np",
    siteName: "Lasata Department Stores",
    locale: "en_NP",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Lasata Department Stores",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Lasata Department Stores",
    description:
      "Discover quality products at Lasata Department Stores.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
