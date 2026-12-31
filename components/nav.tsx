'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { nav } from '@/content/site';
export function Header() {
  const path = usePathname();
  return <Navigation path={path} key={path} />;
}
function Navigation({ path }: { path: string }) {
  const [open, setOpen] = useState(false),
    toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);
  const links = useRef<HTMLElement>(null);
  const [over, setOver] = useState<string>();
  const active = path.startsWith('/case-studies')
    ? '/work'
    : path.startsWith('/services/')
      ? '/services'
      : path;
  useEffect(() => {
    const el = bar.current!;
    let last = open ? window.scrollY : 0,
      travel = 0;
    let width = window.innerWidth;
    function resized() {
      if (width === window.innerWidth) return;
      width = window.innerWidth;
      last = window.scrollY;
      travel = 0;
      el.removeAttribute('data-away');
    }
    function update() {
      const y = Math.max(0, window.scrollY),
        d = y - last;
      last = y;
      travel = Math.sign(travel) === Math.sign(d) ? travel + d : d;
      el.toggleAttribute('data-glass', y > 36);
      if (y < 110 || travel < -9 || open) el.removeAttribute('data-away');
      else if (travel > 44 && !el.matches(':hover') && !el.matches(':has(:focus-visible)'))
        el.setAttribute('data-away', '');
    }
    const outside = (e: PointerEvent) => {
      if (!el.contains(e.target as Node)) setOpen(false);
    };
    update();
    window.addEventListener('resize', resized);
    window.addEventListener('scroll', update, { passive: true });
    document.addEventListener('pointerdown', outside);
    return () => {
      window.removeEventListener('resize', resized);
      window.removeEventListener('scroll', update);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open]);
  useEffect(() => {
    const n = links.current!;
    const move = () => {
      const anchor = n.querySelector<HTMLAnchorElement>('a[href="' + (over || active) + '"]');
      n.style.setProperty('--x', (anchor?.offsetLeft || 0) + 'px');
      n.style.setProperty('--width', (anchor?.offsetWidth || 0) + 'px');
    };
    move();
    const ro = new ResizeObserver(move);
    ro.observe(n);
    return () => ro.disconnect();
  }, [active, over]);
  return (
    <header
      className="floating"
      ref={bar}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className="bar"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false);
        }}
      >
        <Link className="mark" href="/" aria-label="Behind the Build home">
          <Image src="/logo.png" width={99} height={44} alt="Behind the Build" unoptimized />
        </Link>
        <nav
          id="nav"
          className={open ? 'open' : ''}
          aria-label="Main"
          ref={links}
          onMouseLeave={() => setOver(undefined)}
          onBlur={() => setOver(undefined)}
        >
          {[['Home', '/'], ...nav].map(([name, href]) => (
            <Link
              href={href}
              key={href}
              aria-current={active === href ? 'page' : undefined}
              onMouseEnter={() => setOver(href)}
              onFocus={() => setOver(href)}
            >
              {name}
            </Link>
          ))}
        </nav>
        <Link href="/start-a-project" className="button red start">
          Start a project{' '}
          <span>
            <ArrowUpRight size={17} />
          </span>
        </Link>
        <button
          aria-controls="nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          ref={toggle}
          className="menu"
          onClick={() => {
            setOpen(!open);
            if (!open) requestAnimationFrame(() => links.current?.querySelector('a')?.focus());
          }}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
