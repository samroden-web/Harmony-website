import Image from 'next/image';
import { IMAGE_SIZES } from '@/data/images';

// next/image with the real dimensions from data/images.js. Throws at build if a
// photo is missing from the manifest, rather than publishing a distorted image.
export default function Photo({ src, alt, sizes = '(max-width: 760px) 100vw, 50vw', priority = false, className }) {
  const dim = IMAGE_SIZES[src];
  if (!dim) throw new Error(`Image not in data/images.js: ${src}`);
  return <Image src={src} alt={alt} width={dim.w} height={dim.h} sizes={sizes} priority={priority} className={className} />;
}
