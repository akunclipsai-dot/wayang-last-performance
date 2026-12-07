// The world: two rooms, one dalang, three parallel puzzle threads, and two
// NPCs who remember. Puzzles are solved from the story, never by trying
// everything on everything: Wulan tells you where the gong is, the sewing box
// holds what the puppet needs, and the lamp wants an oiled wick before a match.
// Every wrong pairing answers with a story reason why not.
import { LAYOUT } from './config.js';
import { exitFor, hotspotsOf } from './rooms.js';
import { LINES, createDialogue, say } from './dialogue.js';
import {
  combineRuleFor, takeRuleFor, threadsDone, useRuleFor, wrongPairingLine,
} from './puzzles.js';

export const STEP = 1 / 60;
const WALK_SPEED = 900;

export function createWorld() {
  return {
    room: 'stage',
    // Sastro walks the floor and answers a click at once, walking briefly.
    sastro: { x: 820, y: LAYOUT.floorY, targetX: 820, walking: false, facing: -1 },
    lampLit: false,
    wickIn: false,
    arjunaFixed: false,
    gongHung: false,
    teaGiven: false,
    gamelanDone: false,
    petiOpen: false,
    tookSumbu: false,
    tookMinyak: false,
    tookJarum: false,
    tookGong: false,
    wulanMet: false,
    won: false,
    showTime: 0,
    steps: 0,
    selected: null,
    hover: null,
    frame: 0,
    inventory: [
      { id: 'teh', name: 'Teh hangat' },
      { id: 'korek', name: 'Korek api' },
    ],
    dialogue: createDialogue(),
  };
}

export function resetWorld(world) {
  const fresh = createWorld();
  for (const key of Object.keys(fresh)) world[key] = fresh[key];
}

export function hasItem(world, itemId) {
  return world.inventory.some((entry) => entry.id === itemId);
}

function addItem(world, itemId, name) {
  if (!hasItem(world, itemId)) world.inventory.push({ id: itemId, name });
}

function removeItem(world, itemId) {
  world.inventory = world.inventory.filter((entry) => entry.id !== itemId);
}

function hotspotCentre(hotspot) {
  // Sastro stands beside the thing he uses, never behind it: the character
  // must stay visible in every frame.
  return { x: hotspot.standX ?? hotspot.x + hotspot.w / 2, y: hotspot.y + hotspot.h };
}

function atHotspot(world, hotspot) {
  return Math.abs(world.sastro.x - hotspotCentre(hotspot).x) < 24;
}

// Sastro walks toward a hotspot; the action fires the moment he arrives.
export function stepWorld(world, dt) {
  world.frame += 1;
  if (world.won && world.showTime < 1) world.showTime = Math.min(1, world.showTime + dt * 0.4);
  if (!world.sastro.walking) return;
  const dx = world.sastro.targetX - world.sastro.x;
  const move = WALK_SPEED * dt;
  if (Math.abs(dx) <= move) {
    world.sastro.x = world.sastro.targetX;
    world.sastro.walking = false;
    if (world.pending) {
      const pending = world.pending;
      world.pending = null;
      applyAction(world, pending.kind, pending.hotspot);
    }
  } else {
    world.sastro.x += Math.sign(dx) * move;
    world.sastro.facing = Math.sign(dx);
  }
}

function walkThenAct(world, hotspot, kind) {
  world.sastro.targetX = hotspotCentre(hotspot).x;
  world.sastro.walking = true;
  world.pending = { kind, hotspot };
  if (atHotspot(world, hotspot)) {
    world.sastro.walking = false;
    world.pending = null;
    applyAction(world, kind, hotspot);
  }
}

// A plain look at a hotspot, or a talk with a person: walk over, then speak.
export function lookAt(world, hotspot) {
  world.steps += 1;
  walkThenAct(world, hotspot, 'look');
}

// Use the selected inventory item on a hotspot, or talk when nothing is selected.
export function useOn(world, hotspot) {
  world.steps += 1;
  if (world.selected === null) {
    walkThenAct(world, hotspot, 'talk');
    return;
  }
  walkThenAct(world, hotspot, 'use');
}

// Two inventory items meet: try to combine them into something new.
export function combineItems(world, firstId, secondId) {
  const rule = combineRuleFor(world, firstId, secondId);
  if (!rule) {
    say(world.dialogue, LINES.combineNothing);
    world.selected = null;
    return;
  }
  rule.effect(world);
  removeItem(world, firstId);
  removeItem(world, secondId);
  const made = rule.result;
  const names = { sumbuMinyak: 'Sumbu berminyak' };
  addItem(world, made, names[made] ?? made);
  say(world.dialogue, rule.line);
  world.selected = null;
}

// After any change, check whether the gamelan is finally playing and whether
// the show can begin. Both orders of tea and gong lead here.
function updateThreads(world) {
  if (world.gongHung && world.teaGiven && !world.gamelanDone) {
    world.gamelanDone = true;
    say(world.dialogue, LINES.wulanPlaying);
  }
  if (threadsDone(world) && !world.won) {
    world.won = true;
    say(world.dialogue, LINES.pentasBegins);
  }
}

function applyAction(world, kind, hotspot) {
  const exit = exitFor(world.room, hotspot.id);
  if (exit && kind !== 'use') {
    world.room = exit;
    world.sastro.x = exit === 'bilik' ? 160 : 1120;
    world.sastro.targetX = world.sastro.x;
    say(world.dialogue, exit === 'bilik' ? LINES.doorToBilik : LINES.doorToStage);
    return;
  }
  // Empty hand: one interaction per hotspot — take what can be taken,
  // talk to people, look at everything else. The rules table decides.
  if (kind === 'look' || kind === 'talk') {
    interact(world, hotspot);
    return;
  }
  // kind === 'use': the selected item meets the hotspot.
  const rule = useRuleFor(world, world.selected, hotspot.id);
  if (rule) {
    rule.effect(world);
    if (rule.consume) removeItem(world, rule.item);
    say(world.dialogue, rule.line);
    world.selected = null;
    updateThreads(world);
    return;
  }
  // Every wrong pairing gets a story reason, not a shrug.
  say(world.dialogue, wrongPairingLine(world.selected, hotspot.id));
  world.selected = null;
}

// One empty-handed interaction: the take table first, then looking and talking.
function interact(world, hotspot) {
  const take = takeRuleFor(world, hotspot.id);
  if (take) {
    const names = {
      sumbu: 'Kain sumbu', minyak: 'Botol minyak',
      jarum: 'Jarum & benang', gong: 'Gong kecil',
    };
    addItem(world, take.item, names[take.item] ?? take.item);
    world[`took${take.item[0].toUpperCase()}${take.item.slice(1)}`] = true;
    say(world.dialogue, take.line);
    return;
  }
  switch (hotspot.id) {
    case 'blencong':
      say(world.dialogue, world.lampLit ? LINES.blencongLit : world.wickIn ? LINES.blencongWicked : LINES.blencongDark);
      break;
    case 'kelir':
      say(world.dialogue, world.arjunaFixed ? LINES.kelirAfter : LINES.kelirBefore);
      break;
    case 'gamelan':
      say(world.dialogue, world.gamelanDone ? LINES.gamelanPlaying : world.gongHung ? LINES.gamelanHung : LINES.gamelanNoGong);
      break;
    case 'peti':
      // First click opens the chest; the take table handles the gong after.
      if (!world.petiOpen) {
        world.petiOpen = true;
        say(world.dialogue, LINES.petiOpen);
      } else {
        say(world.dialogue, LINES.petiEmpty);
      }
      break;
    case 'kotakJahit':
      say(world.dialogue, world.tookJarum ? LINES.kotakEmpty : LINES.kotakJahitLook);
      break;
    case 'arjuna':
      say(world.dialogue, world.arjunaFixed ? LINES.arjunaFixed : LINES.arjunaTorn);
      break;
    case 'minyak':
      say(world.dialogue, LINES.minyakLook);
      break;
    case 'sumbu':
      say(world.dialogue, LINES.sumbuLook);
      break;
    case 'wulan':
      talkToWulan(world);
      break;
    case 'kirno':
      talkToKirno(world);
      break;
    default:
      say(world.dialogue, LINES.useNothing);
  }
}

// Wulan remembers: her greeting changes with what Sastro has already done.
function talkToWulan(world) {
  if (world.won) say(world.dialogue, LINES.wulanWon);
  else if (world.gamelanDone) say(world.dialogue, LINES.wulanPlaying);
  else if (world.teaGiven) say(world.dialogue, LINES.wulanAfterTea);
  else if (world.gongHung) say(world.dialogue, LINES.wulanGongBack);
  else if (world.wulanMet) say(world.dialogue, LINES.wulanColdAgain);
  else {
    world.wulanMet = true;
    say(world.dialogue, LINES.wulanCold);
  }
}

// Kirno watches the stage: what he says depends on whether the lamp is lit.
function talkToKirno(world) {
  if (world.won) say(world.dialogue, LINES.kirnoWon);
  else if (world.lampLit) say(world.dialogue, LINES.kirnoLit);
  else say(world.dialogue, LINES.kirnoDark);
}

/** The hotspot under a click, in the current room: the nearest one whose
 * rectangle holds the point, never merely the first in the list. */
export function hotspotAt(world, x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const hotspot of hotspotsOf(world.room)) {
    if (x < hotspot.x || x > hotspot.x + hotspot.w || y < hotspot.y || y > hotspot.y + hotspot.h) continue;
    const centreX = hotspot.x + hotspot.w / 2;
    const centreY = hotspot.y + hotspot.h / 2;
    const distance = Math.hypot(x - centreX, y - centreY);
    if (distance < bestDistance) {
      best = hotspot;
      bestDistance = distance;
    }
  }
  return best;
}
