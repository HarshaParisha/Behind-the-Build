import { headers } from 'next/headers';
import Planner from '@/components/planner';
import './form.css';
import { meta } from '@/content/site';
import { services, plans } from '@/content/services';
export const metadata = meta(
  'Project enquiry',
  'Review package pricing and share your project requirements with Behind the Build.',
  '/booking',
);
export default async function Booking({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; plan?: string }>;
}) {
  const { service, plan } = await searchParams;
  const index = Math.max(
    0,
    services.findIndex((s) => s.slug === service),
  );
  const tier = Math.max(
    0,
    plans.findIndex((n) => n.toLowerCase() === plan),
  );
  return (
    <div className="wrap page enquiry">
      <Planner
        key={index + '-' + tier + '-' + plan}
        trial={process.env.VERCEL_ENV === 'preview'}
        preview={Boolean((await headers()).get('host')?.endsWith(':3480'))}
        initial={index}
        tier={tier}
        custom={plan === 'custom'}
      />
    </div>
  );
}
