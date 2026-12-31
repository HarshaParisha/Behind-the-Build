import { url } from '@/content/site';
import { projects } from '@/content/work';
import { services } from '@/content/services';
export default function sitemap() {
  return [
    '/',
    '/work',
    '/services',
    '/contact',
    '/about',
    '/leadership',
    '/careers',
    '/booking',
    '/start-a-project',
    '/privacy',
    '/terms',
    ...services.map((s) => '/services/' + s.slug),
    ...projects.map((p) => '/case-studies/' + p.slug),
  ].map((path) => ({ url: url + path }));
}
