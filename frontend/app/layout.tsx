import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nova Table | Premium Restaurant Experience',
  description: 'Futuristic restaurant ordering, reservations, and admin management platform.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
