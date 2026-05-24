import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Keski-Suomen Frisbeegolf-radat',
  description: 'Lista Keski-Suomen frisbeegolf-radoista järjestettynä vaikeimmasta helpompaan',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fi">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
