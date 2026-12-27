import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { assetPath } from "@/lib/assetPath";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tirumala Tirupati Devasthanams (Official Website)",
  description:
    "Official pilgrim portal of Tirumala Tirupati Devasthanams (TTD) — Darshan, Arjitha Sevas, Slotted Sarva Darshan (SSD) live counter status, Accommodation, Namami Govinda Panchagavya Products, Charitable Trusts, and Daily Temple Schedules.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      style={
        {
          "--ttd-footer-texture": `url("${assetPath("/images/ttd/foot-bg.jpg")}")`,
        } as CSSProperties
      }
    >
      <body className="min-h-full flex flex-col bg-[#f9f5ef] text-[#1c140e]">
        {children}
      </body>
    </html>
  );
}
