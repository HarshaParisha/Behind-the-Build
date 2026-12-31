'use client';
import { useRef, useEffect } from 'react';
import Image from 'next/image';
// Locations are measured in frame widths. The circular projection keeps the centre flat
// while the outer prints turn away and move down along the circumference.
const photos = [
  'p2',
  'p15',
  'p46',
  'p93',
  'p31',
  'p0',
  'p44',
  'p25',
  'p34',
  'p56',
  'p38',
  'p35',
  'p94',
];
function pose(p: number) {
  const angle = p * 0.251;
  const x = Math.sin(angle) * 435;
  const y = (1 - Math.cos(angle)) * 63;
  const turn = angle * 57.296;
  return {
    '--bend': Math.min(25, p * p * 8) + '%',
    transform:
      'translate3d(' +
      x +
      '%,' +
      y +
      '%,0) rotateY(' +
      turn +
      'deg) skewY(' +
      turn * 0.118 +
      'deg)',
    opacity: Math.min(1, Math.max(0, (5.97 - Math.abs(p)) * 1.65)),
  };
}
export function Gallery() {
  const stage = useRef<HTMLDivElement>(null);
  const hovered = useRef(false);
  const advance = useRef(0);
  const dragging = useRef(false);
  const pos = useRef(0);
  useEffect(() => {
    const el = stage.current!,
      cards = Array.from(el.children) as HTMLElement[];
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let id = 0,
      last = 0,
      point = 0,
      drag = 0,
      speed = 0,
      visible = false,
      previous = NaN;
    function animate(t: number) {
      const delta = Math.min(0.05, (t - last) / 1000);
      last = t;
      const moving =
        !mq.matches &&
        !hovered.current &&
        !el.matches(':focus-visible') &&
        !dragging.current &&
        !document.querySelector('dialog[open]') &&
        !document.hidden;
      speed = moving ? speed + (0.31 - speed) * (1 - Math.exp(-delta * 5)) : 0;
      const step = advance.current * (mq.matches ? 1 : 1 - Math.exp(-delta * 8));
      advance.current -= step;
      if (Math.abs(advance.current) < 0.0002) advance.current = 0;
      if (!dragging.current) pos.current += delta * speed + step;
      if (previous !== pos.current) {
        previous = pos.current;
        cards.forEach((card, i) => {
          const p = i - pos.current;
          const d = p - Math.floor(p / photos.length + 0.5) * photos.length;
          const style = pose(d);
          card.style.setProperty('--bend', style['--bend']);
          card.style.transform = style.transform;
          card.style.opacity = String(style.opacity);
        });
      }
      if (visible) id = requestAnimationFrame(animate);
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(id);
      if (visible) {
        last = performance.now();
        id = requestAnimationFrame(animate);
      }
    });
    io.observe(el);
    function down(e: PointerEvent) {
      if (e.button !== 0) return;
      dragging.current = true;
      point = e.clientX;
      drag = pos.current;
      advance.current = 0;
      speed = 0;
      el.setPointerCapture(e.pointerId);
    }
    function dragTo(e: PointerEvent) {
      if (dragging.current) pos.current = drag + (point - e.clientX) / cards[0].offsetWidth;
    }
    function release() {
      dragging.current = false;
      if (mq.matches) advance.current = Math.round(pos.current) - pos.current;
    }
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', dragTo);
    el.addEventListener('lostpointercapture', release);
    return () => {
      io.disconnect();
      cancelAnimationFrame(id);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', dragTo);
      el.removeEventListener('lostpointercapture', release);
    };
  }, []);
  return (
    <div className="gallery">
      <div
        ref={stage}
        className="projection"
        tabIndex={0}
        role="group"
        aria-label="Studio photography. Focus to pause and use arrow keys to browse."
        onPointerEnter={(e) => {
          if (e.pointerType !== 'touch') {
            hovered.current = true;
            advance.current = 0;
          }
        }}
        onPointerLeave={() => {
          hovered.current = false;
        }}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
          e.preventDefault();
          advance.current =
            Math.round(pos.current + advance.current) +
            (e.key === 'ArrowRight' ? 1 : -1) -
            pos.current;
        }}
      >
        {photos.map((name, i) => (
          <div key={name} style={pose(i > 6 ? i - 13 : i)} className="print">
            <Image
              fill
              alt=""
              draggable={false}
              src={'/' + name + '.webp'}
              sizes="(max-width:700px) 32vw, (max-width:1000px) 16vw, 12vw"
              loading={i < 3 || i >= 11 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
