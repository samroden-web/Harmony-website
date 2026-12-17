import Photo from './Photo';
import { AI_NOTE } from '@/data/ai-photos';

// Page hero with a photo beside the heading (About, How we care, Careers).
export default function PhotoHero({ kicker, title, photo, alt, ai = false, children }) {
  return (
    <section className="ab-hero ph-hero">
      <div className="wrap ab-hero-grid">
        <div>
          {kicker && <p className="kicker">{kicker}</p>}
          <h1>{title}</h1>
          <div className="ph-lead">{children}</div>
        </div>
        <div className="ab-hero-photo">
          <Photo src={photo} alt={alt} sizes="(max-width: 900px) 100vw, 45vw" priority />
          {ai && <span className="ai-badge">{AI_NOTE}</span>}
        </div>
      </div>
    </section>
  );
}
