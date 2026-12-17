// Which photo goes where on each home page (16 Dec 2026). Chosen by hand so the
// hero collage gets the best rooms and no room appears twice in the page's own
// photos; the gallery further down still shows every photo. Captions are as in
// data/homes.js; "#2" means the second photo with that caption.
// Sam (16 Dec 2026): set every home's photos by hand, not automatically.
// Sam's choices: Front of The Hollies beside the manager's note; Front of The
// Willows removed from the site.
// 17 Dec 2026: 'ai:<key>' places an AI-generated image from data/ai-photos.js
// (labelled on the page). Only beside the text, never in the collage, the
// gallery or the fact sheets, which stay real photos.
import { AI_PHOTOS } from './ai-photos.js';

export const PHOTO_PLAN = {
  'the-hollies': {
    side: ['Games room with pool and table football', 'Main lounge#2'],
    about: 'ai:hollies-pizza',
    mgr: 'Front of The Hollies',
    who: 'Bedroom',
    area: 'Large lawned garden',
    // The five photos the gallery opens on, the first shown large.
    preview: ['Main lounge', 'Kitchen and dining room#2', 'Bedroom', 'Shower room', 'Large lawned garden'],
  },
  'the-willows': {
    side: ['Lounge with doors to the garden', 'Dining area with doors to the garden'],
    about: 'ai:willows-painting',
    mgr: 'Bedroom#2',
    who: 'ai:willows-board-game',
    area: 'Lawned back garden',
    // The five photos the gallery opens on, the first shown large.
    preview: ['Lounge', 'Kitchen and dining area', 'Bedroom', 'Shower room', 'Lawned back garden'],
  },
  'oak-house': {
    side: ['Main lounge#2', 'Dining room opening to the garden'],
    about: 'Modern fitted kitchen',
    mgr: 'Quiet second lounge',
    who: 'Bright dual-aspect bedroom',
    area: 'Garden with patio seating',
    // The five photos the gallery opens on, the first shown large.
    preview: ['Main lounge', 'Modern fitted kitchen', 'Bedroom with en-suite', 'En-suite shower room', 'Detached home with off-road parking'],
  },
  'cherry-blossom-house': {
    side: ['Open-plan living and dining room', 'The young person’s bedroom'],
    about: 'Kitchen',
    mgr: 'Patio seating outside the living room',
    who: 'Private garden bordered by woodland',
    area: 'Detached home with off-road parking',
    // The five photos the gallery opens on, the first shown large.
    preview: ['Open-plan living and dining room', 'Kitchen#2', 'The young person’s bedroom', 'Shower room', 'Garden with patio and lawn'],
  },
  'brook-house': {
    side: ['Lounge', 'Dining room'],
    about: 'Kitchen',
    mgr: 'Lounge#2',
    who: 'Bedroom#2',
    area: 'Large rear garden',
    // The five photos the gallery opens on, the first shown large.
    preview: ['Lounge', 'Kitchen#2', 'Bedroom', 'Shower room', 'Rear garden'],
  },
  'poppy-house': {
    side: ['Bay-fronted bedroom, shown furnished', 'Decking and patio off the kitchen, shown furnished'],
    about: 'Front of Poppy House',
    mgr: 'Bedroom, shown furnished',
    who: null,
    area: 'Long rear garden',
    // The five photos the gallery opens on, the first shown large.
    // Poppy has nine photos, so the preview repeats as little as it can.
    preview: ['Open-plan kitchen and family room, shown furnished', 'Bathroom', 'Hallway', 'Rear garden', 'Front of Poppy House'],
  },
};

// Finds a photo by caption ("Lounge#2" = second photo captioned "Lounge").
export const photoBy = (home, ref) => {
  if (!ref) return null;
  if (ref.startsWith('ai:')) return AI_PHOTOS[ref.slice(3)] || null;
  const [cap, n] = ref.split('#');
  return home.photos.filter((p) => p.cap === cap)[(Number(n) || 1) - 1] || null;
};
