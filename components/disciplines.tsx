'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Shot } from './ui';
import { services, rupees } from '@/content/services';
export function StudioServices() {
  const [active, set] = useState(0);
  return (
    <div className="disciplines reveal">
      {services.map((s, i) => (
        <Link
          key={s.slug}
          href={'/services/' + s.slug}
          onMouseEnter={() => set(i)}
          onFocus={() => set(i)}
          className={'discipline ' + (active === i ? 'featured' : '')}
        >
          <Shot src={s.photo} sizes="(max-width: 760px) 80vw, 30vw" />
          <span className="discMeta">
            <small>0{i + 1}</small>
            <ArrowUpRight />
          </span>
          <span className="discInfo">
            <strong>{s.name}</strong>
            <span>From {rupees(s.fees[0])}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
