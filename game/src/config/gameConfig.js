// TIDEBOUND configuration: the numbers every other module agrees on —
// canvas size, walk speed, scene ids and the chapter titles the HUD shows.
export const SCENE_W = 1280;
export const SCENE_H = 494;
export const FLOOR_Y = 452;          // Mira's feet rest on this line
export const WALK_SPEED = 340;       // pixels per second — brisk, never a wait
export const ARRIVE_EPSILON = 6;

export const SCENES = {
  harbor:     { id: 'harbor',     room: 'LUMEN BAY HARBOR',       chapter: 'Chapter 1 · The Tide Is Coming In' },
  lighthouse: { id: 'lighthouse', room: 'THE LIGHTHOUSE INTERIOR', chapter: 'Chapter 2 · The Keeper Who Remembers' },
  vault:      { id: 'vault',      room: 'THE TIDE VAULT',          chapter: 'Chapter 3 · What the Sea Kept' },
};

export const START_DIALOGUE = {
  speaker: 'MIRA',
  text: 'The harbor bell is gone, the tide is coming in — and old Bram is pretending not to worry. Time to look around.',
};
