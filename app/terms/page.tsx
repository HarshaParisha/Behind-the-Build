import { Policy } from '@/components/policy';
import { terms } from '@/content/policies';
import { meta } from '@/content/site';
export const metadata = meta(
  'Terms and conditions',
  'Website terms and conditions for studio services, payments, enquiries and intellectual property.',
  '/terms',
);
export default function Terms() {
  return <Policy items={terms} title="Terms and conditions" />;
}
