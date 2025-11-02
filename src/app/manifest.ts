import { type MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Khoiru Ummah Virtual Assistant',
    short_name: 'KU Assistant',
    description: 'AI-powered virtual assistant for Khoiru Ummah schools.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F0F2F5',
    theme_color: '#3F51B5',
    icons: [
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
