import { Intro, ServiceList, TextLink } from '@/components/ui';
import { meta } from '@/content/site';
export const metadata = meta(
  'Start a project',
  'Choose a creative service to begin a project enquiry with Behind the Build.',
  '/start-a-project',
);
export default function Start() {
  return (
    <div className="wrap page enquiry">
      <Intro
        label="Start a project · Step 1 of 2"
        title="What do you need?"
        text="Pick the service closest to your brief. On the next screen, choose a package or request a custom scope. Sending an enquiry does not commit you to a purchase."
      />
      <ServiceList select />
      <div className="mt-8">
        <TextLink href="/contact">Discuss a different brief</TextLink>
      </div>
    </div>
  );
}
