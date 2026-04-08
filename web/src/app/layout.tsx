import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'UNK Travel',
  description: 'Travel website powered by Next.js and Strapi'
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}