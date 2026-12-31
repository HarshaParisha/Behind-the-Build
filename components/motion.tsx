'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
export function Motion() {
  const route = usePathname();
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;
    const animations: Animation[] = [];
    const running = new Set<number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            if (media.matches) continue;
            const el = e.target as HTMLElement;
            io.unobserve(el);
            if (el.hasAttribute('data-number')) {
              const n = Number(el.dataset.number),
                start = performance.now();
              let id = 0;
              const update = (t: number) => {
                running.delete(id);
                const ratio = media.matches ? 1 : Math.max(0, Math.min(1, (t - start) / 1100));
                el.textContent = String(Math.round(n * (1 - (1 - ratio) ** 4)));
                if (ratio < 1) {
                  id = requestAnimationFrame(update);
                  running.add(id);
                }
              };
              id = requestAnimationFrame(update);
              running.add(id);
            } else {
              animations.push(
                el.animate(
                  [
                    { opacity: 0, translate: '0 15px' },
                    { opacity: 1, translate: '0 0' },
                  ],
                  {
                    duration: 540,
                    easing: 'cubic-bezier(.16,.75,.2,1)',
                    delay: Number(el.dataset.wait || 0),
                    fill: 'backwards',
                  },
                ),
              );
            }
          }
      },
      { rootMargin: '0px 0px 0px 0px' },
    );
    const selector =
      'main .banner, main .feature, main .reading section, main .processPic, main .reveal, main .project, main .story section, main .list details, main .pricing article, main [data-number], main .facts div, main .title, main .inclusions li, main .service, footer .closer';
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      if (
        el.getBoundingClientRect().top > window.innerHeight - 12 ||
        el.hasAttribute('data-number')
      )
        io.observe(el);
    });
    return () => {
      io.disconnect();
      running.forEach((id) => cancelAnimationFrame(id));
      animations.forEach((a) => a.cancel());
    };
  }, [route]);
  return null;
}
