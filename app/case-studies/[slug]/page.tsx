import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { projects } from '@/content/work';
import { meta } from '@/content/site';
import { Shot, Facts, TextLink } from '@/components/ui';
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
async function get({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await get(props);
  return meta(p.name, p.objective, '/case-studies/' + p.slug);
}
export default async function Study(props: Props) {
  const p = await get(props),
    next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="wrap page study">
      <div className="caseHero">
        <div>
          <p className="kicker">
            {p.sector} · {p.weeks} weeks · 2024
          </p>
          <h1>{p.name}</h1>
          <p className="lead">{p.line}</p>
        </div>
        <div className="banner">
          <Shot src={p.slug} sizes="91vw" priority alt={p.name + ' project cover'} />
        </div>
      </div>
      <Facts items={p.results} />
      <div className="story">
        {[
          ['Objective', p.objective],
          ['Challenge', p.challenge],
          ['Creative approach', p.approach],
          [
            'Inside the edit',
            (
              {
                'consistency-ai':
                  'Each episode opens on the coding problem. As the solution unfolds, animated type draws the eye to the line that changes.',
                'campus-insight':
                  'The aerial view gives students their bearings. The cut to a student or professor gives the building a voice.',
                hackverse:
                  'Between bursts of code, the type slows the pace so developers can read the schedule and pick a track.',
                delusionai:
                  'The speaker carries the story. Short graphic sequences clarify an idea before the edit returns to the interview.',
              } as Record<string, string>
            )[p.slug],
          ],
          ['Deliverables', p.credits],
          ['Results', p.impact],
        ].map(([label, text]) => (
          <section key={label}>
            <h2>{label}</h2>
            <div>
              <p>{text}</p>
              {label === 'Deliverables' && (
                <ul>
                  {p.outputs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>
      <div className="row next">
        <TextLink href="/work">All work</TextLink>
        <Link href={'/case-studies/' + next.slug} className="nextStory">
          <span className="thumb">
            <Shot src={next.slug} sizes="120px" />
          </span>
          <span>
            <small>Next project</small>
            {next.name}
          </span>
          <ArrowUpRight />
        </Link>
      </div>
    </article>
  );
}
