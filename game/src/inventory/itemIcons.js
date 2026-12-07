// Hand-drawn line icons for every inventory item — one consistent set:
// the same stroke, the same warm parchment-gold ink, the same weight, so
// the inventory strip reads as one designed family instead of a row of
// borrowed emoji glyphs (which render differently on every machine and
// never match the game's own art). Each icon is an inline SVG string.
const S = 'fill="none" stroke="#f3d98b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
const F = 'fill="#f3d98b"';
const A = 'fill="#d95f35"';

const PATHS = {
  fish: `<path d="M6 24c6-8 14-12 22-12 6 0 10 2 14 5-2 2-3 4-3 7s1 5 3 7c-4 3-8 5-14 5-8 0-16-4-22-12Z" ${S}/><path d="M30 13l10-6-2 17 2 17-10-6" ${S}/><circle cx="15" cy="21" r="2.2" ${F}/>`,
  medal: `<path d="M16 4l5 10M32 4l-5 10" ${S}/><path d="M14 4h8l3 8h-14Z" fill="#b3402e"/><path d="M26 4h8l-3 8H20Z" fill="#4d6a8a"/><circle cx="24" cy="26" r="13" ${S}/><circle cx="24" cy="26" r="13" fill="rgba(243,217,139,.14)"/><path d="M24 18l2.4 4.9 5.4.8-3.9 3.8 1 5.4-4.9-2.6-4.9 2.6 1-5.4-3.9-3.8 5.4-.8Z" ${F}/>`,
  hook: `<path d="M24 5v22c0 8-5 13-11 13S4 35 4 29c0-4 3-7 6-7" ${S}/><path d="M4 29l-1-7M4 29l7-3" ${S}/><circle cx="24" cy="5" r="3" ${S}/>`,
  rope: `<ellipse cx="24" cy="17" rx="15" ry="6.5" ${S}/><ellipse cx="24" cy="26" rx="17" ry="7" ${S}/><ellipse cx="24" cy="35" rx="15" ry="6.5" ${S}/>`,
  grapple: `<circle cx="24" cy="7" r="4" ${S}/><path d="M24 11v26M14 19h20M8 28c0 9 7 15 16 15s16-6 16-15M8 28l-3 8M8 28l8 3M40 28l3 8M40 28l-8 3" ${S}/>`,
  tideKey: `<circle cx="15" cy="15" r="9" ${S}/><path d="M21 21l19 19M33 33l7-4M28 28l6-3" ${S}/><path d="M9 15c2-3 4-3 6 0s4 3 6 0" stroke="#7fc6de" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  lantern: `<path d="M17 10h14M24 4v6M14 44h20" ${S}/><path d="M16 10l-2 30M32 10l2 30M16 10h16" ${S}/><path d="M14 18h20M14 34h20" ${S}/><path d="M24 22c3 4 4 6 4 9a4 4 0 1 1-8 0c0-3 1-5 4-9Z" fill="rgba(255,180,80,.35)" stroke="#f3d98b" stroke-width="2.4"/>`,
  oilCan: `<path d="M12 16h20v26H12Z" ${S}/><path d="M12 16L6 8M32 16l8-6 3 5-11 7" ${S}/><path d="M18 24h8M18 30h8" stroke="#7fc6de" stroke-width="2.6" stroke-linecap="round"/><path d="M36 42c3-4 4-6 4-8" ${S}/>`,
  fullLantern: `<path d="M17 10h14M24 4v6M14 44h20" ${S}/><path d="M16 10l-2 30M32 10l2 30M16 10h16" ${S}/><path d="M14 18h20M14 34h20" ${S}/><path d="M24 21c3.4 4.6 5 7.2 5 10a5 5 0 1 1-10 0c0-2.8 1.6-5.4 5-10Z" fill="#7fc6de"/>`,
  litLantern: `<path d="M17 10h14M24 4v6M14 44h20" ${S}/><path d="M16 10l-2 30M32 10l2 30M16 10h16" ${S}/><path d="M14 18h20M14 34h20" ${S}/><path d="M24 20c3.6 5 5.4 7.8 5.4 11a5.4 5.4 0 1 1-10.8 0c0-3.2 1.8-6 5.4-11Z" ${A}/><path d="M24 26c1.8 2.6 2.6 4 2.6 5.6a2.6 2.6 0 1 1-5.2 0c0-1.6.8-3 2.6-5.6Z" fill="#ffe9ad"/>`,
  wrench: `<path d="M31 5a10 10 0 1 0 12 12L24 36a4.2 4.2 0 0 1-6-6L31 17" ${S}/><path d="M31 5l6 6 6-2-2 6" ${S}/>`,
  bell: `<path d="M24 5a4 4 0 0 1 4 4c5 2 8 7 8 14l3 8H9l3-8c0-7 3-12 8-14a4 4 0 0 1 4-4Z" ${S}/><path d="M9 31h30" ${S}/><circle cx="24" cy="38" r="3.4" ${F}/><path d="M15 24c0-5 2-9 5-11" stroke="rgba(255,255,255,.5)" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
};

export function iconSvg(id) {
  const body = PATHS[id] || PATHS.bell;
  return `<svg viewBox="0 0 48 48" width="30" height="30" aria-hidden="true">${body}</svg>`;
}
