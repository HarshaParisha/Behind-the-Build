import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { plans, durations, rupees, services } from '@/content/services';
import { meta, url } from '@/content/site';
import { Action, Shot, Accordion, TextLink } from '@/components/ui';
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));
async function get({ params }: Props) {
  const { slug } = await params;
  return services.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const s = await get(props);
  return meta(s.name, s.intro, '/services/' + s.slug);
}
export default async function ServicePage(props: Props) {
  const s = await get(props);
  return (
    <div className="wrap page">
      <div className="detail">
        <div>
          <p className="kicker">Services / 0{services.indexOf(s) + 1}</p>
          <h1>
            {s.name.slice(0, s.name.lastIndexOf(' '))} <em>{s.name.split(' ').at(-1)}.</em>
          </h1>
          <p className="lead">{s.intro}</p>
          <p className="briefTip">
            <b>For your brief</b>{' '}
            {
              (
                {
                  'video-editing':
                    'Share a sample clip, the intended platform and the final runtime.',
                  'social-media-marketing':
                    'Tell us where you post and which audience you want to reach.',
                  design: 'Send your existing brand assets and the places the design will appear.',
                  'tech-event-coverage':
                    'Include the venue, the event date and the sessions you need filmed.',
                  'digital-marketing':
                    'Share your landing page, campaign goal and intended audience.',
                } as Record<string, string>
              )[s.slug]
            }
          </p>
          <div className="mt-8">
            <Action to="#plans" tone="dark">
              Compare packages
            </Action>
          </div>
        </div>
        <div className="feature">
          <Shot priority src={s.photo} />
        </div>
      </div>
      <section className="section split border-t border-neutral-200">
        <h2>
          What we <em>cover.</em>
        </h2>
        <ul className="inclusions">
          {s.offer.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section id="plans" className="section packages">
        <h2>
          Compare <em>packages.</em>
        </h2>
        <p className="mt-4">
          Introductory prices for early clients. Each price covers the full plan duration and may
          increase for future bookings.
        </p>
        <div className="pricing">
          {plans.map((p, i) => (
            <article key={p} data-wait={i * 80}>
              <div className="row">
                <h3>{p}</h3>
                {i === 1 && <em>Recommended</em>}
              </div>
              <p>
                <strong>{rupees(s.fees[i])}</strong> for {durations[i]}
              </p>
              <ul>
                {s.tiers[i].map((t) => (
                  <li key={t}>
                    <Check size={17} />
                    {t}
                  </li>
                ))}
              </ul>
              <Action
                to={'/booking?service=' + s.slug + '&plan=' + p.toLowerCase()}
                tone={i === 1 ? 'red' : 'dark'}
              >
                Choose {p}
              </Action>
            </article>
          ))}
        </div>
        <div className="mt-6">
          <TextLink href={'/booking?service=' + s.slug + '&plan=custom'}>
            Ask for a custom scope
          </TextLink>
        </div>
      </section>
      <section className="split">
        <h2>
          Common <em>questions.</em>
        </h2>
        <Accordion items={s.faq} />
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: s.name,
            description: s.intro,
            provider: { '@type': 'Organization', name: 'Behind the Build', url },
            offers: plans.map((name, i) => ({
              '@type': 'Offer',
              name,
              price: s.fees[i],
              priceCurrency: 'INR',
              description: durations[i],
              url: url + '/services/' + s.slug + '#plans',
            })),
          }),
        }}
      />
    </div>
  );
}
