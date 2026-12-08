import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '../src/style.css';

export const metadata: Metadata = {
  title: 'AÖF Akademi',
  description: 'Kavramları günlük hayatla ilişkilendirerek öğren.',
  icons: { icon: '/akademi-192.png', apple: '/akademi-192.png' }
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="tr"><body>{children}</body></html>;
}
