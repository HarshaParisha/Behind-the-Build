import { Intro, TextLink } from '@/components/ui';
import { meta } from '@/content/site';

export const metadata = meta(
  'Studio leadership',
  'Meet Nikhil Vinay Morampudi, a cofounder of Behind the Build with a background in social media management.',
  '/leadership',
);

export default function Leadership() {
  return (
    <article className="wrap page">
      <Intro
        label="Studio leadership · Cofounder"
        title="Nikhil Vinay Morampudi"
        text="Nikhil helped start Behind the Build to help people understand the products that startups and businesses create."
      />
      <div className="story">
        <section>
          <h2>Background</h2>
          <div>
            <p>
              Nikhil’s experience includes social media management at Consistency.AI, an education
              platform that teaches coding.
            </p>
            <p>
              For a look at the studio’s work with the platform, see how the team turned coding
              lessons into short videos for social feeds.
            </p>
            <TextLink href="/case-studies/consistency-ai">Explore Consistency.AI</TextLink>
          </div>
        </section>
        <section>
          <h2>Why the studio exists</h2>
          <div>
            <p>
              When he announced the studio, Nikhil described a problem many founders face. Building
              a useful product is only the first step. People also need to discover it, understand
              what it does and remember it.
            </p>
            <p>
              Behind the Build brings content planning, video editing, design and digital marketing
              together to help with that work.
            </p>
            <TextLink href="/about">About the studio</TextLink>
          </div>
        </section>
      </div>
    </article>
  );
}
