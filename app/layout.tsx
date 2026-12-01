import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Zuptos", template: "%s | Zuptos" },
  description: "Gestão de pagamentos, produtos e saques.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/zuptos-logo-192.png", apple: "/zuptos-logo-touch.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#080808" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}<Toaster richColors position="top-right" /></body></html>;
}
