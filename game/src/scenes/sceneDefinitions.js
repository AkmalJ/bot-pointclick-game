// Every hotspot in TIDEBOUND, by room: where it sits in the room's
// painting, what its tag says, what the cursor calls it, and where Mira
// stands to use it. The rectangles were measured against the painted
// scenes themselves (assets/*.jpg), object by object — the tag, the
// cursor and the click all land on the thing you can see.
// 18 hotspots over 3 rooms — each one is a story object, not scenery.
export const HOTSPOTS = [
  // — Lumen Bay Harbor —
  { id: 'noticeBoard', scene: 'harbor', x: 24, y: 165, w: 155, h: 185, tag: 'Notice Board', verb: 'Read', standX: 150, ax: 102, ay: 175 },
  { id: 'lanternPost', scene: 'harbor', x: 288, y: 110, w: 84, h: 250, tag: 'Lantern Post', verb: 'Take lantern from', standX: 335, ax: 330, ay: 110 },
  { id: 'rowboat', scene: 'harbor', x: 384, y: 300, w: 314, h: 95, tag: 'Beached Rowboat', verb: 'Search', standX: 470, ax: 500, ay: 300 },
  { id: 'ropeCoil', scene: 'harbor', x: 1008, y: 365, w: 82, h: 45, tag: 'Rope Coil', verb: 'Take rope from', standX: 1025, ax: 1049, ay: 382 },
  { id: 'fishCrate', scene: 'harbor', x: 620, y: 300, w: 150, h: 110, tag: 'Fish Crate', verb: 'Open', standX: 720, ax: 685, ay: 322 },
  { id: 'crabBasket', scene: 'harbor', x: 812, y: 308, w: 105, h: 105, tag: 'Crab Basket', verb: 'Look in', standX: 905, ax: 878, ay: 324 },
  { id: 'tideGate', scene: 'harbor', x: 1020, y: 195, w: 125, h: 100, tag: 'Tide Gate', verb: 'Open', standX: 1075, ax: 1082, ay: 210 },
  { id: 'lighthouseDoor', scene: 'harbor', x: 1148, y: 210, w: 110, h: 85, tag: 'Lighthouse Door', verb: 'Climb to', standX: 1185, ax: 1203, ay: 236 },
  // — The Lighthouse Interior —
  { id: 'exitDoor', scene: 'lighthouse', x: 872, y: 8, w: 92, h: 290, tag: 'Harbor Door', verb: 'Go down to', standX: 905, ax: 918, ay: 20 },
  { id: 'logbook', scene: 'lighthouse', x: 130, y: 345, w: 225, h: 85, tag: "Keeper's Logbook", verb: 'Read', standX: 225, ax: 242, ay: 350 },
  { id: 'stove', scene: 'lighthouse', x: 515, y: 280, w: 148, h: 170, tag: 'Iron Stove', verb: 'Use', standX: 565, ax: 589, ay: 286 },
  { id: 'greatLens', scene: 'lighthouse', x: 640, y: 40, w: 245, h: 330, tag: 'The Great Lens', verb: 'Look at', standX: 705, ax: 762, ay: 56 },
  { id: 'oilShelf', scene: 'lighthouse', x: 1105, y: 25, w: 115, h: 100, tag: 'High Oil Shelf', verb: 'Reach', standX: 1140, ax: 1162, ay: 42 },
  { id: 'keeper', scene: 'lighthouse', x: 905, y: 236, w: 85, h: 219, tag: 'Keeper Bram', verb: 'Talk to', standX: 855, ax: 941, ay: 246 },
  { id: 'tideLever', scene: 'lighthouse', x: 1148, y: 325, w: 122, h: 150, tag: 'Tide Lever', verb: 'Pull', standX: 1105, ax: 1209, ay: 324 },
  // — The Tide Vault —
  { id: 'carvedWall', scene: 'vault', x: 95, y: 168, w: 238, h: 128, tag: 'Carved Wall', verb: 'Read', standX: 215, ax: 214, ay: 182 },
  { id: 'seaPool', scene: 'vault', x: 185, y: 360, w: 330, h: 75, tag: 'The Breathing Pool', verb: 'Look in', standX: 335, ax: 350, ay: 380 },
  { id: 'bellPedestal', scene: 'vault', x: 645, y: 150, w: 205, h: 255, tag: 'Bell Pedestal', verb: 'Take the bell from', standX: 565, ax: 747, ay: 164 },
  { id: 'vaultDoor', scene: 'vault', x: 1058, y: 140, w: 152, h: 225, tag: 'Vault Door', verb: 'Climb back through', standX: 1005, ax: 1134, ay: 154 },
];

// — Tag layout, resolved once —
// Every hotspot carries (ax, ay): the top-centre of its object as it is
// painted. Its diamond sits there, and its tag centres on the SAME x,
// a fixed height above the diamond — name and point always share one
// vertical line. When two neighbouring tags would collide, the one
// already placed steps UP a rung (tagDy); diamonds never move and no
// tag ever slides sideways away from its point.
for (const scene of ['harbor', 'lighthouse', 'vault']) {
  const spots = HOTSPOTS.filter((s) => s.scene === scene && typeof s.ax === 'number')
    .sort((a, b) => a.ax - b.ax);
  const placed = [];
  for (const s of spots) {
    const w = s.tag.length * 8.4 + 44;
    s.tagCx = s.ax; s.tagDy = 0;
    const box = () => ({ x1: s.ax - w / 2, x2: s.ax + w / 2, y1: s.ay - 38 + s.tagDy, y2: s.ay - 14 + s.tagDy });
    for (const p of placed) {
      let guard = 0;
      while (guard++ < 4 && box().x1 < p.box.x2 + 6 && box().x2 > p.box.x1 - 6 && box().y1 < p.box.y2 + 6 && box().y2 > p.box.y1 - 6) {
        p.spot.tagDy -= 30;
        p.box = { x1: p.spot.ax - p.w / 2, x2: p.spot.ax + p.w / 2, y1: p.spot.ay - 38 + p.spot.tagDy, y2: p.spot.ay - 14 + p.spot.tagDy };
      }
    }
    placed.push({ spot: s, w, box: box() });
  }
}

export function hotspotsIn(scene) { return HOTSPOTS.filter((s) => s.scene === scene); }
export function hotspotAt(scene, x, y) {
  // smallest matching rect wins, so the keeper beats the shelf behind him
  let best = null;
  for (const s of hotspotsIn(scene)) {
    if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) {
      if (!best || s.w * s.h < best.w * best.h) best = s;
    }
  }
  return best;
}
