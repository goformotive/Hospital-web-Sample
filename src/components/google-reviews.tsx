import { Words } from "@/components/words";
import { googleHref, googleRating, reviews, reviewsNote } from "@/lib/site";

// Laid out like reviews on Google: the rating on top, then one card per review.
export function GoogleReviews({ headingClass }: { headingClass: string }) {
  return (
    <div className="page">
      <div data-reveal className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-6 lg:mb-12">
        <div>
          <h2 className={headingClass}>
            <Words>Google reviews</Words>
          </h2>
          {reviewsNote && <p className="glide mt-3 text-lg [--d:350ms]">{reviewsNote}</p>}
        </div>
        <div className="flex items-center gap-4 text-pink">
          <p className="glide text-[clamp(4rem,9vw,6.5rem)] font-bold leading-[0.8] tracking-[-0.05em]">
            {googleRating.score.toFixed(1)}
          </p>
          <div>
            <Stars score={googleRating.score} className="text-[clamp(1.6rem,3vw,2.25rem)]" />
            <p className="glide mt-1 text-lg text-white [--d:500ms]">{googleRating.count} reviews</p>
          </div>
        </div>
      </div>

      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {reviews.map(({ name, when, score, text }, index) => (
          <li key={name} data-reveal>
            <figure
              className="glide flex h-full flex-col gap-4 rounded-[1.4rem] bg-white p-5 text-green lg:p-6"
              style={{ "--d": `${(index % 3) * 110}ms` } as React.CSSProperties}
            >
              <figcaption className="flex items-center gap-3">
                <span aria-hidden className="grid size-12 flex-none place-items-center rounded-full bg-pink text-xl font-bold">
                  {name[0]}
                </span>
                <span className="leading-tight">
                  <strong className="block text-lg">{name}</strong>
                  {when}
                </span>
              </figcaption>
              <Stars score={score} className="text-[1.35rem]" />
              <blockquote className="text-lg leading-snug">{text}</blockquote>
            </figure>
          </li>
        ))}
      </ul>

      <div data-reveal className="mt-8 lg:mt-10">
        <a href={googleHref} target="_blank" rel="noopener noreferrer" className="button glide bg-pink text-green">
          See us on Google
        </a>
      </div>
    </div>
  );
}

// Five stars, filled up to the score. They pop in one after another.
function Stars({ score, className }: { score: number; className: string }) {
  return (
    <div role="img" aria-label={`${score} out of 5 stars`} className={`stars ${className}`}>
      {[0, 1, 2, 3, 4].map((index) => {
        const empty = 100 - Math.min(Math.max(score - index, 0), 1) * 100;
        return (
          <svg key={index} aria-hidden viewBox="0 0 24 24" className="star" style={{ "--i": index } as React.CSSProperties}>
            <path opacity="0.25" d={star} />
            <path d={star} style={{ clipPath: `inset(0 ${empty.toFixed(0)}% 0 0)` }} />
          </svg>
        );
      })}
    </div>
  );
}

const star = "M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7L12 17.7l-6.3 3.4 1.3-7L1.8 9.2l7.1-.9z";
