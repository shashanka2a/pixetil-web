import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "100 900",
  variable: "--inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pixetil — Photo culling and delivery for photographers",
  description:
    "Review a shoot, compare frames, match client picks, and export the final set. Pixetil runs offline on Mac and Windows.",
};
export const viewport: Viewport = { themeColor: "#101112" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
