'use client';
import { useState, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { plans, services, durations, rupees } from '@/content/services';
import { email } from '@/content/site';
export default function Planner({
  preview,
  trial,
  initial,
  tier,
  custom,
}: {
  preview: boolean;
  trial: boolean;
  initial: number;
  tier: number;
  custom: boolean;
}) {
  const [i, setI] = useState(initial),
    [j, setJ] = useState(tier),
    [location, setLocation] = useState(initial === 3 ? 'Event location' : 'Remote');
  const [sending, wait] = useState(false),
    [error, fail] = useState(''),
    [ref, done] = useState('');
  const [bespoke, change] = useState(custom);
  const heading = useRef<HTMLHeadingElement>(null);
  const s = services[i];
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    wait(true);
    fail('');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        signal: AbortSignal.timeout(24000),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok || !result.reference) {
        fail(result.message || 'We could not save your enquiry. Please try again.');
        return;
      }
      done(result.reference);
      requestAnimationFrame(() => {
        heading.current?.focus();
      });
    } catch {
      fail('We could not verify receipt. Check your connection or email the studio.');
    } finally {
      wait(false);
    }
  }
  if (ref)
    return (
      <div className="intro">
        <p className="kicker break-all">Reference {ref}</p>
        <h1 tabIndex={-1} ref={heading}>
          {trial ? (
            'Preview complete.'
          ) : (
            <>
              Enquiry <em>received.</em>
            </>
          )}
        </h1>
        <p className="lead">
          {trial ? (
            'Your sample passed validation. Nothing was saved or sent to the studio.'
          ) : (
            <>
              Your {s.name.toLowerCase()} brief is saved for review. Work begins after we agree on
              the scope and sign a contract.
            </>
          )}
        </p>
        <Link className="button dark mt-8" href="/">
          Back to home
        </Link>
      </div>
    );
  return (
    <>
      <div className="intro">
        <p className="kicker">Project enquiry · Step 2 of 2</p>
        <h1>
          Tell us about your <em>project.</em>
        </h1>
        <p className="lead">
          Review the total for your chosen duration. We’ll confirm the scope and timing with you
          before any work begins.
        </p>
      </div>
      <form className="planner" onSubmit={submit}>
        <div className="selection">
          <h2>Choose a package</h2>
          <label>
            Service
            <select
              name="service"
              value={s.slug}
              onChange={(e) => {
                setI(e.target.selectedIndex);
                setLocation(e.target.selectedIndex === 3 ? 'Event location' : 'Remote');
              }}
            >
              {services.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend>Package</legend>
            <div className="segmented">
              {plans.map((p, k) => (
                <label key={p}>
                  <input
                    type="radio"
                    name="plan"
                    value={p}
                    checked={k === j}
                    onChange={() => setJ(k)}
                  />
                  {p}
                </label>
              ))}
            </div>
          </fieldset>
          <label>
            Duration
            <select
              value={durations[j]}
              name="duration"
              onChange={(e) => setJ(e.target.selectedIndex)}
            >
              {durations.map((d, k) => (
                <option key={d} value={d}>
                  {d} · {plans[k]}
                </option>
              ))}
            </select>
          </label>
          <div aria-live="polite" aria-atomic="true" className="amount">
            <p>
              {bespoke ? 'Reference package' : 'Package total'} · {durations[j]}
            </p>
            <strong key={i + '_' + j}>{rupees(s.fees[j])}</strong>
          </div>
          <ul>
            {s.tiers[j].map((t) => (
              <li key={t}>
                <Check size={16} />
                {t}
              </li>
            ))}
          </ul>
          <label className="custom">
            <input
              type="checkbox"
              name="custom"
              value="yes"
              checked={bespoke}
              onChange={(e) => change(e.target.checked)}
            />
            I need a custom scope
          </label>
          {bespoke && (
            <p>Describe your changes in the brief. We’ll quote the custom work separately.</p>
          )}
        </div>
        <div className="fields">
          {preview ? (
            <p className="briefTip">
              <b>Private WiFi preview</b> Explore the packages here. Contact details and submissions
              are disabled on this connection.
            </p>
          ) : (
            <>
              <h2>Project details</h2>
              {trial && (
                <p className="briefTip">
                  <b>Preview only</b> Use sample details. This form checks the brief without saving
                  it or contacting the studio.
                </p>
              )}
              <label>
                Full name
                <input autoComplete="name" name="name" required minLength={2} maxLength={100} />
              </label>
              <div className="pair">
                <label>
                  Email address
                  <input type="email" autoComplete="email" name="email" required maxLength={254} />
                </label>
                <label>
                  Phone number
                  <input
                    type="tel"
                    autoComplete="tel"
                    name="phone"
                    required
                    minLength={7}
                    maxLength={24}
                    pattern="[0-9+\s\(\)\-]{7,24}"
                    title="Enter a phone number with 7 to 15 digits"
                  />
                </label>
              </div>
              <label>
                Company or brand (optional)
                <input name="company" autoComplete="organization" maxLength={140} />
              </label>
              <fieldset>
                <legend>Project location</legend>
                <div className="segmented">
                  {['Remote', 'Event location'].map((place) => (
                    <label key={place}>
                      <input
                        name="location"
                        type="radio"
                        value={place}
                        checked={place === location}
                        onChange={() => setLocation(place)}
                      />
                      {place}
                    </label>
                  ))}
                </div>
              </fieldset>
              {location === 'Event location' && (
                <label>
                  Venue, city or address
                  <input name="venue" required minLength={2} maxLength={300} />
                </label>
              )}
              <label>
                Project brief
                <textarea
                  name="brief"
                  required
                  minLength={10}
                  maxLength={4000}
                  rows={5}
                  placeholder="What are you building? Include your goals, deliverables and dates."
                />
              </label>
              <input
                aria-hidden="true"
                tabIndex={-1}
                className="trap"
                name="website"
                autoComplete="off"
              />
              <p className="note">
                By sending this enquiry, you agree to our <Link href="/terms">terms</Link> and{' '}
                <Link href="/privacy">privacy policy</Link> and allow us to contact you by email or
                phone within 24 hours. We confirm projects by signed agreement.
              </p>
              {error && (
                <p role="alert">
                  {error} <a href={'mailto:' + email}>{email}</a>
                </p>
              )}
              <button type="submit" disabled={sending} className="button red">
                {sending ? 'Checking…' : trial ? 'Check sample enquiry' : 'Send enquiry'}
                <span>
                  <ArrowUpRight size={18} />
                </span>
              </button>
            </>
          )}
        </div>
      </form>
    </>
  );
}
