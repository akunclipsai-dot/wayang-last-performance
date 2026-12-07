// Puzzles as data, not if-statements: one table of rules, one function that
// reads it. Each rule says what it needs, what it does, and what Sastro says.
// A rule only fires when its `when` holds; otherwise the next rule is tried,
// and the last matching `otherwise` line answers a wrong pairing with a story
// reason instead of a shrug.
//
// The three threads, all open from the start:
//   Lampu   — sumbu + minyak (combined in the inventory) onto the blencong,
//             then a match.   (combination puzzle)
//   Arjuna  — needle & thread from the sewing box onto the torn puppet.
//   Gamelan — the gong from the gamelan chest onto the gamelan frame, and
//             warm tea for Wulan, in either order. (dialogue gate)
// The show begins when all three are done.
import { LINES } from './dialogue.js';

// Taking an item off a hotspot: the hotspot, the item it gives, and the line.
// `when` keeps an item from being taken twice, and keeps the gong locked
// inside the chest until the chest is open.
export const TAKE_RULES = [
  { hotspot: 'sumbu', item: 'sumbu', line: LINES.takeSumbu, when: (w) => !w.tookSumbu },
  { hotspot: 'minyak', item: 'minyak', line: LINES.takeMinyak, when: (w) => !w.tookMinyak },
  { hotspot: 'kotakJahit', item: 'jarum', line: LINES.takeJarum, when: (w) => !w.tookJarum },
  { hotspot: 'peti', item: 'gong', line: LINES.takeGong, when: (w) => w.petiOpen && !w.tookGong },
];

// Using one inventory item on a hotspot.
export const USE_RULES = [
  {
    id: 'tea-for-wulan', item: 'teh', hotspot: 'wulan',
    when: (w) => !w.teaGiven,
    effect: (w) => { w.teaGiven = true; w.wulanMet = true; },
    line: LINES.teaToWulan, consume: true,
  },
  {
    id: 'mend-arjuna', item: 'jarum', hotspot: 'arjuna',
    when: (w) => !w.arjunaFixed,
    effect: (w) => { w.arjunaFixed = true; },
    line: LINES.mendArjuna, consume: true,
  },
  {
    id: 'wick-on-lamp', item: 'sumbuMinyak', hotspot: 'blencong',
    when: (w) => !w.wickIn,
    effect: (w) => { w.wickIn = true; },
    line: LINES.wickOnLamp, consume: true,
  },
  {
    id: 'light-the-lamp', item: 'korek', hotspot: 'blencong',
    when: (w) => w.wickIn && !w.lampLit,
    effect: (w) => { w.lampLit = true; },
    line: LINES.lightLamp, consume: false,
  },
  {
    id: 'hang-the-gong', item: 'gong', hotspot: 'gamelan',
    when: (w) => !w.gongHung,
    effect: (w) => { w.gongHung = true; },
    line: LINES.hangGong, consume: true,
  },
];

// Combining two inventory items.
export const COMBINE_RULES = [
  {
    id: 'oil-the-wick', items: ['sumbu', 'minyak'],
    when: (w) => !w.wickIn,
    effect: () => {},
    line: LINES.combineWick, result: 'sumbuMinyak',
  },
];

// Wrong pairings that deserve a story reason of their own.
const WRONG_LINES = {
  'korek:blencong': LINES.matchDryLamp,
  'korek:arjuna': LINES.matchOnArjuna,
  'korek:peti': LINES.matchOnPeti,
  'minyak:wulan': LINES.oilOnWulan,
  'minyak:blencong': LINES.oilOnLamp,
  'sumbu:wulan': LINES.clothOnWulan,
  'teh:blencong': LINES.teaOnLamp,
  'teh:arjuna': LINES.teaOnArjuna,
  'gong:wulan': LINES.gongToWulan,
  'jarum:wulan': LINES.needleOnWulan,
  'jarum:blencong': LINES.needleOnLamp,
  'korek:wulan': LINES.matchOnWulan,
};

/** Find the take rule for a hotspot, if the world allows it right now. */
export function takeRuleFor(world, hotspotId) {
  return TAKE_RULES.find((rule) => rule.hotspot === hotspotId && (!rule.when || rule.when(world))) ?? null;
}

/** Find the use rule for this item on this hotspot, if the world allows it. */
export function useRuleFor(world, itemId, hotspotId) {
  return USE_RULES.find(
    (rule) => rule.item === itemId && rule.hotspot === hotspotId && rule.when(world),
  ) ?? null;
}

/** Find the combine rule for two inventory items, in either order. */
export function combineRuleFor(world, firstId, secondId) {
  return COMBINE_RULES.find(
    (rule) =>
      rule.items.includes(firstId) && rule.items.includes(secondId) &&
      firstId !== secondId && rule.when(world),
  ) ?? null;
}

/** The story reason for a pairing no rule covers. */
export function wrongPairingLine(itemId, hotspotId) {
  return WRONG_LINES[`${itemId}:${hotspotId}`] ?? LINES.useNothing;
}

/** The show begins only when lamp, puppet and gamelan are all ready. */
export function threadsDone(world) {
  return world.lampLit && world.arjunaFixed && world.gamelanDone;
}
