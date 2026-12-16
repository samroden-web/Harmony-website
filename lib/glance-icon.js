// Picks an icon for an At a glance tile from its words (16 Dec 2026).
// Order matters: the first rule that matches wins; "home" is the fallback.
const RULES = [
  [/detached|semi-detached/i, 'home'],
  [/décor|decor|accents/i, 'palette'],
  [/floors|extension/i, 'layers'],
  [/en-suite|shower/i, 'bath'],
  [/bedroom/i, 'bed'],
  [/games/i, 'game'],
  [/kitchen|cooking/i, 'heart'],
  [/garden|lawn|decking|patio/i, 'tree'],
  [/parking|off-road/i, 'car'],
  [/psycholog|regulation 44|visits/i, 'mind'],
  [/sensory|calm/i, 'calm'],
  [/skylight|bright/i, 'sun'],
  [/french doors|doors/i, 'door'],
  [/town centre|trip/i, 'pin'],
  [/lounge|living|family room|open-plan/i, 'sofa'],
  [/24\/7/i, 'clock'],
  [/laundry/i, 'washer'],
  [/travel|college/i, 'bus'],
  [/mentor|support packages/i, 'team'],
  [/core team|staffed|team support/i, 'team'],
  [/staff office|sleep-in/i, 'key'],
  [/quiet|residential/i, 'leaf'],
];
// The big word is tried first ("French doors"), then the line under it.
export const glanceIcon = (g) => {
  for (const text of [g.big, `${g.big} ${g.label}`]) for (const [re, icon] of RULES) if (re.test(text)) return icon;
  return 'home';
};
