// TIDEBOUND game state: one plain object every system reads, plus the
// flag helpers. The keeper's memory lives here too — flags set by what the
// player actually did, which his dialogue then checks on later visits.
export function createGameState() {
  return {
    mode: 'title',              // title | play | ending
    scene: 'harbor',
    tideOut: false,             // the lever in the lighthouse drops the tide
    echoOn: false,              // the Memory Lens overlay
    echoUnlocked: false,        // reading the logbook teaches the lens
    lookMode: false,
    mira: { x: 300, y: 452, targetX: 300, facing: 1, walking: false, afterArrive: null },
    selectedItem: null,
    inventory: [],
    flags: {},
    puzzlesSolved: 0,
    hotspotsExamined: 0,
    startedAt: 0,
    ending: null,
    // Keeper Bram's memory of YOU, written by your actions:
    keeper: { met: false, askedAboutBell: false, askedAboutMedal: false, gaveMedal: false, knowsLanternLit: false, gaveWrench: false, visits: 0 },
  };
}

export function setFlag(state, name) {
  if (!state.flags[name]) { state.flags[name] = true; return true; }
  return false;
}
export function hasFlag(state, name) { return !!state.flags[name]; }

export function currentObjective(state) {
  if (state.objectiveOverride) return state.objectiveOverride;
  const f = state.flags;
  if (state.mode === 'ending') return 'The tide has decided. Click to play again.';
  if (f.bellTaken) return 'Choose: ring the bell for the harbor — or return it to the sea.';
  if (state.scene === 'vault') return 'Take the Tide Bell from its pedestal.';
  if (!f.readNotice) return 'Read the notice board on the harbor wall.';
  if (!f.fedCrab) return 'Something in the crab basket glitters. The crab wants feeding first — try the fish crate.';
  if (!state.inventory.includes('tideKey') && !f.usedTideKey) return 'Take the Tide Key the crab was guarding.';
  if (!f.metKeeperDone) return 'Climb to the lighthouse (door on the right) and talk to Keeper Bram.';
  if (!state.keeper.gaveWrench) return 'Bram trusts people who return what the sea took. Search the beached rowboat.';
  if (!f.lanternLit) return 'You need light in the vault: fill the lantern with oil, then light it at the stove.';
  if (!state.tideOut) return 'Use Bram\'s wrench on the tide lever, beside the great lens.';
  return 'Back at the harbor, open the Tide Gate in the mud — the tide is out and the vault is waiting.';
}
