// The screenshot scenes behind ?shot=start|bilik|lamp|win. Each one plays the
// real rules forward from a fresh world, by the same clicks a player would
// make, so the frame is what the game really looks like and the same seed
// always gives the same frame. No randomness anywhere: the scenes are fixed
// action lists.
import { ALL_HOTSPOTS } from './config.js';
import { combineItems, lookAt, resetWorld, useOn } from './world.js';

function hotspot(id) {
  return ALL_HOTSPOTS.find((entry) => entry.id === id);
}

function finishWalk(world) {
  for (let index = 0; index < 600; index += 1) {
    if (!world.sastro.walking) break;
    world.sastro.x = world.sastro.targetX;
    world.sastro.walking = false;
    if (world.pending) {
      const pending = world.pending;
      world.pending = null;
      // Sastro is already there, so the same click answers at once.
      if (pending.kind === 'use') useOn(world, pending.hotspot);
      else lookAt(world, pending.hotspot);
    }
  }
  // A fixed frame, so the lamp's flicker and the shadows never move.
  world.frame = 30;
}

function selectUse(world, itemId, hotspotId) {
  world.selected = itemId;
  useOn(world, hotspot(hotspotId));
  finishWalk(world);
}

function goToBilik(world) {
  lookAt(world, hotspot('doorBilik'));
  finishWalk(world);
}

function goToStage(world) {
  lookAt(world, hotspot('doorStage'));
  finishWalk(world);
}

/** Set `world` to the named scene. */
export function stageShot(name, world) {
  resetWorld(world);
  if (name === 'bilik') {
    // The gong is found: tea for Wulan, then the back room, chest, gong.
    selectUse(world, 'teh', 'wulan');
    goToBilik(world);
    lookAt(world, hotspot('peti'));
    finishWalk(world);
    lookAt(world, hotspot('peti'));
    finishWalk(world);
    world.hover = 'peti';
    world.hoverHotspot = hotspot('peti');
    return;
  }
  if (name === 'lamp') {
    // The lamp burns and Arjuna stands: wick, oil, needle, then fire.
    goToBilik(world);
    lookAt(world, hotspot('sumbu'));
    finishWalk(world);
    lookAt(world, hotspot('minyak'));
    finishWalk(world);
    lookAt(world, hotspot('kotakJahit'));
    finishWalk(world);
    selectUse(world, 'jarum', 'arjuna');
    combineItems(world, 'sumbu', 'minyak');
    goToStage(world);
    selectUse(world, 'sumbuMinyak', 'blencong');
    selectUse(world, 'korek', 'blencong');
    world.hover = 'kelir';
    world.hoverHotspot = hotspot('kelir');
    return;
  }
  if (name === 'win') {
    // The whole show: tea and gong first, then the lamp and the puppet.
    selectUse(world, 'teh', 'wulan');
    goToBilik(world);
    lookAt(world, hotspot('peti'));
    finishWalk(world);
    lookAt(world, hotspot('peti'));
    finishWalk(world);
    lookAt(world, hotspot('sumbu'));
    finishWalk(world);
    lookAt(world, hotspot('minyak'));
    finishWalk(world);
    lookAt(world, hotspot('kotakJahit'));
    finishWalk(world);
    selectUse(world, 'jarum', 'arjuna');
    combineItems(world, 'sumbu', 'minyak');
    goToStage(world);
    selectUse(world, 'gong', 'gamelan');
    selectUse(world, 'sumbuMinyak', 'blencong');
    selectUse(world, 'korek', 'blencong');
    // Step aside, so the win banner is never hidden behind Sastro.
    world.sastro.x = 820;
    world.sastro.targetX = 820;
    world.showTime = 1;
    world.hover = null;
    world.hoverHotspot = null;
    return;
  }
  // start: the opening frame — lamp dark, Wulan waiting, Kirno watching.
  world.hover = 'blencong';
  world.hoverHotspot = hotspot('blencong');
  world.frame = 30;
}
