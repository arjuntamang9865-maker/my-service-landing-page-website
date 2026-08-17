import "./globals.css";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta"
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces"
});

export const metadata: Metadata = {
  title: {
    default: "Digital Badri | Free AI Marketing Consultation",
    template: "%s | Digital Badri"
  },
  description:
    "Book a free AI marketing consultation and get a customized digital marketing plan for your business.",
  openGraph: {
    title: "Digital Badri | Free AI Marketing Consultation",
    description:
      "Get a free AI marketing plan for your business and leave with a clear next step.",
    siteName: "Digital Badri",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Digital Badri free AI marketing consultation"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Badri | Free AI Marketing Consultation",
    description:
      "Get a free AI marketing plan for your business and leave with a clear next step."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} ${fraunces.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
