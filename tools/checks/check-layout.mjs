// check:layout: never a prose max-width on a grid or flex container: it
// shrinks the tracks instead of the text. The cap belongs on p/li.
import fs from 'node:fs';
import { fail, finish } from './lib.mjs';

const css = fs.readFileSync('app/globals.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
let rules = 0;
for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const [sel, body] = [m[1].trim(), m[2]];
  rules++;
  const layout = /display\s*:\s*(grid|flex|inline-flex|inline-grid)/.test(body);
  const mw = body.match(/max-width\s*:\s*([^;]+)/);
  if (layout && mw && /(ch|em|var\(--measure\))/.test(mw[1])) fail(`"${sel}" is a ${body.match(/display\s*:\s*([\w-]+)/)[1]} container with prose max-width ${mw[1].trim()}`);
}
finish('check:layout', `${rules} CSS rules scanned`);
