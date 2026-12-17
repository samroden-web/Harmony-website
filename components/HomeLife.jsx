import Photo from './Photo';
import { HOME_LIFE } from '@/data/home-life';

// "Life at <home>": real everyday photos from the team (data/home-life.js).
// The caption describes each photo, so the image itself has empty alt text
// (axe flags alt text repeated in a caption).
export default function HomeLife({ home }) {
  const photos = HOME_LIFE[home.slug];
  if (!photos?.length) return null;
  return (
    <section className="section" id="life" aria-labelledby="life-title">
      <div className="wrap">
        <h2 id="life-title" className="bv-title">
          <span className="oc-tag oc-tag-dark">Everyday life</span> Life at {home.name}
        </h2>
        <ul className="hm-life">
          {photos.map((p) => (
            <li key={p.src}>
              <figure>
                <Photo src={p.src} alt="" sizes="(max-width: 700px) 50vw, 25vw" />
                <figcaption>{p.cap}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
