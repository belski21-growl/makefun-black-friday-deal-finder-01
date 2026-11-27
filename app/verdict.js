// Friday Verdict — the honest-deal verdict.
//
// A deal is only as good as its discount, and a discount is only as
// honest as the "usual" price it is measured against. This module turns
// each deal's two prices into a plain-language verdict, so a shopper
// never has to do the maths — or trust a big red percentage — herself.
//
// The tiers are deliberately blunt:
//   50% off or more  -> REAL DEAL, a deep cut worth acting on
//   30-49% off        -> GOOD DEAL, a solid saving
//   20-29% off        -> FAIR DEAL, worth it only if you wanted it anyway
//   under 20% off     -> THIN DEAL, barely a sale at all
// A deal whose list price the source says was raised this year (Amazon's
// own Echo, Fire TV and Kindle lines) drops one tier and carries a
// warning: the cut is measured against the raised list, not the price
// shoppers actually paid before. That is the whole point of this site:
// say when the maths flatters the deal.

export const TIERS = [
  { min: 50, label: "REAL DEAL", tone: "real", blurb: "A deep cut — worth acting on." },
  { min: 30, label: "GOOD DEAL", tone: "good", blurb: "A solid saving." },
  { min: 20, label: "FAIR DEAL", tone: "fair", blurb: "Worth it if you wanted it anyway." },
  { min: 0, label: "THIN DEAL", tone: "thin", blurb: "Barely a sale — don't rush." },
];

export function discountOf(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savingOf(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function verdictOf(deal) {
  const pct = discountOf(deal);
  let tier = TIERS.find((t) => pct >= t.min) ?? TIERS[TIERS.length - 1];
  let knockedDown = false;
  if (deal.listRaised) {
    const idx = TIERS.indexOf(tier);
    if (idx < TIERS.length - 1) {
      tier = TIERS[idx + 1];
      knockedDown = true;
    }
  }
  return {
    pct,
    saving: savingOf(deal),
    label: tier.label,
    tone: tier.tone,
    blurb: tier.blurb,
    knockedDown,
    warning: deal.listRaised
      ? "List price was raised earlier in 2026, so this cut is measured against the higher list."
      : null,
  };
}

export function usd(n) {
  return `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }) + " UTC";
}

export function boardTotals(list) {
  const saving = list.reduce((sum, d) => sum + savingOf(d), 0);
  const pcts = list.map(discountOf);
  const avg = pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : 0;
  const real = list.filter((d) => verdictOf(d).tone === "real").length;
  return { count: list.length, saving: Math.round(saving * 100) / 100, avg, real };
}

// Counts per verdict tier, in tier order, for the board's summary line.
export function verdictCounts(list) {
  const counts = { real: 0, good: 0, fair: 0, thin: 0 };
  for (const d of list) {
    const tone = verdictOf(d).tone;
    if (tone in counts) counts[tone] += 1;
  }
  return counts;
}

export function summaryLine(list) {
  const c = verdictCounts(list);
  return `${c.real} real deals · ${c.good} good · ${c.fair} fair · ${c.thin} thin`;
}
