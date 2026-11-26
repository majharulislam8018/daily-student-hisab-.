import type { Metadata, Viewport } from "next";
import "./globals.css";
import RegisterSW from "./register-sw";

export const metadata: Metadata = {
  title: "Student Hisab",
  description: "A simple offline-first student finance tracker",
  manifest: "/manifest.json",
};
export const viewport: Viewport = {
  themeColor: "#116149",
  width: "device-width",
  initialScale: 1,
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="bn"><body>{children}<RegisterSW /></body></html>;
}