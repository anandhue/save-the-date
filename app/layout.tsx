import type { Metadata } from "next";
import { Lora, Inter, Caveat } from "next/font/google";
import "./globals.css";

const heading = Lora({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const intro = Caveat({
  subsets: ["latin"],
  variable: "--font-intro",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://akshaysneha.online"),

  title: "Akshay & Sneha | Save the Date",

  description:
    "Join us as we begin forever. Save the Date • 23 August 2026.",

  keywords: [
    "Wedding",
    "Save the Date",
    "Akshay",
    "Sneha",
    "Wedding Invitation",
  ],

  authors: [
    {
      name: "Akshay & Sneha",
    },
  ],

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },

  openGraph: {
    title: "Akshay & Sneha | Save the Date",

    description:
      "Join us as we begin forever. Save the Date • 23 August 2026.",

    url: "https://akshaysneha.online",

    siteName: "Akshay & Sneha",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Akshay & Sneha Wedding Invitation",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Akshay & Sneha | Save the Date",

    description:
      "Join us as we begin forever. Save the Date • 23 August 2026.",

    images: ["/og-image.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${heading.variable} ${body.variable} ${intro.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
