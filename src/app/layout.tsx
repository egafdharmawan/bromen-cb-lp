import type { Metadata } from "next";
import "./globals.css";

// Replace with your actual Cloudinary image URL (PNG, SVG, or ICO)
const CLOUDINARY_FAVICON_URL = "https://media.bromen.id/static/reseller/favicon.png";

export const metadata: Metadata = {
  title: "Bromen Reseller 2026",
  description: "Program Reseller Bromen 2026",
  icons: {
    icon: CLOUDINARY_FAVICON_URL,
    shortcut: CLOUDINARY_FAVICON_URL,
    apple: CLOUDINARY_FAVICON_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}