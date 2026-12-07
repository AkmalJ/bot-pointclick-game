// TIDEBOUND's puzzle chain: six story puzzles in one causal line, where
// every solution is something a person in the story would actually do —
// feed the crab that guards the key, return the medal the keeper lost,
// fill a lantern before you light it, earn a wrench before you pull a
// lever. Nothing is solved by combining everything with everything.
import { hasItem, giveItem, takeItem } from '../inventory/inventoryStore.js';
import { setFlag } from '../state/gameState.js';
import { talkToKeeper, giveMedalToBram } from '../characters/keeperDialogue.js';

export function createInteractions(env) {
  const { state, dlg } = env;
  const solved = (name) => { if (setFlag(state, 'solved_' + name)) state.puzzlesSolved += 1; };

  function interact(spot, itemId) {
    const f = state.flags;
    // using the medal on Bram is the same as choosing it in dialogue
    if (spot.id === 'keeper' && itemId === 'medal') { giveMedalToBram(state, dlg, env.keeperHooks); env.refresh(); return; }
    if (itemId) { if (useItemOn(itemId, spot)) { env.refresh(); return; } }
    if (state.lookMode && !itemId) { dlg.say('MIRA', lookLine(spot)); env.refresh(); return; }
    switch (spot.id) {
      case 'noticeBoard':
        if (setFlag(state, 'readNotice')) { solved('notice'); dlg.sayAll([['NARRATOR', 'NOTICE — BY ORDER OF THE HARBOR MASTER: The Tide Bell is missing from its post. The vault gate is to stay shut. Any soul finding the bell is to report to Keeper Bram at the lighthouse.'], ['MIRA', 'Report to Bram. Right. After I\'ve had a proper look around myself.']]); }
        else dlg.say('MIRA', 'Bell missing, gate shut, report to Bram. The whole story in four lines — except the part where it actually is.');
        break;
      case 'lanternPost':
        if (!f.tookLantern) { setFlag(state, 'tookLantern'); giveItem(state, 'lantern'); dlg.say('MIRA', 'The spare lantern, off its post. Empty — but a lantern is a promise of light.'); }
        else dlg.say('MIRA', 'An empty hook where the lantern hung. The post looks naked without it.');
        break;
      case 'rowboat':
        if (!f.searchedBoat) {
          setFlag(state, 'searchedBoat'); giveItem(state, 'medal'); giveItem(state, 'hook');
          dlg.sayAll([['MIRA', 'Under the thwart: an iron boat hook — and something wrapped in oilcloth.'], ['MIRA', 'A brass medal. "B. LUMEN — 40 YEARS OF LIGHT." Bram hid this here… and forgot. That\'s a story he needs to hear.']]);
        } else dlg.say('MIRA', 'Sand, one crab shell, and the echo of a medal. The boat has given what it had.');
        break;
      case 'ropeCoil':
        if (!f.tookRope) { setFlag(state, 'tookRope'); giveItem(state, 'rope'); dlg.say('MIRA', 'Dock rope, tarred and sound. If I had a hook, this would reach anything.'); }
        else dlg.say('MIRA', 'Bare boards. The rope is in my satchel, being useful at last.');
        break;
      case 'fishCrate':
        if (!f.tookFish) { setFlag(state, 'tookFish'); giveItem(state, 'fish'); dlg.say('MIRA', 'Dried fish, hard as ship\'s biscuit. I won\'t eat it. I know someone with claws who might.'); }
        else dlg.say('MIRA', 'One crate, no more fish worth taking. Pinch got the best of it anyway.');
        break;
      case 'crabBasket':
        if (!f.fedCrab) dlg.sayAll([['PINCH', '— the crab raises one enormous claw. Whatever glitters in this basket is HIS, and he is not negotiating. —'], ['MIRA', 'He\'s guarding something shiny and he\'s hungry. In that order, I think. Feed first, treasure second.']]);
        else if (hasItem(state, 'tideKey')) dlg.say('MIRA', 'Pinch is asleep in the sun, dreaming crab dreams. The basket is just a basket now.');
        else if (!f.usedTideKey) { giveItem(state, 'tideKey'); dlg.say('MIRA', 'Under the basket\'s straw: a key shaped like a wave. The Tide Key. Worth one dried fish, apparently.'); }
        else dlg.say('PINCH', '— a small, contented snore, in crab. —');
        break;
      case 'tideGate':
        openTideGate(); break;
      case 'lighthouseDoor': env.goScene('lighthouse', 90); dlg.say('MIRA', 'Up the cliff path. Bram\'s door is never locked — he says the light does the guarding.'); break;
      case 'exitDoor': env.goScene('harbor', 1140); break;
      case 'logbook':
        if (setFlag(state, 'readLogbook')) {
          solved('logbook'); state.echoUnlocked = true;
          dlg.sayAll([['NARRATOR', 'LOGBOOK, 1912 — "We carried the bell down at low water, two men and a handcart. The vault keeps what the sea must not have. Bring light. The pool breathes; do not drink."'], ['MIRA', 'And a sketch of… a lens you look through to see the room as it WAS. The Memory Lens. Bram keeps it in the logbook\'s back cover — and now it\'s mine to use. (Try the MEMORY LENS button.)']]);
        } else dlg.say('MIRA', '"Bring light. The pool breathes; do not drink." Sixty years old and still the best advice in the building.');
        break;
      case 'stove':
        if (hasItem(state, 'fullLantern')) {
          takeItem(state, 'fullLantern'); giveItem(state, 'litLantern'); setFlag(state, 'lanternLit'); solved('lantern');
          dlg.sayAll([['MIRA', 'The stove\'s pilot flame does the honours.'], ['MIRA', 'A lit lantern. The vault just lost its best defence.']]);
        } else if (hasItem(state, 'litLantern')) dlg.say('MIRA', 'Already lit, and burning steady. The stove approves.');
        else if (hasItem(state, 'lantern')) dlg.say('MIRA', 'I could light it… but an empty lantern lit is just a small fire in a cage. Oil first.');
        else dlg.say('MIRA', 'The keeper\'s stove. It has not gone out since 1987, and it is not starting today.');
        break;
      case 'greatLens':
        dlg.sayAll([['MIRA', 'The great lens: nine feet of glass that turns one flame into a warning seen twenty miles out.'], ['BRAM', 'Built 1912. Same year we put the bell in the vault. Everything in this harbor happened in 1912, girl. The rest is just waiting.']]);
        break;
      case 'oilShelf':
        if (f.tookOil) dlg.say('MIRA', 'An empty shelf, still too high. The grapple earned its keep.');
        else dlg.say('MIRA', 'The oil can, on the high shelf, exactly where a tall keeper would put it. I am not a tall keeper. I need reach — rope and a hook, say.');
        break;
      case 'keeper': talkToKeeper(state, dlg, env.keeperHooks); break;
      case 'tideLever':
        if (state.tideOut) dlg.say('MIRA', 'The tide is out and the mud is showing. The lever\'s work is done.');
        else dlg.say('MIRA', 'The tide lever. There\'s a wrench-shaped lock on its base, and the base is winning. I need Bram\'s vault wrench.');
        break;
      case 'carvedWall':
        if (setFlag(state, 'readCarving')) { solved('carving'); dlg.sayAll([['NARRATOR', 'The carvings read like a recipe: a BELL. WAVES under a falling line — the tide, going out. A LANTERN.'], ['MIRA', '"Bring light · wait for the tide · take back the bell." The vault\'s builders left instructions. Polite of them.']]); }
        else dlg.say('MIRA', 'Bell. Tide out. Lantern. I\'ve done all three — the wall can rest.');
        break;
      case 'seaPool':
        dlg.sayAll([['MIRA', 'The pool rises and falls, slowly, though no wave reaches it. It breathes with the tide outside.'], ['THE SEA', '— for one second, the reflection in the pool is not Mira. It is a keeper, young, carrying a bell. Then it is Mira again. —']]);
        break;
      case 'bellPedestal': takeTheBell(); break;
      case 'vaultDoor': env.goScene('harbor', 998); dlg.say('MIRA', 'Back up through the gate, into the light.'); break;
      default: dlg.say('MIRA', 'Nothing to do there — yet.');
    }
    env.refresh();
  }

  function openTideGate() {
    if (!state.tideOut) { dlg.say('MIRA', 'The Tide Gate — but the sea is leaning on it, waist-deep. At low tide this door would stand in bare mud. The lever in the lighthouse drops the water.'); return; }
    if (!hasItem(state, 'tideKey') && !state.flags.usedTideKey) { dlg.say('MIRA', 'Low tide, bare gate — and a wave-shaped keyhole. The key exists. Something small and clawed was sitting on it, last I saw.'); return; }
    if (!hasItem(state, 'litLantern')) { dlg.say('MIRA', 'The gate will open… into blackness. "Bring light," the logbook said. A lit lantern first, then I go in.'); return; }
    setFlag(state, 'usedTideKey'); solved('gate'); env.goScene('vault', 1080);
    dlg.sayAll([['MIRA', 'The Tide Key turns like it was oiled yesterday.'], ['MIRA', 'Down, then. Lantern high. The sea kept this bell long enough.']]);
  }

  function takeTheBell() {
    if (state.flags.bellTaken) { env.offerEndingChoice(); return; }
    if (!hasItem(state, 'litLantern')) { dlg.say('MIRA', 'Something big and bell-shaped is on that pedestal, in the dark, being smug. Light first.'); return; }
    setFlag(state, 'bellTaken'); giveItem(state, 'bell'); solved('bell');
    dlg.sayAll([['MIRA', 'The Tide Bell. Green with the sea, warm from the deep, heavier than my whole satchel of regrets.'], ['MIRA', 'Now the keeper\'s question: a bell belongs to the harbor that rings it… or to the sea that kept it?']]);
    env.offerEndingChoice();
  }

  function useItemOn(itemId, spot) {
    const f = state.flags;
    if (itemId === 'fish' && spot.id === 'crabBasket' && !f.fedCrab) {
      takeItem(state, 'fish'); setFlag(state, 'fedCrab'); solved('crab');
      dlg.sayAll([['PINCH', '— the crab takes the fish with the enormous claw, delicately, like a duke accepting a letter. —'], ['MIRA', 'He\'s eating. And what\'s that glittering under the basket straw, now that His Majesty has moved…?']]);
      return true;
    }
    if (itemId === 'grapple' && spot.id === 'oilShelf' && !f.tookOil) {
      setFlag(state, 'tookOil'); giveItem(state, 'oilCan'); solved('shelf');
      dlg.say('MIRA', 'The grapple arcs up, catches the oil can\'s handle, and brings it down gentle as you like. Reach: solved.');
      return true;
    }
    if (itemId === 'wrench' && spot.id === 'tideLever' && !state.tideOut) {
      state.tideOut = true; setFlag(state, 'leverPulled'); solved('lever');
      dlg.sayAll([['MIRA', 'The wrench fits the lock like it was born there. Which, in 1912, it was.'], ['NARRATOR', 'Somewhere below the hill, gears turn, a sluice groans — and the sea begins, politely, to leave.'], ['BRAM', 'TIDE\'S GOING OUT, GIRL. Whatever you\'re doing, do it now.']]);
      return true;
    }
    if (itemId === 'tideKey' && spot.id === 'tideGate') { openTideGate(); return true; }
    if (itemId === 'litLantern' && spot.id === 'tideGate') { openTideGate(); return true; }
    if (itemId === 'medal' && spot.id === 'keeper') return false; // handled by caller
    const generic = {
      fish: 'Waving a dried fish at it achieves nothing. I need a hungrier audience.',
      bell: 'The bell hums, thoughtfully, and declines to help with that.',
      wrench: 'The wrench turns nothing here. Its one true love is a tide lever.',
      grapple: 'I throw the grapple. It comes back. We agree never to speak of it.',
    };
    dlg.say('MIRA', generic[itemId] || 'That doesn\'t work there — and the story so far says it shouldn\'t.');
    return true;
  }

  function lookLine(spot) {
    const lines = {
      noticeBoard: 'Pinned under a stone: the notice, a tide table, and a lost-cat poster from 1912. The cat is probably fine.',
      rowboat: 'The rowboat "Second Chance". Paint peeling, thwart loose — and underneath it, the shape of something wrapped.',
      crabBasket: 'Woven willow, still strong. The glitter under the straw is not straw.',
      greatLens: 'Nine feet of brass and glass. Through it, the harbor looks close enough to touch, and twice as guilty.',
      tideGate: 'Iron set in stone, older than the harbor. The wave carved on its keyhole is not decoration — it is instructions.',
      bellPedestal: 'The pedestal\'s top is polished where a bell sat for sixty years, and green where the sea held it for three nights.',
      keeper: 'Bram Lumen, 71. Keeper since he was 19. His coat has more brass on it than the lens does.',
    };
    return lines[spot.id] || `The ${spot.tag.toLowerCase()}: exactly what it looks like, which in this harbor is never the whole story.`;
  }

  function hint() {
    const f = state.flags;
    if (!f.readNotice) return 'Start where every harbor story starts: the notice board, on the left.';
    if (!f.searchedBoat) return 'The beached rowboat is hiding something under its seat. Search it.';
    if (!f.fedCrab) return 'The crab wants food, not conversation. The fish crate is two steps from its basket.';
    if (!hasItem(state, 'tideKey') && !f.usedTideKey) return 'A fed crab leaves its post. Check the basket again.';
    if (!state.keeper.gaveMedal) return 'Bram\'s medal is in your satchel. A man who gets his forty years back might lend you a wrench.';
    if (!f.tookOil) return 'The oil can is on the high shelf in the lighthouse. Rope + hook = grapple. Click one, then the other.';
    if (!f.lanternLit) return 'Oil into the lantern (click the can, then the lantern), then light it at the stove.';
    if (!state.tideOut) return 'Bram\'s wrench, on the tide lever, beside the great lens.';
    if (state.scene !== 'vault') return 'Harbor. Tide Gate. Low tide. Lit lantern. Go.';
    return 'The bell is on the pedestal, in the light from the crack. Take it — then decide like a keeper.';
  }

  return { interact, hint };
}
