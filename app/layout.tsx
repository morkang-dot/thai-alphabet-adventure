import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ผจญภัยเมืองพยัญชนะไทย 44 ตัว",
  description: "เว็บเกมเรียนรู้พยัญชนะไทยสำหรับเด็ก",
  applicationName: "เมืองพยัญชนะไทย",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "เมืองพยัญชนะ" },
  icons: { icon: "/assets/icon-192.png", apple: "/assets/icon-192.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#168fd3",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
