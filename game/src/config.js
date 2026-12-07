// Dalang: Layar Terakhir — the constants every other file shares.
// Two rooms on one logical canvas; the renderer scales it to the window.
// Palette: indigo night, gold lamp-light, red batik accent, cream kelir.
export const VIEW = { width: 1280, height: 800 };

export const LAYOUT = {
  floorY: 600,
  dialogueY: 612,
  dialogueH: 92,
  inventoryY: 714,
  inventoryH: 76,
};

// The panggung (main stage) hotspots. Rectangles in logical coordinates;
// `standX` is where Sastro stops to use them. `room` names the room.
export const STAGE_HOTSPOTS = [
  { id: 'blencong', label: 'Blencong — lampu panggung', room: 'stage', x: 588, y: 58, w: 104, h: 150, standX: 640 },
  { id: 'kelir', label: 'Kelir — layar wayang', room: 'stage', x: 96, y: 76, w: 1088, h: 392, standX: 640 },
  { id: 'gamelan', label: 'Gamelan', room: 'stage', x: 104, y: 452, w: 320, h: 148, standX: 300 },
  { id: 'wulan', label: 'Wulan — pengrawit gamelan', room: 'stage', x: 292, y: 428, w: 116, h: 172, standX: 430 },
  { id: 'kirno', label: 'Kirno — penonton kecil', room: 'stage', x: 52, y: 492, w: 96, h: 108, standX: 190 },
  { id: 'doorBilik', label: 'Pintu ke bilik belakang', room: 'stage', x: 1152, y: 372, w: 104, h: 228, standX: 1120 },
];

// The bilik belakang (back room) hotspots.
export const BILIK_HOTSPOTS = [
  { id: 'peti', label: 'Peti gamelan', room: 'bilik', x: 948, y: 462, w: 252, h: 138, standX: 1060 },
  { id: 'kotakJahit', label: 'Kotak jahit', room: 'bilik', x: 462, y: 428, w: 150, h: 96, standX: 540 },
  { id: 'arjuna', label: 'Wayang Arjuna yang robek', room: 'bilik', x: 896, y: 196, w: 208, h: 268, standX: 1000 },
  { id: 'minyak', label: 'Botol minyak kelapa', room: 'bilik', x: 138, y: 208, w: 104, h: 122, standX: 220 },
  { id: 'sumbu', label: 'Kain sumbu', room: 'bilik', x: 648, y: 436, w: 142, h: 88, standX: 720 },
  { id: 'doorStage', label: 'Pintu ke panggung', room: 'stage', x: 24, y: 372, w: 104, h: 228, standX: 160 },
];

export const ALL_HOTSPOTS = [...STAGE_HOTSPOTS, ...BILIK_HOTSPOTS];

// The items Sastro can carry. `icon` names the little drawing render.js paints.
export const ITEMS = {
  teh: { id: 'teh', name: 'Teh hangat', icon: 'teh' },
  korek: { id: 'korek', name: 'Korek api', icon: 'korek' },
  sumbu: { id: 'sumbu', name: 'Kain sumbu', icon: 'sumbu' },
  minyak: { id: 'minyak', name: 'Botol minyak', icon: 'minyak' },
  jarum: { id: 'jarum', name: 'Jarum & benang', icon: 'jarum' },
  gong: { id: 'gong', name: 'Gong kecil', icon: 'gong' },
  sumbuMinyak: { id: 'sumbuMinyak', name: 'Sumbu berminyak', icon: 'sumbuMinyak' },
};

// Fixed stars and fireflies: literal positions, so the first frame never changes.
export const STARS = [
  [40, 44], [120, 30], [210, 66], [300, 36], [390, 78], [470, 32], [560, 60],
  [700, 34], [790, 70], [880, 40], [960, 66], [1050, 36], [1140, 62], [1220, 44],
  [180, 110], [350, 120], [520, 108], [760, 118], [940, 110], [1120, 118],
];

export const COLORS = {
  nightTop: '#0b1030',
  nightBottom: '#1c2450',
  kelir: '#f3ead2',
  kelirShadow: '#e6d9b8',
  frameWood: '#5a3a22',
  frameWoodDark: '#3c2716',
  batikRed: '#a83232',
  batikRedDark: '#7c2424',
  gold: '#e8b64c',
  goldBright: '#ffd76a',
  lampGlass: '#ffe9a8',
  floor: '#4a3220',
  floorDark: '#33220f',
  mat: '#6b4a2f',
  skin: '#c98d54',
  skinDark: '#a96f3e',
  sarong: '#2c2f55',
  shirt: '#8c2f2f',
  sash: '#e8b64c',
  kebaya: '#a83232',
  hair: '#14101c',
  panel: '#0e1330',
  panelEdge: '#e8b64c',
  text: '#f6efdd',
  dimText: '#c9bd9f',
  ink: '#14101c',
  glowWarm: 'rgba(255, 200, 90, 0.55)',
};
