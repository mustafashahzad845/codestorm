import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const displayFont = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const bodyFont = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const monoFont = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ElectriSave — Know your power. Cut your bill.",
  description:
    "ElectriSave shows area-wise load-shedding schedules, audits every appliance in your home, flags heavy loads during peak hours with the 80W rule, and suggests lower-watt swaps to cut your electricity bill.",
  keywords: [
    "ElectriSave",
    "load shedding schedule",
    "electricity bill savings",
    "peak hours",
    "80W rule",
    "appliance wattage",
    "energy saving app",
  ],
};

export const viewport: Viewport = {
  themeColor: "#090a08",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} antialiased`}
    >
      <body className="min-h-screen bg-ink font-sans text-white">
        {children}
      </body>
    </html>
  );
}
