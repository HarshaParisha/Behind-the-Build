import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Behind the Build',
    short_name: 'BTB',
    lang: 'en-IN',
    description: 'Explore our studio, compare packages and start a creative project.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [192, 512].map((size) => ({
      src: '/btb-' + size + '.png',
      sizes: size + 'x' + size,
      type: 'image/png',
    })),
    shortcuts: [
      { name: 'Selected work', url: '/work' },
      { name: 'Start a project', url: '/start-a-project' },
    ],
  };
}
