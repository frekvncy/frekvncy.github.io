import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Event Archive — FREKVNCY",
  description:
    "The FREKVNCY event archive — gatherings from Lucknow's independent offline social community for music, culture and real human connection.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
