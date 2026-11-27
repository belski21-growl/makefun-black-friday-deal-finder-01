// Friday Verdict, original product pictures.
//
// Every card carries a picture, drawn here as inline SVG, one pictogram
// per category. These are original line drawings made for this board:
// no brand logos, no product photos, no copied artwork, nothing loaded
// over the network. The tile colour changes with the category so the
// board reads at a glance, and the same drawing appears on the deal's
// own page.

export const TILE_COLORS = {
  Audio: "#e8f0fe",
  TVs: "#fdeceb",
  Laptops: "#eef3ec",
  "Smart home": "#fdf3e0",
  Home: "#f3efe8",
  Kitchen: "#fdeef3",
  Gaming: "#eceafa",
  Wearables: "#e6f4f1",
  Reading: "#f6f0e4",
  Components: "#eef1f5",
  Fashion: "#fbeef6",
  Accessories: "#eef6fd",
  Tablets: "#eef3ec",
  Monitors: "#e8f0fe",
  Phones: "#fdeceb",
};

const S = (inner) =>
  `<svg viewBox="0 0 120 72" width="120" height="72" role="img" aria-hidden="true"><g fill="none" stroke="#1d1a16" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;

export const CATEGORY_ICONS = {
  Audio: S(`<path d="M28 44a16 16 0 0 1 0-16"/><path d="M92 44a16 16 0 0 0 0-16"/><rect x="30" y="22" width="18" height="28" rx="9"/><rect x="72" y="22" width="18" height="28" rx="9"/><path d="M48 44h24"/>`),
  TVs: S(`<rect x="18" y="14" width="84" height="44" rx="4"/><path d="M48 58h24"/><path d="M60 58v6"/><path d="M52 28l16 8-16 8z"/>`),
  Laptops: S(`<rect x="28" y="16" width="64" height="36" rx="3"/><path d="M18 56h84l-8-6H26z"/><path d="M48 32h24"/>`),
  "Smart home": S(`<path d="M20 36L60 14l40 22"/><path d="M30 34v24h60V34"/><rect x="52" y="42" width="16" height="16"/><circle cx="60" cy="26" r="3"/>`),
  Home: S(`<path d="M30 56V30l30-16 30 16v26"/><path d="M48 56V40h24v16"/><path d="M38 24h8M74 24h8"/>`),
  Kitchen: S(`<path d="M42 14h36l-4 30a8 8 0 0 1-8 7h-12a8 8 0 0 1-8-7z"/><path d="M48 58h24"/><path d="M60 14V8"/>`),
  Gaming: S(`<rect x="24" y="20" width="72" height="32" rx="8"/><path d="M38 32v8M34 36h8"/><circle cx="78" cy="32" r="2.5"/><circle cx="86" cy="40" r="2.5"/>`),
  Wearables: S(`<circle cx="60" cy="36" r="16"/><circle cx="60" cy="36" r="10"/><path d="M60 30v6l4 3"/><path d="M52 22v-8h16v8M52 50v8h16v-8"/>`),
  Reading: S(`<path d="M60 18C48 10 34 12 24 18v38c10-6 24-8 36 0 12-8 26-6 36 0V18c-10-6-24-8-36 0z"/><path d="M60 18v38"/>`),
  Components: S(`<rect x="38" y="22" width="44" height="28" rx="3"/><path d="M48 22v-6M60 22v-6M72 22v-6M48 50v6M60 50v6M72 50v6"/><rect x="48" y="30" width="24" height="12" rx="2"/>`),
  Fashion: S(`<path d="M36 30a24 12 0 0 1 48 0l-6 22a6 6 0 0 1-6 4H48a6 6 0 0 1-6-4z"/><path d="M48 30V18a12 12 0 0 1 24 0v12"/>`),
  Accessories: S(`<circle cx="48" cy="36" r="14"/><circle cx="72" cy="36" r="14"/><path d="M48 36h24"/>`),
  Tablets: S(`<rect x="36" y="10" width="48" height="52" rx="5"/><path d="M54 54h12"/><rect x="44" y="18" width="32" height="26" rx="2"/>`),
  Monitors: S(`<rect x="16" y="12" width="88" height="44" rx="4"/><path d="M60 56v8M44 64h32"/><path d="M30 26h28M30 36h18"/>`),
  Phones: S(`<rect x="42" y="8" width="36" height="56" rx="6"/><path d="M54 56h12"/><rect x="50" y="16" width="20" height="28" rx="2"/>`),
};

export function tileFor(category) {
  const color = TILE_COLORS[category] || "#f3efe8";
  const icon = CATEGORY_ICONS[category] || CATEGORY_ICONS.Accessories;
  return `<div class="tile" style="background:${color}" aria-hidden="true">${icon}</div>`;
}
