import { Compare } from '@/components/browse';
import { Intro } from '@/components/ui';
import { meta } from '@/content/site';
export const metadata = meta(
  'Services and pricing',
  'Explore editing, branding, event coverage, social media and paid marketing. Compare three packages for each service.',
  '/services',
);
export default function Services() {
  return (
    <div className="wrap page">
      <Intro
        label="Services and pricing"
        title="What we do"
        text="Compare editing, design, event coverage and marketing. Choose a duration to see the full project price, then open a service for deliverables."
      />
      <Compare />
    </div>
  );
}
