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
  title: "MentorOps LLP | Admin Panel & CMS",
  description:
    "MentorOps LLP content management system, enquiries, consultations, media library, and SEO dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-[100dvh] bg-[#f4f7f9] text-[#0f2536]">
        {children}
      </body>
    </html>
  );
}
