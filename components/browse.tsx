'use client';
import { useState } from 'react';
import { LayoutGrid, Rows3, Copy, Check } from 'lucide-react';
import { email } from '@/content/site';
import { plans, durations } from '@/content/services';
import { ServiceList } from './ui';

export function WorkBrowser({ children, count }: { children: React.ReactNode; count: number }) {
  const [rows, setRows] = useState(false);
  return (
    <div className={rows ? 'rows workIndex' : 'workIndex'}>
      <div className="row switcher">
        <span>
          All projects <sup>{count}</sup>
        </span>
        <div className="choice" role="group" aria-label="Project layout">
          <button aria-label="Grid view" aria-pressed={!rows} onClick={() => setRows(false)}>
            <LayoutGrid size={18} />
          </button>
          <button aria-label="List view" aria-pressed={rows} onClick={() => setRows(true)}>
            <Rows3 size={19} />
          </button>
        </div>
      </div>
      <div key={Number(rows)} className="swap">
        {children}
      </div>
    </div>
  );
}

export function Compare() {
  const [tier, show] = useState(0);
  return (
    <>
      <div className="row switcher">
        <span aria-live="polite">Total for {durations[tier]}</span>
        <div role="group" aria-label="Compare package totals" className="choice">
          {plans.map((p, i) => (
            <button key={p} aria-pressed={tier === i} onClick={() => show(i)}>
              {p}
            </button>
          ))}
        </div>
      </div>
      <ServiceList tier={tier} />
    </>
  );
}

export function Mail() {
  const [status, set] = useState('');
  return (
    <div className="mail">
      <a href={'mailto:' + email}>{email}</a>
      <button
        type="button"
        aria-label="Copy email address"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            set('Copied');
          } catch {
            set('Select the address to copy');
          }
          window.setTimeout(() => set(''), 2500);
        }}
      >
        {status === 'Copied' ? <Check size={19} /> : <Copy size={18} />}
      </button>
      <small role="status">{status}</small>
    </div>
  );
}
