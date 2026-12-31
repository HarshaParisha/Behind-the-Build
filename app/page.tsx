import Link from 'next/link';
import Image from 'next/image';
import { ArrowDownRight } from 'lucide-react';
import { StudioFilm, Reviews } from '@/components/interactive';
import { Gallery } from '@/components/gallery';
import { Shot, Facts, ProjectGrid, Accordion, TextLink } from '@/components/ui';
import { StudioServices } from '@/components/disciplines';
import { stats, processSteps } from '@/content/work';
import { meta } from '@/content/site';
export const metadata = meta(
  'Behind the Build | Creative studio in Hyderabad',
  'Behind the Build helps tech companies and founders tell their stories through video, design and digital marketing.',
  '/',
);
export default function Home() {
  return (
    <>
      <section className="hero">
        <Image
          className="sky"
          src="/dawn.webp"
          alt=""
          fill
          sizes="100vw"
          fetchPriority="high"
          loading="eager"
        />
        <div className="copy">
          <h1>
            <span>You build it.</span> <em>We bring it to the world.</em>
          </h1>
          <p>
            A creative studio in Hyderabad helping tech companies
            <br className="wide" /> tell their stories through video, design and marketing.
          </p>
          <div className="actions">
            <Link className="button dark" href="#work">
              Explore work{' '}
              <span>
                <ArrowDownRight size={17} />
              </span>
            </Link>
            <StudioFilm />
          </div>
        </div>
        <Gallery />
      </section>
      <div className="wrap">
        <div className="clients">
          <h2>Our clients</h2>
          {[
            [2, 'Consistency.AI'],
            [3, 'DelusionAI'],
            [0, 'War Rooms'],
            [1, 'Jatayuv AI'],
          ].map(([i, n]) => (
            <div key={n}>
              <Image
                src={'/client' + i + '.webp'}
                fill
                alt={String(n)}
                sizes="170px"
                className="object-contain"
              />
            </div>
          ))}
        </div>
        <section className="section" id="work">
          <div className="row title">
            <h2>
              Selected <em>work.</em>
            </h2>
            <TextLink href="/work">All work</TextLink>
          </div>
          <p className="workNote">
            From a three second coding hook to a six week hackathon campaign. Open a project to see
            the brief, the production choices and the results.
          </p>
          <ProjectGrid />
        </section>
        <section className="studioNote">
          <p className="kicker">The studio</p>
          <h2 className="reveal">
            You show us how it works. <br />
            We show people <em>why it matters.</em>
          </h2>
          <Facts items={stats} />
        </section>
        <section className="section" id="services">
          <div className="row title">
            <h2>
              What we <em>do.</em>
            </h2>
            <TextLink href="/services">All services</TextLink>
          </div>
          <StudioServices />
        </section>
      </div>
      <Reviews />
      <section id="process" className="wrap section split">
        <div>
          <p className="kicker">Our process</p>
          <h2>
            From brief <em>to launch.</em>
          </h2>
          <div className="processPic reveal">
            <Shot src="p31" alt="A camera operator checking the shot on a monitor" />
          </div>
        </div>
        <Accordion items={processSteps} />
      </section>
    </>
  );
}
