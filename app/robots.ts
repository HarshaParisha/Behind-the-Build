import { url } from '@/content/site';
export default function robots() {
  if (process.env.VERCEL_ENV === 'preview') return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: url + '/sitemap.xml',
  };
}
