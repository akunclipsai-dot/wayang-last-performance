// The renderer: every pixel of the wayang stage is drawn here, by hand, on
// one canvas. Night indigo, one warm lamp as the focal point, cream kelir with
// black wayang shadows, red batik accents. No image is loaded: the art is flat
// shapes, gradients and silhouettes, so the game needs no network at all.
import { COLORS, LAYOUT, STARS, VIEW } from './config.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapLines(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const trial = current ? `${current} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = trial;
    }
  }
  if (current) lines.push(current);
  return lines;
}

// A row of red batik triangles along a frame edge.
function batikEdge(ctx, x, y, w, tooth) {
  ctx.fillStyle = COLORS.batikRed;
  const count = Math.floor(w / tooth);
  for (let i = 0; i < count; i += 1) {
    const tx = x + i * tooth;
    ctx.beginPath();
    ctx.moveTo(tx, y);
    ctx.lineTo(tx + tooth / 2, y + 12);
    ctx.lineTo(tx + tooth, y);
    ctx.closePath();
    ctx.fill();
  }
}

// ---- Wayang shadows on the kelir ---------------------------------------
// Each shadow is a black silhouette: a crown, a profile face, a robe, an arm.
// Drawn against the cream screen, they read at any size.

function drawShadowArjuna(ctx, x, y, s) {
  ctx.fillStyle = COLORS.ink;
  ctx.beginPath();
  // Tall pointed crown.
  ctx.moveTo(x - 8 * s, y - 150 * s);
  ctx.lineTo(x + 2 * s, y - 210 * s);
  ctx.lineTo(x + 10 * s, y - 150 * s);
  ctx.lineTo(x + 6 * s, y - 132 * s);
  ctx.lineTo(x - 4 * s, y - 132 * s);
  ctx.closePath();
  ctx.fill();
  // Head in profile, nose pointing left.
  ctx.beginPath();
  ctx.arc(x, y - 118 * s, 16 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 14 * s, y - 122 * s);
  ctx.lineTo(x - 30 * s, y - 112 * s);
  ctx.lineTo(x - 14 * s, y - 108 * s);
  ctx.closePath();
  ctx.fill();
  // Robe, flaring to the floor.
  ctx.beginPath();
  ctx.moveTo(x - 14 * s, y - 104 * s);
  ctx.lineTo(x + 14 * s, y - 104 * s);
  ctx.lineTo(x + 26 * s, y);
  ctx.lineTo(x - 26 * s, y);
  ctx.closePath();
  ctx.fill();
  // One long arm, bent, holding nothing but the story.
  ctx.strokeStyle = COLORS.ink;
  ctx.lineWidth = 7 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 10 * s, y - 92 * s);
  ctx.lineTo(x + 34 * s, y - 60 * s);
  ctx.lineTo(x + 30 * s, y - 30 * s);
  ctx.stroke();
  // A thin kris at the waist.
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.moveTo(x - 12 * s, y - 40 * s);
  ctx.lineTo(x - 34 * s, y - 18 * s);
  ctx.stroke();
}

function drawShadowSemar(ctx, x, y, s) {
  ctx.fillStyle = COLORS.ink;
  // Round belly, small head with a topknot — the clown-servant, unmistakable.
  ctx.beginPath();
  ctx.arc(x, y - 44 * s, 32 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y - 94 * s, 16 * s, 0, Math.PI * 2);
  ctx.fill();
  // Topknot.
  ctx.beginPath();
  ctx.moveTo(x - 8 * s, y - 106 * s);
  ctx.lineTo(x, y - 124 * s);
  ctx.lineTo(x + 8 * s, y - 106 * s);
  ctx.closePath();
  ctx.fill();
  // A sash across the belly.
  ctx.strokeStyle = COLORS.kelir;
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(x - 28 * s, y - 60 * s);
  ctx.lineTo(x + 28 * s, y - 30 * s);
  ctx.stroke();
  // Long arms, curved down, hands open.
  ctx.strokeStyle = COLORS.ink;
  ctx.lineWidth = 7 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 28 * s, y - 56 * s);
  ctx.quadraticCurveTo(x - 48 * s, y - 40 * s, x - 46 * s, y - 16 * s);
  ctx.moveTo(x + 28 * s, y - 56 * s);
  ctx.quadraticCurveTo(x + 48 * s, y - 40 * s, x + 46 * s, y - 16 * s);
  ctx.stroke();
}

function drawGunungan(ctx, x, y, s) {
  // The mountain-tree: the screen's centrepiece. Wide at the base, a small
  // arched door in its belly, a finial on top — a mountain, not a leaf.
  ctx.fillStyle = COLORS.ink;
  ctx.beginPath();
  ctx.moveTo(x, y - 140 * s);
  ctx.quadraticCurveTo(x + 52 * s, y - 96 * s, x + 58 * s, y - 30 * s);
  ctx.quadraticCurveTo(x + 58 * s, y - 6 * s, x + 30 * s, y);
  ctx.lineTo(x - 30 * s, y);
  ctx.quadraticCurveTo(x - 58 * s, y - 6 * s, x - 58 * s, y - 30 * s);
  ctx.quadraticCurveTo(x - 52 * s, y - 96 * s, x, y - 140 * s);
  ctx.fill();
  // The finial.
  ctx.beginPath();
  ctx.moveTo(x - 6 * s, y - 140 * s);
  ctx.lineTo(x, y - 164 * s);
  ctx.lineTo(x + 6 * s, y - 140 * s);
  ctx.closePath();
  ctx.fill();
  // The door in the mountain, and the veins of the tree.
  ctx.fillStyle = COLORS.kelir;
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y - 52 * s);
  ctx.lineTo(x, y - 78 * s);
  ctx.lineTo(x + 13 * s, y - 52 * s);
  ctx.lineTo(x + 13 * s, y - 16 * s);
  ctx.lineTo(x - 13 * s, y - 16 * s);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = COLORS.kelir;
  ctx.lineWidth = 2 * s;
  ctx.beginPath();
  ctx.moveTo(x, y - 84 * s);
  ctx.lineTo(x, y - 130 * s);
  ctx.moveTo(x - 20 * s, y - 100 * s);
  ctx.lineTo(x - 34 * s, y - 118 * s);
  ctx.moveTo(x + 20 * s, y - 100 * s);
  ctx.lineTo(x + 34 * s, y - 118 * s);
  ctx.stroke();
}

// ---- The stage ----------------------------------------------------------

function drawNight(ctx, world) {
  const sky = ctx.createLinearGradient(0, 0, 0, LAYOUT.floorY);
  sky.addColorStop(0, COLORS.nightTop);
  sky.addColorStop(1, COLORS.nightBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW.width, LAYOUT.floorY);
  ctx.fillStyle = 'rgba(240, 230, 200, 0.85)';
  for (const [sx, sy] of STARS) {
    ctx.beginPath();
    ctx.arc(sx, sy, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  // The lit lamp warms the whole room.
  if (world.lampLit) {
    const warm = ctx.createRadialGradient(640, 130, 20, 640, 300, 620);
    warm.addColorStop(0, 'rgba(255, 200, 90, 0.30)');
    warm.addColorStop(1, 'rgba(255, 200, 90, 0)');
    ctx.fillStyle = warm;
    ctx.fillRect(0, 0, VIEW.width, LAYOUT.floorY);
  }
}

function drawKelir(ctx, world) {
  // Wooden frame.
  ctx.fillStyle = COLORS.frameWood;
  ctx.fillRect(84, 64, 1112, 416);
  ctx.fillStyle = COLORS.frameWoodDark;
  ctx.fillRect(84, 64, 1112, 10);
  ctx.fillRect(84, 470, 1112, 10);
  // The cream screen, brighter once the lamp is lit.
  ctx.fillStyle = world.lampLit ? COLORS.kelir : COLORS.kelirShadow;
  ctx.fillRect(96, 76, 1088, 392);
  // A low landscape along the bottom of the screen, so the cream is never
  // empty: rolling hills and a tree line in a darker cream.
  ctx.fillStyle = 'rgba(190, 168, 120, 0.55)';
  ctx.beginPath();
  ctx.moveTo(96, 468);
  ctx.lineTo(96, 428);
  ctx.quadraticCurveTo(300, 400, 520, 432);
  ctx.quadraticCurveTo(760, 458, 980, 424);
  ctx.quadraticCurveTo(1100, 408, 1184, 432);
  ctx.lineTo(1184, 468);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(120, 96, 60, 0.5)';
  for (const [tx, th] of [[180, 26], [240, 34], [1060, 30], [1120, 24]]) {
    ctx.beginPath();
    ctx.moveTo(tx, 440);
    ctx.lineTo(tx + 10, 440 - th);
    ctx.lineTo(tx + 20, 440);
    ctx.closePath();
    ctx.fill();
  }
  // Batik teeth along the top of the frame.
  batikEdge(ctx, 96, 64, 1088, 44);
  // Corner ornaments on the screen.
  ctx.fillStyle = COLORS.batikRed;
  for (const [cx, cy] of [[116, 96], [1164, 96], [116, 448], [1164, 448]]) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 10);
    ctx.lineTo(cx + 10, cy);
    ctx.lineTo(cx, cy + 10);
    ctx.lineTo(cx - 10, cy);
    ctx.closePath();
    ctx.fill();
  }
  // Shadows on the screen, swaying almost imperceptibly. The mountain stands
  // left of centre, so Sastro never wears it as a hat.
  const sway = Math.sin(world.frame * 0.01) * 2;
  drawGunungan(ctx, 470 + sway, 462, 0.85);
  drawShadowSemar(ctx, 250, 462, 1.0);
  if (world.arjunaFixed) drawShadowArjuna(ctx, 950 + sway, 462, 1.15);
  // When the show is on, a second puppet joins the dance.
  if (world.won) drawShadowSemar(ctx, 1050 - sway, 462, 0.9);
}

function drawBlencong(ctx, world) {
  const cx = 640;
  // The chain from the ceiling, brass-dark so it reads against the night.
  ctx.strokeStyle = '#8a6d1f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx, 0);
  ctx.lineTo(cx, 62);
  ctx.stroke();
  const flicker = world.lampLit ? Math.sin(world.frame * 0.11) * 0.12 + 1 : 1;
  if (world.lampLit) {
    const halo = ctx.createRadialGradient(cx, 130, 6, cx, 130, 150 * flicker);
    halo.addColorStop(0, 'rgba(255, 220, 130, 0.75)');
    halo.addColorStop(1, 'rgba(255, 220, 130, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, 130, 150 * flicker, 0, Math.PI * 2);
    ctx.fill();
  }
  // Brass bowl and glass chimney.
  ctx.fillStyle = COLORS.gold;
  ctx.beginPath();
  ctx.moveTo(cx - 34, 158);
  ctx.lineTo(cx - 20, 196);
  ctx.lineTo(cx + 20, 196);
  ctx.lineTo(cx + 34, 158);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = world.lampLit ? COLORS.lampGlass : '#8fa3b8';
  ctx.beginPath();
  ctx.moveTo(cx - 18, 158);
  ctx.lineTo(cx - 12, 108);
  ctx.lineTo(cx + 12, 108);
  ctx.lineTo(cx + 18, 158);
  ctx.closePath();
  ctx.fill();
  if (world.lampLit) {
    // The flame.
    ctx.fillStyle = '#ffdf6e';
    ctx.beginPath();
    ctx.moveTo(cx, 96);
    ctx.quadraticCurveTo(cx + 12, 122, cx, 142);
    ctx.quadraticCurveTo(cx - 12, 122, cx, 96);
    ctx.fill();
    ctx.fillStyle = '#ff9d2e';
    ctx.beginPath();
    ctx.moveTo(cx, 116);
    ctx.quadraticCurveTo(cx + 6, 132, cx, 142);
    ctx.quadraticCurveTo(cx - 6, 132, cx, 116);
    ctx.fill();
  }
  ctx.fillStyle = COLORS.frameWoodDark;
  ctx.fillRect(cx - 16, 96, 32, 10);
}

function drawGamelan(ctx, world) {
  // Wooden frame and bronze bars.
  ctx.fillStyle = COLORS.frameWood;
  ctx.fillRect(104, 500, 320, 84);
  ctx.fillStyle = COLORS.frameWoodDark;
  ctx.fillRect(104, 500, 320, 10);
  for (let i = 0; i < 6; i += 1) {
    const bx = 122 + i * 50;
    ctx.fillStyle = i % 2 ? '#c9a227' : '#a8821f';
    roundRect(ctx, bx, 522, 40, 44, 6);
    ctx.fill();
  }
  // The gong stand: an empty hook until the gong comes home.
  ctx.strokeStyle = COLORS.frameWoodDark;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(150, 500);
  ctx.lineTo(150, 452);
  ctx.lineTo(230, 452);
  ctx.lineTo(230, 500);
  ctx.stroke();
  if (world.gongHung) {
    ctx.fillStyle = COLORS.gold;
    ctx.beginPath();
    ctx.arc(190, 478, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = COLORS.goldBright;
    ctx.beginPath();
    ctx.arc(190, 478, 10, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = COLORS.goldBright;
    ctx.font = 'bold 18px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('gong hilang', 190, 442);
    ctx.textAlign = 'left';
  }
  // Music notes drift up once the gamelan plays.
  if (world.gamelanDone) {
    ctx.fillStyle = COLORS.goldBright;
    ctx.font = '28px Georgia, serif';
    const bob = Math.sin(world.frame * 0.05) * 6;
    ctx.fillText('♪', 250, 430 + bob);
    ctx.fillText('♫', 320, 415 - bob);
  }
}

function drawWulan(ctx, world) {
  const x = 350;
  const y = LAYOUT.floorY;
  // Seated, cross-legged, facing the gamelan.
  ctx.fillStyle = COLORS.kebaya;
  ctx.beginPath();
  ctx.moveTo(x - 46, y);
  ctx.lineTo(x - 30, y - 84);
  ctx.lineTo(x + 30, y - 84);
  ctx.lineTo(x + 46, y);
  ctx.closePath();
  ctx.fill();
  // Sash.
  ctx.fillStyle = COLORS.sash;
  ctx.fillRect(x - 30, y - 62, 60, 10);
  // Arms reaching to the bars.
  ctx.strokeStyle = COLORS.skin;
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 22, y - 72);
  ctx.lineTo(x - 58, y - 40);
  ctx.moveTo(x + 22, y - 72);
  ctx.lineTo(x + 56, y - 44);
  ctx.stroke();
  // Head with dark hair, a bun, and a face.
  ctx.fillStyle = COLORS.skin;
  ctx.beginPath();
  ctx.arc(x, y - 104, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = COLORS.hair;
  ctx.beginPath();
  ctx.arc(x, y - 110, 22, Math.PI * 0.95, Math.PI * 2.05);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x - 14, y - 104, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y - 128, 9, 0, Math.PI * 2);
  ctx.fill();
  // A gold collar on the kebaya.
  ctx.strokeStyle = COLORS.sash;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 14, y - 82);
  ctx.lineTo(x, y - 68);
  ctx.lineTo(x + 14, y - 82);
  ctx.stroke();
  ctx.fillStyle = COLORS.ink;
  ctx.beginPath();
  ctx.arc(x - 8, y - 106, 2.5, 0, Math.PI * 2);
  ctx.arc(x + 8, y - 106, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // When she plays, her mallets blur.
  if (world.gamelanDone) {
    ctx.strokeStyle = COLORS.goldBright;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 58, y - 40);
    ctx.lineTo(x - 70, y - 58);
    ctx.moveTo(x + 56, y - 44);
    ctx.lineTo(x + 68, y - 62);
    ctx.stroke();
  }
}

function drawKirno(ctx, world) {
  const x = 100;
  const y = LAYOUT.floorY;
  // A small boy, sitting with his knees up, watching.
  ctx.fillStyle = '#1c1a2e';
  ctx.beginPath();
  ctx.moveTo(x - 30, y);
  ctx.lineTo(x - 24, y - 52);
  ctx.lineTo(x + 24, y - 52);
  ctx.lineTo(x + 30, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = COLORS.skin;
  ctx.beginPath();
  ctx.arc(x, y - 68, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = COLORS.batikRed;
  ctx.fillRect(x - 18, y - 82, 36, 8);
  ctx.fillStyle = COLORS.ink;
  ctx.beginPath();
  ctx.arc(x - 6, y - 70, 2, 0, Math.PI * 2);
  ctx.arc(x + 6, y - 70, 2, 0, Math.PI * 2);
  ctx.fill();
  // His eyes follow the lamp: wide when it is lit.
  if (world.lampLit) {
    ctx.strokeStyle = COLORS.goldBright;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y - 60, 7, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
}

function drawSastro(ctx, world) {
  const x = world.sastro.x;
  const y = LAYOUT.floorY;
  const bob = world.sastro.walking ? Math.abs(Math.sin(world.frame * 0.3)) * 4 : 0;
  const top = y - 240 + bob;
  // Sarong.
  ctx.fillStyle = COLORS.sarong;
  ctx.beginPath();
  ctx.moveTo(x - 34, y);
  ctx.lineTo(x - 28, top + 130);
  ctx.lineTo(x + 28, top + 130);
  ctx.lineTo(x + 34, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = COLORS.gold;
  ctx.fillRect(x - 34, y - 8, 68, 6);
  // Batik shirt.
  ctx.fillStyle = COLORS.shirt;
  ctx.beginPath();
  ctx.moveTo(x - 36, top + 132);
  ctx.lineTo(x - 30, top + 62);
  ctx.lineTo(x + 30, top + 62);
  ctx.lineTo(x + 36, top + 132);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(232, 182, 76, 0.7)';
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(x - 18 + i * 18, top + 96, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Gold sash.
  ctx.fillStyle = COLORS.sash;
  ctx.fillRect(x - 36, top + 118, 72, 12);
  // Arms: one holds the cempala, the knocker of the dalang.
  ctx.strokeStyle = COLORS.skin;
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 28, top + 74);
  ctx.lineTo(x - 52, top + 118);
  ctx.moveTo(x + 28, top + 74);
  ctx.lineTo(x + 48, top + 110);
  ctx.stroke();
  ctx.fillStyle = COLORS.frameWood;
  ctx.fillRect(x + 40, top + 104, 18, 26);
  // Head, with a face — the eye goes to the face first.
  ctx.fillStyle = COLORS.skin;
  ctx.beginPath();
  ctx.arc(x, top + 34, 26, 0, Math.PI * 2);
  ctx.fill();
  // Udeng, the Javanese headcloth, with its knot.
  ctx.fillStyle = COLORS.ink;
  ctx.beginPath();
  ctx.arc(x, top + 26, 26, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 18, top + 8);
  ctx.lineTo(x + 34, top - 6);
  ctx.lineTo(x + 30, top + 14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = COLORS.gold;
  ctx.fillRect(x - 26, top + 12, 52, 5);
  // Eyes, moustache, smile.
  ctx.fillStyle = COLORS.ink;
  const look = world.sastro.facing >= 0 ? 2 : -2;
  ctx.beginPath();
  ctx.arc(x - 9 + look, top + 32, 3, 0, Math.PI * 2);
  ctx.arc(x + 9 + look, top + 32, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = COLORS.ink;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 10, top + 44);
  ctx.lineTo(x + 10, top + 44);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, top + 50, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // A long shadow on the floor.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(x + 20, y + 4, 60, 7, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawDoor(ctx, x, warm) {
  // A dark doorway; warm light spills from the room beyond.
  ctx.fillStyle = COLORS.frameWoodDark;
  ctx.fillRect(x - 8, 364, 120, 236);
  const glow = ctx.createLinearGradient(x, 372, x, 600);
  glow.addColorStop(0, warm ? 'rgba(255, 200, 90, 0.85)' : '#0a0d20');
  glow.addColorStop(1, warm ? 'rgba(255, 180, 60, 0.35)' : '#05070f');
  ctx.fillStyle = glow;
  ctx.fillRect(x, 372, 104, 228);
  ctx.fillStyle = COLORS.batikRed;
  ctx.fillRect(x, 372, 104, 18);
  batikEdge(ctx, x, 390, 104, 26);
}

function drawFloor(ctx, world) {
  ctx.fillStyle = COLORS.floor;
  ctx.fillRect(0, LAYOUT.floorY, VIEW.width, 12);
  ctx.fillStyle = COLORS.floorDark;
  ctx.fillRect(0, LAYOUT.floorY + 12, VIEW.width, 4);
  // A woven mat under the stage.
  ctx.fillStyle = COLORS.mat;
  ctx.fillRect(430, LAYOUT.floorY - 4, 420, 8);
  ctx.strokeStyle = 'rgba(232, 182, 76, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(430, LAYOUT.floorY);
  ctx.lineTo(850, LAYOUT.floorY);
  ctx.stroke();
  // Dark heads of the audience, low in the foreground.
  ctx.fillStyle = 'rgba(8, 8, 18, 0.9)';
  for (const hx of [480, 570, 760, 900]) {
    ctx.beginPath();
    ctx.arc(hx, LAYOUT.floorY - 2, 26, Math.PI, 0);
    ctx.fill();
  }
  if (world.won) {
    // The audience leans in when the show begins.
    ctx.fillStyle = 'rgba(255, 215, 106, 0.9)';
    ctx.font = '16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('penonton menahan napas', 690, LAYOUT.floorY - 34);
    ctx.textAlign = 'left';
  }
}

function drawWinBanner(ctx, world) {
  if (!world.won) return;
  // A small gold ribbon low in the frame, behind Sastro, never covering
  // the lamp — the focal point stays clear.
  const reveal = Math.min(1, world.showTime * 2);
  ctx.save();
  ctx.globalAlpha = reveal;
  ctx.fillStyle = '#7c2424';
  roundRect(ctx, 300, 548, 680, 44, 10);
  ctx.fill();
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 3;
  roundRect(ctx, 300, 548, 680, 44, 10);
  ctx.stroke();
  ctx.fillStyle = COLORS.goldBright;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('PENTAS DIMULAI', 640, 578);
  ctx.textAlign = 'left';
  ctx.restore();
}

// ---- The back room ------------------------------------------------------

function drawBilik(ctx, world) {
  const wall = ctx.createLinearGradient(0, 0, 0, LAYOUT.floorY);
  wall.addColorStop(0, '#171226');
  wall.addColorStop(1, '#2c2118');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, VIEW.width, LAYOUT.floorY);
  // Vertical planks.
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  for (let x = 120; x < VIEW.width; x += 120) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, LAYOUT.floorY);
    ctx.stroke();
  }
  // Shelves with bottles on the left.
  ctx.fillStyle = COLORS.frameWood;
  ctx.fillRect(90, 330, 280, 14);
  ctx.fillRect(90, 210, 280, 14);
  if (!world.tookMinyak) {
    // The oil bottle, catching the light.
    ctx.fillStyle = '#3f6b2f';
    roundRect(ctx, 170, 238, 44, 84, 8);
    ctx.fill();
    ctx.fillStyle = '#2c4a20';
    ctx.fillRect(184, 224, 16, 16);
    ctx.fillStyle = COLORS.goldBright;
    ctx.fillRect(174, 268, 36, 22);
  }
  // Small puppet heads on the top shelf.
  ctx.fillStyle = COLORS.ink;
  for (const hx of [260, 310]) {
    ctx.beginPath();
    ctx.arc(hx, 192, 14, 0, Math.PI * 2);
    ctx.fill();
  }
  // The workbench.
  ctx.fillStyle = COLORS.frameWood;
  ctx.fillRect(420, 516, 460, 20);
  ctx.fillStyle = COLORS.frameWoodDark;
  ctx.fillRect(440, 536, 18, 64);
  ctx.fillRect(842, 536, 18, 64);
  // The sewing box on the bench.
  ctx.fillStyle = COLORS.batikRed;
  roundRect(ctx, 462, 448, 150, 68, 8);
  ctx.fill();
  ctx.fillStyle = COLORS.batikRedDark;
  ctx.fillRect(462, 448, 150, 12);
  ctx.fillStyle = COLORS.gold;
  ctx.fillRect(528, 470, 18, 18);
  if (!world.tookJarum) {
    // The needle lies flat on the box lid, thread looped beside it.
    ctx.strokeStyle = '#e8e8e8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(486, 442);
    ctx.lineTo(556, 442);
    ctx.stroke();
    ctx.strokeStyle = COLORS.batikRed;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(556, 442);
    ctx.quadraticCurveTo(576, 452, 560, 460);
    ctx.stroke();
  }
  // The folded wick cloth, draped with a wavy edge.
  if (!world.tookSumbu) {
    ctx.fillStyle = COLORS.kelir;
    ctx.beginPath();
    ctx.moveTo(648, 468);
    ctx.lineTo(790, 468);
    ctx.lineTo(790, 500);
    ctx.quadraticCurveTo(755, 512, 720, 502);
    ctx.quadraticCurveTo(685, 512, 648, 500);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#c9b98f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(660, 482);
    ctx.lineTo(778, 482);
    ctx.stroke();
  }
  // The puppet rack: four shadows on a pole, big enough to read.
  ctx.strokeStyle = COLORS.frameWoodDark;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(890, 190);
  ctx.lineTo(1130, 190);
  ctx.stroke();
  drawShadowSemar(ctx, 925, 340, 0.85);
  if (!world.arjunaFixed) {
    drawShadowArjuna(ctx, 1000, 350, 0.95);
    // The tear: a red mark on the puppet's arm.
    ctx.strokeStyle = COLORS.batikRed;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(1024, 306);
    ctx.lineTo(1036, 322);
    ctx.moveTo(1036, 306);
    ctx.lineTo(1024, 322);
    ctx.stroke();
  } else {
    drawShadowArjuna(ctx, 1000, 350, 0.95);
  }
  drawShadowSemar(ctx, 1080, 340, 0.8);
  // A small hanging lamp warms the back room, and a mat lies on the floor.
  ctx.strokeStyle = '#8a6d1f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(640, 0);
  ctx.lineTo(640, 90);
  ctx.stroke();
  const lampGlow = ctx.createRadialGradient(640, 130, 4, 640, 130, 90);
  lampGlow.addColorStop(0, 'rgba(255, 210, 110, 0.5)');
  lampGlow.addColorStop(1, 'rgba(255, 210, 110, 0)');
  ctx.fillStyle = lampGlow;
  ctx.beginPath();
  ctx.arc(640, 130, 90, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = COLORS.gold;
  ctx.beginPath();
  ctx.moveTo(626, 128);
  ctx.lineTo(654, 128);
  ctx.lineTo(646, 156);
  ctx.lineTo(634, 156);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = COLORS.mat;
  ctx.fillRect(480, LAYOUT.floorY - 4, 320, 8);
  // The gamelan chest.
  ctx.fillStyle = COLORS.frameWood;
  roundRect(ctx, 948, 500, 252, 100, 10);
  ctx.fill();
  ctx.fillStyle = COLORS.gold;
  ctx.fillRect(948, 542, 252, 10);
  ctx.fillRect(1064, 500, 20, 100);
  if (world.petiOpen) {
    // Lid swung open, gong inside until it is taken.
    ctx.fillStyle = COLORS.frameWoodDark;
    ctx.beginPath();
    ctx.moveTo(948, 500);
    ctx.lineTo(900, 420);
    ctx.lineTo(1150, 420);
    ctx.lineTo(1200, 500);
    ctx.closePath();
    ctx.fill();
    if (!world.tookGong) {
      ctx.fillStyle = COLORS.gold;
      ctx.beginPath();
      ctx.arc(1074, 540, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = COLORS.goldBright;
      ctx.beginPath();
      ctx.arc(1074, 540, 12, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  drawDoor(ctx, 24, true);
  // Floor.
  ctx.fillStyle = COLORS.floor;
  ctx.fillRect(0, LAYOUT.floorY, VIEW.width, 12);
  ctx.fillStyle = COLORS.floorDark;
  ctx.fillRect(0, LAYOUT.floorY + 12, VIEW.width, 4);
}

// ---- Hotspot glow, dialogue, inventory ----------------------------------

function drawHoverGlow(ctx, world) {
  if (!world.hover) return;
  const hotspot = world.hoverHotspot;
  if (!hotspot) return;
  const cx = hotspot.x + hotspot.w / 2;
  const cy = hotspot.y + hotspot.h / 2;
  const radius = Math.max(hotspot.w, hotspot.h) * 0.45 + 16;
  const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, radius);
  glow.addColorStop(0, 'rgba(255, 205, 100, 0.35)');
  glow.addColorStop(1, 'rgba(255, 205, 100, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();
  // A painted label above the hotspot, not a wireframe.
  const label = hotspot.label;
  ctx.font = 'bold 18px Georgia, serif';
  const width = ctx.measureText(label).width + 28;
  const lx = Math.max(8, Math.min(VIEW.width - width - 8, cx - width / 2));
  const ly = Math.max(8, hotspot.y - 40);
  ctx.fillStyle = 'rgba(14, 19, 48, 0.92)';
  roundRect(ctx, lx, ly, width, 32, 8);
  ctx.fill();
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 2;
  roundRect(ctx, lx, ly, width, 32, 8);
  ctx.stroke();
  ctx.fillStyle = COLORS.goldBright;
  ctx.textAlign = 'center';
  ctx.fillText(label, lx + width / 2, ly + 22);
  ctx.textAlign = 'left';
  // The verb, by the cursor: what answers back.
  if (world.mouse) {
    const verb = world.selected ? `Pakai ${world.selectedName}` : 'Lihat';
    ctx.font = '15px Georgia, serif';
    const vw = ctx.measureText(verb).width + 20;
    ctx.fillStyle = 'rgba(14, 19, 48, 0.85)';
    roundRect(ctx, world.mouse.x + 14, world.mouse.y + 14, vw, 26, 6);
    ctx.fill();
    ctx.fillStyle = COLORS.text;
    ctx.fillText(verb, world.mouse.x + 24, world.mouse.y + 32);
  }
}

function drawDialogue(ctx, world) {
  const line = world.dialogue.current;
  ctx.fillStyle = COLORS.panel;
  roundRect(ctx, 24, LAYOUT.dialogueY, VIEW.width - 48, LAYOUT.dialogueH, 10);
  ctx.fill();
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.lineWidth = 2;
  roundRect(ctx, 24, LAYOUT.dialogueY, VIEW.width - 48, LAYOUT.dialogueH, 10);
  ctx.stroke();
  ctx.fillStyle = COLORS.goldBright;
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText(line.speaker, 48, LAYOUT.dialogueY + 30);
  ctx.fillStyle = COLORS.text;
  ctx.font = '21px Georgia, serif';
  const lines = wrapLines(ctx, line.text, VIEW.width - 140);
  lines.slice(0, 2).forEach((row, i) => {
    ctx.fillText(row, 48, LAYOUT.dialogueY + 58 + i * 26);
  });
  // The room's name, small, at the right of the bar.
  ctx.fillStyle = COLORS.dimText;
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(world.room === 'stage' ? 'Panggung' : 'Bilik Belakang', VIEW.width - 48, LAYOUT.dialogueY + 30);
  ctx.textAlign = 'left';
}

function drawItemIcon(ctx, icon, x, y, size) {
  const s = size / 48;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (icon === 'teh') {
    ctx.fillStyle = '#f3ead2';
    roundRect(ctx, 8, 14, 32, 24, 4);
    ctx.fill();
    ctx.strokeStyle = '#8a6d1f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(40, 26, 8, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.beginPath();
    ctx.moveTo(18, 10);
    ctx.quadraticCurveTo(14, 4, 18, 0);
    ctx.moveTo(30, 10);
    ctx.quadraticCurveTo(26, 4, 30, 0);
    ctx.stroke();
  } else if (icon === 'korek') {
    ctx.fillStyle = '#a83232';
    roundRect(ctx, 6, 14, 36, 22, 3);
    ctx.fill();
    ctx.fillStyle = '#f3ead2';
    ctx.fillRect(6, 20, 36, 5);
    ctx.strokeStyle = '#e8b64c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(12, 36);
    ctx.lineTo(30, 10);
    ctx.stroke();
    ctx.fillStyle = '#ff9d2e';
    ctx.beginPath();
    ctx.arc(30, 10, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (icon === 'sumbu' || icon === 'sumbuMinyak') {
    ctx.fillStyle = icon === 'sumbuMinyak' ? '#e8c98a' : '#f3ead2';
    roundRect(ctx, 6, 16, 36, 18, 4);
    ctx.fill();
    ctx.strokeStyle = '#c9b98f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(6, 24);
    ctx.lineTo(42, 24);
    ctx.moveTo(6, 30);
    ctx.lineTo(42, 30);
    ctx.stroke();
    if (icon === 'sumbuMinyak') {
      ctx.fillStyle = '#c98a1f';
      ctx.beginPath();
      ctx.arc(36, 34, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (icon === 'minyak') {
    ctx.fillStyle = '#3f6b2f';
    roundRect(ctx, 14, 12, 20, 28, 6);
    ctx.fill();
    ctx.fillStyle = '#2c4a20';
    ctx.fillRect(19, 4, 10, 10);
    ctx.fillStyle = '#e8b64c';
    ctx.fillRect(16, 22, 16, 10);
  } else if (icon === 'jarum') {
    ctx.strokeStyle = '#d8d8d8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(10, 38);
    ctx.lineTo(38, 10);
    ctx.stroke();
    ctx.strokeStyle = '#a83232';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(38, 10);
    ctx.quadraticCurveTo(44, 26, 30, 34);
    ctx.stroke();
  } else if (icon === 'gong') {
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath();
    ctx.arc(24, 24, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd76a';
    ctx.beginPath();
    ctx.arc(24, 24, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawInventory(ctx, world) {
  ctx.fillStyle = COLORS.panel;
  roundRect(ctx, 24, LAYOUT.inventoryY, VIEW.width - 48, LAYOUT.inventoryH, 10);
  ctx.fill();
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.lineWidth = 2;
  roundRect(ctx, 24, LAYOUT.inventoryY, VIEW.width - 48, LAYOUT.inventoryH, 10);
  ctx.stroke();
  ctx.fillStyle = COLORS.dimText;
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('SABUK', 44, LAYOUT.inventoryY + 46);
  world.inventory.forEach((item, index) => {
    const slotX = 150 + index * 185;
    const slotY = LAYOUT.inventoryY + 8;
    const selected = world.selected === item.id;
    ctx.fillStyle = selected ? 'rgba(232, 182, 76, 0.25)' : 'rgba(255, 255, 255, 0.06)';
    roundRect(ctx, slotX, slotY, 170, 60, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? COLORS.goldBright : 'rgba(232, 182, 76, 0.4)';
    ctx.lineWidth = selected ? 3 : 1;
    roundRect(ctx, slotX, slotY, 170, 60, 8);
    ctx.stroke();
    drawItemIcon(ctx, item.id, slotX + 8, slotY + 6, 48);
    ctx.fillStyle = selected ? COLORS.goldBright : COLORS.text;
    ctx.font = '16px Georgia, serif';
    ctx.fillText(item.name, slotX + 62, slotY + 38);
  });
  // Keyboard hints, small and quiet.
  ctx.fillStyle = COLORS.dimText;
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('klik barang untuk memilih · 1–9 memilih · R mengulang', VIEW.width - 44, LAYOUT.inventoryY + 46);
  ctx.textAlign = 'left';
}

// ---- The one draw -------------------------------------------------------

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  return {
    draw(world) {
      const scale = Math.min(canvas.width / VIEW.width, canvas.height / VIEW.height);
      const ox = (canvas.width - VIEW.width * scale) / 2;
      const oy = (canvas.height - VIEW.height * scale) / 2;
      ctx.setTransform(scale, 0, 0, scale, ox, oy);
      ctx.clearRect(0, 0, VIEW.width, VIEW.height);
      ctx.fillStyle = '#05070f';
      ctx.fillRect(0, 0, VIEW.width, VIEW.height);
      if (world.room === 'stage') {
        drawNight(ctx, world);
        drawKelir(ctx, world);
        drawBlencong(ctx, world);
        drawGamelan(ctx, world);
        drawWulan(ctx, world);
        drawKirno(ctx, world);
        drawDoor(ctx, 1152, true);
        drawFloor(ctx, world);
        drawWinBanner(ctx, world);
        drawSastro(ctx, world);
      } else {
        drawBilik(ctx, world);
        drawSastro(ctx, world);
      }
      drawHoverGlow(ctx, world);
      drawDialogue(ctx, world);
      drawInventory(ctx, world);
    },
  };
}
