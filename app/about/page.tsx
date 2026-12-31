import { Intro, Accordion, Facts, Shot, TextLink } from '@/components/ui';
import { stats } from '@/content/work';
import { meta } from '@/content/site';
export const metadata = meta(
  'About the studio',
  'Meet the Hyderabad creative studio behind the video, design and marketing work for technology companies.',
  '/about',
);
export default function About() {
  return (
    <div className="wrap page">
      <Intro
        label="About the studio"
        title="Behind the Build."
        text="We’re a creative studio in Hyderabad. Our editors, designers and strategists turn product demos, founder interviews and live events into stories for the people who use your technology."
      />
      <div className="banner">
        <Shot
          src="set"
          alt="Camera and lighting setup in a production studio"
          sizes="92vw"
          priority
        />
      </div>
      <div className="story">
        <section>
          <h2>How we started</h2>
          <div>
            <p>
              When cofounder Nikhil Vinay Morampudi introduced Behind the Build, he described a
              familiar challenge for startups. How do you show someone the value of a product they
              have never used?
            </p>
            <p>
              We work with founders, developers, creators and marketing teams on the whole release,
              from the first script to brand design, publishing and digital campaigns.
            </p>
          </div>
        </section>
        <section>
          <h2>Our mission</h2>
          <p>
            We help technical teams explain their work in language and images that make sense to the
            people who will use it.
          </p>
        </section>
        <section>
          <h2>Our vision</h2>
          <p>
            We want to be the creative partner a technology company can keep as it grows. Alongside
            film and design, we’re helping teams plan how to share their work across social channels
            and at live events.
          </p>
        </section>
      </div>
      <Facts items={stats} />
      <section className="split pt-20">
        <div>
          <h2>
            What we <em>value.</em>
          </h2>
          <div className="mt-6">
            <div className="mb-4">
              <TextLink href="/leadership">Meet a cofounder</TextLink>
            </div>
            <TextLink href="/careers">Join the team</TextLink>
          </div>
        </div>
        <Accordion
          items={[
            [
              'Purpose',
              'Agree on who the work is for and why it should exist before production starts.',
            ],
            [
              'Impact',
              'Look past a view count to see whether someone understood an idea or took the next step.',
            ],
            ['Adaptability', 'Test new formats as the audience and the platforms change.'],
            ['Collaboration', 'Work alongside the people who know the product best.'],
          ]}
        />
      </section>
    </div>
  );
}
