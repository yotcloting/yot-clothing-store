import type { Metadata, Viewport } from "next";
import "./globals.css";
import PwaRegister from "./pwa-register";
export const metadata: Metadata = {
  title: "YOT CLOTHING — Everyday, Elevated",
  description: "Prendas esenciales para todos. YOT CLOTHING.",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "YOT MANAGER" },
  icons: { icon: [{ url: "/icons/yot-manager.svg", type: "image/svg+xml" }], apple: "/icons/yot-manager.svg" },
};
export const viewport: Viewport = { themeColor: "#171715", width: "device-width", initialScale: 1 };
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="es"><body><PwaRegister />{children}</body></html>;
}
