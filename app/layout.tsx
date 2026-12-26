import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "YOT CLOTHING — Everyday, Elevated", description: "Prendas esenciales para todos. YOT CLOTHING." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="es"><body>{children}</body></html>; }
