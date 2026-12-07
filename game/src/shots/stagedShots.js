// Staged shots: the ?shot= setups the screenshot tool uses. Each one puts
// the REAL game into a real, reachable mid-story state — same state the
// player would hold at that point — so every screenshot is an honest
// render of play, never a mock-up.
import { giveItem } from '../inventory/inventoryStore.js';

export function applyStagedShot(state, dlg) {
  const shot = new URLSearchParams(location.search).get('shot');
  if (!shot) return false;
  state.startedAt = performance.now() - 1000 * 60 * 23; // a run 23 minutes in
  if (shot === 'cover') {
    state.mode = 'title'; state.scene = 'harbor';
    giveItem(state, 'lantern'); giveItem(state, 'rope');
    state.mira.x = 1180; state.mira.facing = -1; state.objectiveOverride = 'Find the missing harbor bell before the tide comes in.';
    dlg.setLine('MIRA', 'The bell is gone, the tide is coming in — and old Bram is pretending not to worry.');
    return true;
  }
  state.mode = 'play';
  if (shot === 'harbor') {
    state.scene = 'harbor'; state.flags.readNotice = true; state.flags.searchedBoat = false;
    giveItem(state, 'lantern'); giveItem(state, 'rope');
    state.mira.x = 430; state.puzzlesSolved = 1; state.hotspotsExamined = 4;
    state.objectiveOverride = 'Search the beached rowboat — something glitters under its seat.';
    dlg.setLine('MIRA', 'Under the rowboat\'s seat — something wrapped in oilcloth, and it glitters. Search it.');
    return true;
  }
  if (shot === 'memory') {
    state.scene = 'lighthouse'; state.echoOn = true; state.echoUnlocked = true;
    state.flags.readNotice = true; state.flags.readLogbook = true; state.keeper.met = true; state.keeper.visits = 2;
    giveItem(state, 'medal'); giveItem(state, 'grapple'); giveItem(state, 'tideKey'); giveItem(state, 'lantern');
    state.mira.x = 706; state.mira.facing = 1; state.puzzlesSolved = 3; state.hotspotsExamined = 9;
    state.objectiveOverride = 'Bram is staring at his medal in your satchel. Give it back — a keeper\'s trust is the real key.';
    dlg.setLine('BRAM', 'Wait — what\'s that shining in your satchel? That\'s my forty-years medal. The rowboat? I hid it there in \'09…');
    return true;
  }
  if (shot === 'vault') {
    state.scene = 'vault'; state.tideOut = true; state.flags.usedTideKey = true; state.flags.readCarving = true; state.flags.lanternLit = true;
    // the full kit, all eight slots: the endgame portrait of everything
    // the harbor made her carry to reach this room
    giveItem(state, 'fish'); giveItem(state, 'medal'); giveItem(state, 'hook'); giveItem(state, 'grapple');
    giveItem(state, 'tideKey'); giveItem(state, 'oilCan'); giveItem(state, 'litLantern'); giveItem(state, 'wrench');
    state.mira.x = 470; state.mira.facing = 1; state.puzzlesSolved = 5; state.hotspotsExamined = 14;
    state.objectiveOverride = 'Take the Tide Bell from its pedestal — then decide like a keeper, not a thief.';
    dlg.setLine('MIRA', 'There it is. The Tide Bell — green with the sea, and still warm from the deep. Bring light: done. Wait for the tide: done.');
    return true;
  }
  return false;
}
