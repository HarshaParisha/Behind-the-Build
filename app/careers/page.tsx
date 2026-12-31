import { Intro, Shot } from '@/components/ui';
import { roles } from '@/content/roles';
import { email, meta } from '@/content/site';
import { Plus, ArrowUpRight } from 'lucide-react';
export const metadata = meta(
  'Careers',
  'Creative openings for video editors, motion designers and social media strategists in Hyderabad and remotely.',
  '/careers',
);
export default function Careers() {
  return (
    <div className="wrap page">
      <Intro
        label="Careers"
        title="Join the studio."
        text="Work with editors, motion designers and strategists in Hyderabad or remotely. Show us a piece you’re proud of and tell us which decisions were yours. Include a link we can open and the role you’re interested in."
      />
      <div className="banner">
        <Shot src="p15" priority alt="Film crew working behind a cinema camera" sizes="92vw" />
      </div>
      <section className="section split">
        <div>
          <h2>
            Open <em>roles.</em>
          </h2>
          <p className="mt-6">
            Send your résumé and portfolio links to{' '}
            <a className="underline" href={'mailto:' + email}>
              {email}
            </a>
            . Include [CAREERS], the role and your name in the subject line.
          </p>
        </div>
        <div className="list">
          {roles.map((r) => (
            <details key={r.title}>
              <summary>
                <span>
                  {r.title}
                  <small>{r.type}</small>
                </span>
                <Plus />
              </summary>
              <p>{r.summary}</p>
              <ul className="bullets">
                {r.needs.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              <a
                className="textlink mb-5"
                href={
                  'mailto:' +
                  email +
                  '?subject=' +
                  encodeURIComponent('[CAREERS] ' + r.title + ' · Your Name')
                }
              >
                Apply by email <ArrowUpRight size={18} />
              </a>
            </details>
          ))}
        </div>
      </section>
      <h2>
        Other <em>roles.</em>
      </h2>
      <p className="mt-6 max-w-xl">
        We also welcome editors, motion artists, sound engineers and creative producers. Include
        your name, preferred role, phone number and portfolio or LinkedIn profile.
      </p>
      <a
        className="textlink mt-4"
        href={'mailto:' + email + '?subject=%5BCAREERS%5D%20General%20application'}
      >
        Send a general application <ArrowUpRight size={18} />
      </a>
    </div>
  );
}
