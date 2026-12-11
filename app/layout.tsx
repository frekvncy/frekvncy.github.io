import type { Metadata } from "next";
import "./globals.css";

const title = "FREKVNCY — Find Your Frequency";
const description =
  "FREKVNCY — an independent offline social community in Lucknow for music, culture, creative experiences and real human connection. Explore the event archive.";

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
