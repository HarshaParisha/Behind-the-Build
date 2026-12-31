'use client';
import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { reviews } from '@/content/work';
export { StudioFilm } from './studio-film';
export function Reviews() {
  const [i, go] = useState(0);
  return (
    <section className="reviews">
      <div className="wrap">
        <div className="row">
          <h2 className="kicker">Client feedback</h2>
          <div className="flex gap-2">
            <span className="reviewCount" aria-hidden="true">
              {reviews.map((item, k) => (
                <i key={item[1]} className={i === k ? 'on' : ''} />
              ))}
            </span>
            <button
              className="circle"
              aria-label="Previous testimonial"
              onClick={() => go((i + reviews.length - 1) % reviews.length)}
            >
              <ArrowLeft />
            </button>
            <button
              className="circle"
              aria-label="Next testimonial"
              onClick={() => go((i + 1) % reviews.length)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <div aria-live="polite">
          <figure key={i}>
            <blockquote>“{reviews[i][0]}”</blockquote>
            <figcaption>
              {reviews[i][1]}
              <br />
              <span>{reviews[i][2]}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
