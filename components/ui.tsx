import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Plus } from 'lucide-react';
import { services, rupees } from '@/content/services';
import { projects } from '@/content/work';
import { email, socials, nav } from '@/content/site';
export function Action({
  to = '/start-a-project',
  children = 'Start a project',
  tone = 'red',
}: {
  to?: string;
  children?: React.ReactNode;
  tone?: string;
}) {
  return (
    <Link className={'button ' + tone} href={to}>
      {children}
      <span>
        <ArrowUpRight size={18} />
      </span>
    </Link>
  );
}
export function Shot({
  src,
  alt = '',
  priority = false,
  sizes = '(max-width: 750px) 94vw, 47vw',
}: {
  src: string;
  alt?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src={'/' + src + '.webp'}
      alt={alt}
      fill
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      className="object-cover"
    />
  );
}
export function Intro({ title, label, text }: { title: string; label: string; text?: string }) {
  const split = title.lastIndexOf(' ');
  return (
    <div className="intro">
      <p className="kicker">{label}</p>
      <h1>
        {split < 0 ? (
          title
        ) : (
          <>
            {title.slice(0, split)} <em>{title.slice(split + 1)}</em>
          </>
        )}
      </h1>
      {text && <p className="lead">{text}</p>}
    </div>
  );
}
export function Facts({ items }: { items: string[][] }) {
  return (
    <dl className="facts">
      {items.map(([n, label]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {items.length === 4 ? (
              <>
                <span data-number={parseInt(n)}>{parseInt(n)}</span>
                <span>{n.slice(-1)}</span>
              </>
            ) : (
              n
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
export function ProjectGrid({ all = false }) {
  return (
    <div className="projects">
      {[projects[0], projects[2], projects[3], projects[1]].map((p, i) => (
        <Link
          key={p.slug}
          href={'/case-studies/' + p.slug}
          className="project"
          data-wait={(i % 2) * 85}
        >
          <div className="cover">
            <Shot
              src={p.slug}
              sizes={all ? '(max-width: 700px) 37vw, 240px' : '(max-width: 700px) 90vw, 48vw'}
              priority={all && i < 2}
              alt={
                [
                  'Video editing timeline on a curved monitor',
                  'An editor grading interview footage',
                  'Campus buildings at sunset',
                  'Developers working together at a hackathon',
                ][projects.indexOf(p)]
              }
            />
            <span className="projectInfo">
              {p.results[0][0]} {p.results[0][1].toLowerCase()}
            </span>
            <span className="projectView">
              View project <ArrowUpRight size={16} />
            </span>
          </div>
          <div className="row">
            <div>
              {all && (
                <small className="printIndex">
                  0{i + 1} / {p.sector}
                </small>
              )}
              <h3>{p.name}</h3>
              {all && <p className="idea">{p.line}</p>}
              <p>
                {all ? (
                  <span className="evidence">
                    <b>{p.results[0][0]}</b> {p.results[0][1].toLowerCase()}
                  </span>
                ) : (
                  p.sector
                )}{' '}
                · {p.weeks} weeks
              </p>
            </div>
            <ArrowUpRight className="out" />
          </div>
        </Link>
      ))}
    </div>
  );
}
export function ServiceList({ select = false, tier = 0 }: { select?: boolean; tier?: number }) {
  return (
    <div className="list">
      {services.map((s, i) => (
        <Link
          className="service"
          href={select ? '/booking?service=' + s.slug : '/services/' + s.slug}
          key={s.slug}
        >
          <span className="idx">0{i + 1}</span>
          <span className="thumb">
            <Shot src={s.photo} sizes="136px" />
          </span>
          <div>
            <h3>{s.name}</h3>
            {!select && <p>{s.intro}</p>}
          </div>
          <span className="price" key={tier}>
            {select ? 'From ' : ''}
            {rupees(s.fees[tier])}
          </span>
          <ArrowUpRight />
        </Link>
      ))}
    </div>
  );
}
export function Accordion({ items }: { items: string[][] }) {
  return (
    <div className="list">
      {items.map(([q, a], i) => (
        <details key={q}>
          <summary>
            <span className="idx">0{i + 1}</span>
            {q}
            <Plus />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function Footer() {
  return (
    <footer id="footer">
      <div className="closer">
        <Shot src="dawn" sizes="100vw" />
        <h2>
          What are you <em>building?</em>
        </h2>
        <Action tone="dark" />
      </div>
      <div className="footerBase">
        <div className="wrap">
          <div className="footlinks">
            <div>
              <Link href="/" aria-label="Home">
                <Image
                  unoptimized
                  src="/white.png"
                  width={132}
                  height={58}
                  alt="Behind the Build"
                />
              </Link>
              <a href={'mailto:' + email}>{email}</a>
              <p>Hyderabad, India</p>
            </div>
            <div>
              <h3>Services</h3>
              {services.map((s) => (
                <Link key={s.slug} href={'/services/' + s.slug}>
                  {s.name}
                </Link>
              ))}
            </div>
            <div>
              <h3>Studio</h3>
              {nav.map(([n, h]) => (
                <Link key={h} href={h}>
                  {n}
                </Link>
              ))}
              <Link href="/leadership">Leadership</Link>
              <Link href="/#process">Our process</Link>
            </div>
            <div>
              <h3>Social</h3>
              {socials.map(([n, h]) => (
                <a key={h} href={h}>
                  {n} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>
          <div className="legal">
            <span>© 2026 Behind the Build</span>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms and conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="textlink" href={href}>
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}
