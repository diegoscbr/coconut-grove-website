import { toPlayableVideoUrl } from "@/lib/video";
import { noArrow } from "@/lib/label";

export type HeroData = {
  eyebrow?: string | null;
  headlineLines?: string[] | null;
  modifier?: string | null;
  subhead?: string | null;
  subheadEmphasis?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  ctaSecondaryLabel?: string | null;
  ctaSecondaryHref?: string | null;
  posterUrl?: string | null;
  videoUrl?: string | null;
};

/**
 * Renders the homepage hero. The markup + classNames are a 1:1 port of
 * prototype/index.html; the design lives entirely in globals.css.
 */
export function Hero({
  hero,
  notes,
}: {
  hero: HeroData | null | undefined;
  notes: { text: string; href: string }[];
}) {
  if (!hero) return null;

  const videoUrl = toPlayableVideoUrl(hero.videoUrl ?? null);
  const posterUrl = hero.posterUrl ?? undefined;
  const ctaHref = hero.ctaHref || "/contact";

  return (
    <section className="hero" aria-labelledby="hero-h">
      {/* Shown instead of the video when a visitor asks for reduced motion. */}
      {posterUrl && (
        <div className="hero-still" style={{ backgroundImage: `url(${posterUrl})` }} />
      )}
      {videoUrl && (
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={posterUrl}
          aria-hidden="true"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      )}
      <div className="hero-inner">
        <div>
          {hero.eyebrow && <p className="hero-eyebrow">{hero.eyebrow}</p>}
          <h1 className="hero-headline" id="hero-h">
            {(hero.headlineLines ?? []).map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </h1>
          {hero.modifier && <p className="hero-modifier">{hero.modifier}</p>}
          {(hero.subhead || hero.subheadEmphasis) && (
            <p className="hero-subhead">
              {hero.subhead}
              {hero.subheadEmphasis && <em>{hero.subheadEmphasis}</em>}
            </p>
          )}
        </div>
        {hero.ctaLabel && (
          <div className="hero-foot">
            <div className="hero-cta-group">
              <a href={ctaHref} className="hero-cta">
                {noArrow(hero.ctaLabel)}
              </a>
              {hero.ctaSecondaryLabel && hero.ctaSecondaryHref && (
                <a href={hero.ctaSecondaryHref} className="hero-cta-secondary">
                  {hero.ctaSecondaryLabel}
                </a>
              )}
            </div>
            <ul className="hero-cta-note">
              {notes.map((note) => (
                <li key={note.href}>
                  <a href={note.href}>{note.text}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
