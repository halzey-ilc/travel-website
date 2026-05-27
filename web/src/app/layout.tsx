import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UNK Nomads",
  description: "Tours across Kyrgyzstan powered by Next.js and Strapi",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
