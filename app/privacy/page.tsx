import { Policy } from '@/components/policy';
import { privacy } from '@/content/policies';
import { meta } from '@/content/site';
export const metadata = meta(
  'Privacy policy',
  'How the studio collects, stores and uses project information and how you can exercise your rights.',
  '/privacy',
);
export default function Privacy() {
  return <Policy items={privacy} title="Privacy policy" />;
}
