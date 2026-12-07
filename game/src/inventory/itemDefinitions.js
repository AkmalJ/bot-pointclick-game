// Every inventory object in TIDEBOUND: its icon, its name, and the one-line
// description Mira gives when you look at it. Story items only — each one
// exists because a person, a crab or a locked door in the story needs it.
export const ITEMS = {
  fish:     { icon: '🐟', name: 'Dried Fish',    look: 'Stiff as a board and twice as salty. Crab food, if anything is.' },
  medal:    { icon: '🎖️', name: 'Brass Medal',   look: 'A keeper\'s medal. Engraved on the back: "B. LUMEN — 40 YEARS OF LIGHT." Bram\'s.' },
  hook:     { icon: '🪝', name: 'Iron Hook',     look: 'A boat hook, sharp and honest. It wants a rope.' },
  rope:     { icon: '➰', name: 'Dock Rope',     look: 'Good tarred rope, dock-length. It wants a hook.' },
  grapple:  { icon: '⚓', name: 'Rope Grapple',  look: 'Rope and hook, married at last. Anything high up is now a suggestion.' },
  tideKey:  { icon: '🗝️', name: 'Tide Key',      look: 'A key shaped like a wave. The crab was sitting on it like a throne.' },
  lantern:  { icon: '🏮', name: 'Oil Lantern',   look: 'The harbor\'s spare lantern. Empty, but the wick is good.' },
  oilCan:   { icon: '🛢️', name: 'Oil Can',       look: 'Lamp oil, full to the shoulder. One lantern\'s worth of morning.' },
  fullLantern: { icon: '🏮', name: 'Filled Lantern', look: 'Full of oil and ready. It only needs a flame — the stove has one.' },
  litLantern:  { icon: '🔥', name: 'Lit Lantern', look: 'A small, brave sun in a brass cage. The vault will not be dark now.' },
  wrench:   { icon: '🔧', name: 'Vault Wrench',  look: 'Bram\'s tide-lever wrench. "Bring it back," he said. "It\'s older than you."' },
  bell:     { icon: '🔔', name: 'Tide Bell',     look: 'The harbor bell, green with the sea and still warm from the deep. It hums when the tide turns.' },
};
export function itemName(id) { return ITEMS[id] ? ITEMS[id].name : id; }
