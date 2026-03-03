import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ciencia | Next.js Boilerplate',
  description: 'Exploración académica de ciencia: ADN, empaquetamiento cromosómico, biología molecular y física relativista.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
