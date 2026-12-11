import type { Metadata } from "next";
import "./globals.css";

const title = "Event Archive — FREKVNCY";
const description =
  "The FREKVNCY event archive — gatherings from Lucknow's independent offline social community for music, culture and real human connection.";

export const metadata: Metadata = {
  // Absolute base for og:image / og:url, which link previews require.
  metadataBase: new URL("https://frekvncy.github.io"),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "FREKVNCY",
    locale: "en_IN",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
