import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'AÖF Akademi', short_name: 'Akademi', lang: 'tr', start_url: '/', scope: '/', display: 'standalone',
    theme_color: '#f7f6f2', background_color: '#f7f6f2',
    icons: [
      { src: '/akademi-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/akademi-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
