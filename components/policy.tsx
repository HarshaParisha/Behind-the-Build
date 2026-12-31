import { Intro } from './ui';
import { email } from '@/content/site';
export function Policy({ title, items }: { title: string; items: string[][] }) {
  return (
    <article className="wrap page policy">
      <Intro
        text={
          title.startsWith('Privacy')
            ? 'See how the studio handles your contact details and the brief you send us.'
            : 'Review how an enquiry becomes a confirmed project and what to check before signing.'
        }
        title={title}
        label="Updated 25 August 2026"
      />
      <div className="reading">
        <aside>
          <p className="kicker">On this page</p>
          {items.map(([h], i) => (
            <a key={h} href={'#section' + (i + 1)}>
              {h}
            </a>
          ))}
          <a href="#contact">Contact</a>
        </aside>
        <div>
          {items.map(([h, p], i) => (
            <section id={'section' + (i + 1)} key={h}>
              <h2>{h}</h2>
              <p>{p}</p>
            </section>
          ))}
          <section id="contact">
            <h2>Contact</h2>
            <p>
              Behind the Build, Hyderabad, India
              <br />
              <a href={'mailto:' + email}>{email}</a>
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
