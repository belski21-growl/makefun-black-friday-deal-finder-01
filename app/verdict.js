// Friday Verdict verdict engine.
// A discount is the rounded whole percent off the usual price. A deal whose
// list price was raised earlier in 2026 drops one tier, because the headline
// percent overstates the real saving.
export const TIERS = [
  { key: "real", label: "REAL DEAL", min: 50, blurb: "a genuine Black Friday cut" },
  { key: "good", label: "GOOD DEAL", min: 30, blurb: "a solid saving" },
  { key: "fair", label: "FAIR DEAL", min: 20, blurb: "a modest saving" },
  { key: "thin", label: "THIN DEAL", min: 0, blurb: "barely a saving" },
];

export function discountOf(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savingOf(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

function tierIndexFor(pct) {
  if (pct >= 50) return 0;
  if (pct >= 30) return 1;
  if (pct >= 20) return 2;
  return 3;
}

export function verdictOf(deal) {
  const pct = discountOf(deal);
  let index = tierIndexFor(pct);
  if (deal.listRaised && index < 3) index += 1;
  const tier = TIERS[index];
  return { pct, saving: savingOf(deal), tier: tier.key, label: tier.label, blurb: tier.blurb, downgraded: Boolean(deal.listRaised) };
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function boardTotals(deals) {
  const verdicts = deals.map(verdictOf);
  const totalSaving = verdicts.reduce((sum, v) => sum + v.saving, 0);
  const avgDiscount = Math.round(verdicts.reduce((sum, v) => sum + v.pct, 0) / verdicts.length);
  const counts = { real: 0, good: 0, fair: 0, thin: 0 };
  for (const v of verdicts) counts[v.tier] += 1;
  return {
    count: deals.length,
    totalSaving: Math.round(totalSaving * 100) / 100,
    avgDiscount,
    real: counts.real,
    good: counts.good,
    fair: counts.fair,
    thin: counts.thin,
  };
}

export function summaryLine(totals) {
  return `${totals.real} real deals · ${totals.good} good · ${totals.fair} fair · ${totals.thin} thin`;
}
