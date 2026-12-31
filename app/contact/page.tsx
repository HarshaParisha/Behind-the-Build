import { Action, Shot } from '@/components/ui';
import { Mail } from '@/components/browse';
import { socials, meta } from '@/content/site';
import { ArrowUpRight } from 'lucide-react';
export const metadata = meta(
  'Contact',
  'Email Behind the Build in Hyderabad or send a brief to start a project.',
  '/contact',
);
export default function Contact() {
  return (
    <div className="wrap">
      <div className="detail contact">
        <div>
          <p className="kicker">Contact · Hyderabad, India</p>
          <h1>
            Let’s <em>talk.</em>
          </h1>
          <p className="lead">
            Tell us what you’re working on, who it’s for and when you plan to launch. A product link or a rough cut gives us a useful starting point.
          </p>
          <Mail />
          <Action />
          <div className="flex gap-5 mt-10 flex-wrap">
            {socials.map(([name, h]) => (
              <a className="textlink" key={name} href={h}>
                {name}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>
        <div className="feature">
          <Shot src="p34" priority alt="A camera operator in red stage light" />
        </div>
      </div>
    </div>
  );
}
