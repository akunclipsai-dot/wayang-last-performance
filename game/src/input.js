// Input: mouse and keyboard, with a cursor that says what answers back.
// Hovering a hotspot shows its painted label and the verb; hovering an
// inventory item shows its name; clicking a hotspot walks Sastro there and
// the action answers at once. Clicking one inventory item, then another,
// tries to combine them.
import { LAYOUT, VIEW } from './config.js';
import { combineItems, hotspotAt, lookAt, useOn } from './world.js';

export function createInput(canvas, world, onAction) {
  function toLogical(event) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(canvas.width / VIEW.width, canvas.height / VIEW.height);
    const ox = (canvas.width - VIEW.width * scale) / 2;
    const oy = (canvas.height - VIEW.height * scale) / 2;
    return {
      x: (event.clientX - rect.left - ox) / scale,
      y: (event.clientY - rect.top - oy) / scale,
    };
  }

  function inventorySlotAt(x, y) {
    if (y < LAYOUT.inventoryY + 8 || y > LAYOUT.inventoryY + 68) return -1;
    for (let index = 0; index < world.inventory.length; index += 1) {
      const slotX = 150 + index * 185;
      if (x >= slotX && x <= slotX + 170) return index;
    }
    return -1;
  }

  function refreshHover(point) {
    world.mouse = point;
    const hotspot = hotspotAt(world, point.x, point.y);
    world.hover = hotspot ? hotspot.id : null;
    world.hoverHotspot = hotspot;
    const slot = inventorySlotAt(point.x, point.y);
    world.selectedName = world.selected
      ? world.inventory.find((entry) => entry.id === world.selected)?.name ?? ''
      : '';
    canvas.style.cursor = hotspot || slot >= 0 ? 'pointer' : 'default';
  }

  canvas.addEventListener('mousemove', (event) => {
    refreshHover(toLogical(event));
  });

  canvas.addEventListener('click', (event) => {
    const point = toLogical(event);
    refreshHover(point);
    const slot = inventorySlotAt(point.x, point.y);
    if (slot >= 0) {
      const item = world.inventory[slot];
      if (world.selected !== null && world.selected !== item.id) {
        // One item meets another: try to combine them.
        combineItems(world, world.selected, item.id);
        onAction('combine');
      } else {
        world.selected = world.selected === item.id ? null : item.id;
        onAction('select');
      }
      return;
    }
    const hotspot = hotspotAt(world, point.x, point.y);
    if (hotspot) {
      if (world.selected !== null) useOn(world, hotspot);
      else lookAt(world, hotspot);
      onAction('use');
    } else {
      // Clicking empty floor walks Sastro there, and nothing else.
      world.sastro.targetX = Math.max(60, Math.min(VIEW.width - 60, point.x));
      world.sastro.walking = true;
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      world.selected = null;
      return;
    }
    if (event.key === 'm' || event.key === 'M') {
      onAction('mute');
      return;
    }
    if (event.key === 'r' || event.key === 'R') {
      if (world.won) onAction('restart');
      return;
    }
    const digit = Number.parseInt(event.key, 10);
    if (digit >= 1 && digit <= world.inventory.length) {
      const item = world.inventory[digit - 1];
      world.selected = world.selected === item.id ? null : item.id;
      onAction('select');
    }
  });
}
