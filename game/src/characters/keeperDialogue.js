// Keeper Bram's dialogue — and his memory. Bram is not a vending machine:
// what he says is a function of what you have DONE. He counts your visits,
// he notices the medal before you offer it, he remembers being asked, he
// knows whether your lantern is lit when you come back, and in the ending
// he remembers which choice you made last game (kept in a module flag).
import { hasItem } from '../inventory/inventoryStore.js';

let lastEndingRemembered = null;   // survives a restart inside one session
export function rememberEnding(kind) { lastEndingRemembered = kind; }
export function bramOpeningLine(state) {
  if (lastEndingRemembered && state.keeper.visits === 0) {
    return lastEndingRemembered === 'ring'
      ? 'You again. Last time you rang my bell for the whole bay — the gulls still talk about it. Come to do it proper this time?'
      : 'You again. Last time you gave my bell back to the sea, and the sea has been quiet ever since. Come to fetch it home?';
  }
  return null;
}

export function talkToKeeper(state, dlg, hooks) {
  const k = state.keeper;
  k.visits += 1;
  const lines = [];
  if (!k.met) {
    k.met = true;
    lines.push(['BRAM', 'Mind the lens, girl. Forty years I kept this light, and the one morning I nap, the harbor bell walks off.']);
    lines.push(['MIRA', 'Bells don\'t walk, Bram. Somebody carried it — or the sea took it back.']);
    const remembered = bramOpeningLine(state);
    if (remembered) lines.push(['BRAM', remembered]);
    lines.push(['BRAM', 'Vault under the harbor took it, if you ask me. Tide gate, low water, and a light to see by. That\'s the whole recipe.']);
  } else if (hasItem(state, 'medal') && !k.gaveMedal) {
    lines.push(['BRAM', 'Wait. What\'s that shining in your satchel? …That\'s mine. That\'s my forty-years medal. Where — the rowboat? I hid it there in \'09 and forgot, like a fool.']);
  } else if (k.gaveMedal && !state.tideOut) {
    lines.push(['BRAM', 'Wrench is yours till the bell\'s home. Lever\'s stiff as sin — lean on it. And light that lantern BEFORE the vault, not in it.']);
  } else if (state.tideOut && !state.flags.bellTaken) {
    lines.push(['BRAM', 'Tide\'s out — I felt the whole hill sigh. Go, girl. Gate\'s in the mud at the harbor, and mind the pool in there. It breathes.']);
  } else if (state.flags.bellTaken) {
    lines.push(['BRAM', 'That\'s it. That\'s my bell. Whatever you decide up there, decide like a keeper, not a thief.']);
  } else {
    lines.push(['BRAM', 'Back again? The lens missed you. Well — it misses everyone. It\'s a lens.']);
  }
  if (hasItem(state, 'litLantern') && !k.knowsLanternLit) {
    k.knowsLanternLit = true;
    lines.push(['BRAM', 'And that lantern\'s lit proper. Stove work, I can smell it. You\'re doing this right, Mira.']);
  }
  dlg.sayAll(lines);
  dlg.ask('BRAM', 'Well? Ask, then.', [
    { label: '❓ About the missing bell', onPick: () => askAboutBell(state, dlg, hooks) },
    { label: '🎖️ About a medal in a rowboat', onPick: () => askAboutMedal(state, dlg, hooks) },
    { label: '👋 That\'s all, Bram', onPick: () => { dlg.say('BRAM', 'Mind the lens. And mind the tide — it minds you.'); hooks.onTalkEnd(); } },
  ]);
}

function askAboutBell(state, dlg, hooks) {
  const k = state.keeper;
  if (!k.askedAboutBell) {
    k.askedAboutBell = true;
    dlg.sayAll([
      ['BRAM', 'Storm took it off its post three nights back. But a bell that heavy doesn\'t drift — it gets PUT somewhere. The vault, girl. Where we used to store the winter oil, before your time.'],
      ['BRAM', 'Gate only shows at low tide. Lever up here drops the water — but the lever\'s lock takes my vault wrench, and I don\'t lend that to just anyone.'],
      ['MIRA', 'Noted. Earn the wrench. Got it.'],
    ]);
  } else {
    dlg.say('BRAM', 'Same as before: vault, low tide, a light to see by — and my wrench, when you\'ve earned it.');
  }
  hooks.onTalkEnd();
}

function askAboutMedal(state, dlg, hooks) {
  const k = state.keeper;
  if (hasItem(state, 'medal')) { giveMedalToBram(state, dlg, hooks); return; }
  if (k.gaveMedal) { dlg.say('BRAM', 'It\'s on my chest where it belongs. Forty years, and a boat kept it safer than I did.'); hooks.onTalkEnd(); return; }
  if (!k.askedAboutMedal) {
    k.askedAboutMedal = true;
    dlg.sayAll([
      ['BRAM', 'My service medal? Lost it in \'09. Searched the hill for a month. The sea keeps what it\'s given, I said, and let it go.'],
      ['MIRA', '(A beached rowboat is exactly the kind of place a man hides something in \'09 and forgets.)'],
    ]);
  } else {
    dlg.say('BRAM', 'Still lost, still \'09. If the sea ever gives it back, you\'ll be the first I tell.');
  }
  hooks.onTalkEnd();
}

export function giveMedalToBram(state, dlg, hooks) {
  const k = state.keeper;
  k.gaveMedal = true;
  state.flags.metKeeperDone = true;
  dlg.sayAll([
    ['MIRA', 'Found in the rowboat, under the thwart. Forty years of light, Bram. It waited for you.'],
    ['BRAM', '…You went looking. For an old man\'s lost tin. — Take the vault wrench, girl. You\'ve earned the lever, the gate, all of it. Bring my bell home.'],
  ]);
  hooks.onGiveMedal();
  hooks.onTalkEnd();
}
