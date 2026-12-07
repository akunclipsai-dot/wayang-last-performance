// Rooms as data: each room names its hotspots, its exits and what the
// renderer paints behind everything. The world only ever reads this table;
// adding a room means adding one entry here, not a new code path.
import { BILIK_HOTSPOTS, STAGE_HOTSPOTS } from './config.js';

export const ROOMS = {
  stage: {
    id: 'stage',
    name: 'Panggung',
    title: 'Panggung Wayang — malam terakhir sebelum fajar',
    hotspots: STAGE_HOTSPOTS,
    exits: [{ hotspotId: 'doorBilik', to: 'bilik' }],
    // What hangs on the kelir before Arjuna is repaired, and after.
    screenShadows: {
      before: ['punokawan', 'gunungan'],
      after: ['arjuna', 'punokawan', 'gunungan'],
    },
  },
  bilik: {
    id: 'bilik',
    name: 'Bilik Belakang',
    title: 'Bilik belakang — gudang wayang dan gamelan',
    hotspots: BILIK_HOTSPOTS,
    exits: [{ hotspotId: 'doorStage', to: 'stage' }],
    // Puppets hanging on the rack: drawn left to right.
    rackPuppets: ['semar', 'arjuna', 'bima', 'srikandi'],
  },
};

/** The hotspots of the room the player is standing in. */
export function hotspotsOf(roomId) {
  return ROOMS[roomId].hotspots;
}

/** Where a door hotspot leads, or null when it is not an exit. */
export function exitFor(roomId, hotspotId) {
  const room = ROOMS[roomId];
  const exit = room.exits.find((entry) => entry.hotspotId === hotspotId);
  return exit ? exit.to : null;
}
