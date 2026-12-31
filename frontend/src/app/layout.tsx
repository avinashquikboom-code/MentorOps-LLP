import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#001c2e",
};

export const metadata: Metadata = {
  title: "MentorOps LLP | Industrial HVAC Engineering & Process Cooling Solutions",
  description:
    "End-to-end industrial HVAC engineering solutions from Vadodara, Gujarat — assessment, design, monitoring, installation, testing, and lifecycle operations for manufacturing, pharma, and utility facilities.",
  keywords: [
    "Industrial HVAC",
    "Process Cooling",
    "Chiller Plant Engineering",
    "HVAC Vadodara Gujarat",
    "Utilities Engineering",
    "Pharmaceutical HVAC",
    "MentorOps LLP",
  ],
  authors: [{ name: "MentorOps LLP" }],
  openGraph: {
    title: "MentorOps LLP | Engineering Performance Beyond Temperature Control",
    description:
      "Complete lifecycle industrial HVAC solutions — from project planning to long-term plant performance.",
    type: "website",
    locale: "en_IN",
    siteName: "MentorOps LLP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth antialiased`}>
      <body className="min-h-[100dvh] bg-white text-[#0f2536] flex flex-col">
        {children}
      </body>
    </html>
  );
}
