// Friday Verdict, the pages, as HTML strings.
//
// Two pages, both built from the deal data so the screenshots and the
// outline always agree: the board (every deal, with search and filters)
// and one deal's own page (the full maths, the check time, the source,
// the store link). Every value that came from the data is escaped before
// it reaches the page, so a store name or a title can never break the
// markup or smuggle in a script.
//
// Round 3: every card now carries its category picture (an original SVG
// pictogram from icons.js), a lowest-ever tag where a source states one,
// and the board has a Cyber Monday strip plus a Cyber Monday filter.

import { checkedLabel, discountOf, usd, verdictOf } from "./verdict.js";
import { CYBER_COUNT } from "./data.js";
import { tileFor } from "./icons.js";

const escape = (s) =>
    String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function badge(deal) {
    const v = verdictOf(deal);
    return `<span class="verdict verdict-${v.tone}">${v.label} · ${v.pct}% off</span>`;
}

export function dealCard(deal) {
    const v = verdictOf(deal);
    return `<article class="card">
    <div class="tile-wrap">${deal.photo ? `<img class="tile-photo" src="${escape(deal.photo)}" alt="${escape(deal.title)}">` : tileFor(deal.category)}
        <span class="pct-badge">-${v.pct}%</span>
        ${deal.cyber ? `<span class="cyber-tag">Cyber Mon</span>` : ""}
    </div>
    <a class="card-title" href="#/deal/${encodeURIComponent(deal.id)}">${escape(deal.title)}</a>
    <p class="card-store">${escape(deal.store)} · ${escape(deal.category)}</p>
    <p class="card-price"><strong>${usd(deal.price)}</strong> <s>${usd(deal.was)}</s>
        <span class="save">save ${usd(v.saving)}</span></p>
    <p class="card-verdict">${badge(deal)}</p>
    ${deal.lowNote ? `<p class="card-low">★ Lowest ever</p>` : ""}
    ${v.warning ? `<p class="card-warning">${escape(v.warning)}</p>` : ""}
    <p class="card-checked">Checked ${checkedLabel(deal.checked)}</p>
    <a class="card-link" href="${escape(deal.url)}" rel="noopener" target="_blank">Find it at ${escape(deal.store)} ↗</a>
</article>`;
}

export function boardControls(categories, stores, state) {
    const catOptions = ["All categories", ...categories]
        .map(
            (c) =>
                `<option value="${escape(c)}"${state.category === c ? " selected" : ""}>${escape(c)}</option>`,
        )
        .join("");
    const storeOptions = ["All stores", ...stores]
        .map(
            (s) =>
                `<option value="${escape(s)}"${state.store === s ? " selected" : ""}>${escape(s)}</option>`,
        )
        .join("");
    const cutOptions = [
        ["any", "Any discount"],
        ["30", "30% off or more"],
        ["50", "50% off or more"],
        ["60", "60% off or more"],
    ]
        .map(
            ([v, label]) =>
                `<option value="${v}"${state.minCut === v ? " selected" : ""}>${label}</option>`,
        )
        .join("");
    const saleOptions = [
        ["all", "All sales"],
        ["cyber", "Cyber Monday only"],
    ]
        .map(
            ([v, label]) =>
                `<option value="${v}"${state.sale === v ? " selected" : ""}>${label}</option>`,
        )
        .join("");
    const sortOptions = [
        ["cut", "Biggest discount first"],
        ["saving", "Biggest saving ($) first"],
        ["price", "Lowest price first"],
    ]
        .map(
            ([v, label]) =>
                `<option value="${v}"${state.sort === v ? " selected" : ""}>${label}</option>`,
        )
        .join("");
    return `<section class="controls" aria-label="Search and filter deals">
    <label class="search">Search
        <input id="q" type="search" placeholder="Try “AirPods”, “TV”, “Dyson”…" value="${escape(state.q)}">
    </label>
    <label>Category <select id="category">${catOptions}</select></label>
    <label>Store <select id="store">${storeOptions}</select></label>
    <label>Discount <select id="mincut">${cutOptions}</select></label>
    <label>Sale <select id="sale">${saleOptions}</select></label>
    <label>Sort <select id="sort">${sortOptions}</select></label>
</section>`;
}

export function boardPills(categories, state) {
    const catPills = ["All categories", ...categories]
        .map(
            (c) =>
                `<button type="button" class="pill${state.category === c ? " pill-on" : ""}" data-cat="${escape(c)}">${escape(c)}</button>`,
        )
        .join("");
    const quick = [
        ["all", "All deals"],
        ["real", "Real deals, 50%+ off"],
        ["cyber", "Cyber Monday"],
        ["low", "Lowest ever"],
    ]
        .map(([k, label]) => {
            const on =
                (k === "all" && state.minCut === "any" && state.sale === "all" && !state.lowOnly) ||
                (k === "real" && state.minCut === "50") ||
                (k === "cyber" && state.sale === "cyber") ||
                (k === "low" && state.lowOnly);
            return `<button type="button" class="pill pill-quick${on ? " pill-on" : ""}" data-quick="${k}">${label}</button>`;
        })
        .join("");
    return `<nav class="pills" aria-label="Browse by category">${catPills}</nav>
<nav class="pills pills-quick" aria-label="Quick filters">${quick}</nav>`;
}

export function boardPage({ totals, shown, total, controls, summary, categories, state }) {
    const cards = shown.map(dealCard).join("\n");
    return `<h1>Black Friday deals, checked today</h1>
<p class="lede">Every deal was found and price-checked by our agent. The badge says plainly whether it is really a deal, and the red tag shows the cut.</p>
<p class="cyber-strip">Cyber Monday, Mon 30 Nov: ${CYBER_COUNT} of ${totals.count} deals on
this board run through Cyber Monday. Best Buy doorbusters mostly end
Sat 28 Nov, so do not wait on those.</p>
<p class="stats-strip" aria-label="Board totals"><span><strong>${totals.count}</strong> deals checked</span><span><strong>${usd(totals.saving)}</strong> total saving</span><span><strong>${totals.avg}%</strong> average discount</span><span><strong>${totals.real}</strong> real deals (50%+ off)</span></p>
<p class="legend" aria-label="What the verdict badges mean">
    <span class="verdict verdict-real">REAL DEAL</span> 50%+ off ·
    <span class="verdict verdict-good">GOOD DEAL</span> 30-49% off ·
    <span class="verdict verdict-fair">FAIR DEAL</span> 20-29% off ·
    <span class="verdict verdict-thin">THIN DEAL</span> under 20% off
</p>
${boardPills(categories, state)}
<p class="summary-line">${escape(summary)}</p>
${controls}
<p class="count" role="status">Showing ${shown.length} of ${total} deals</p>
<div class="grid">${cards || '<p class="empty">No deal matches. Loosen a filter or clear the search.</p>'}</div>`;
}

export function dealPage(deal, related) {
    const v = verdictOf(deal);
    const rel = (related || [])
        .map(dealCard)
        .join("\n");
    return `<p><a class="back" href="#/">&larr; All deals</a></p>
<article class="detail">
    <div class="detail-visual">
        <div class="tile-wrap">${deal.photo ? `<img class="tile-photo" src="${escape(deal.photo)}" alt="${escape(deal.title)}">` : tileFor(deal.category)}
            <span class="pct-badge">-${v.pct}%</span>
            ${deal.cyber ? `<span class="cyber-tag">Cyber Mon</span>` : ""}
        </div>
        <p class="detail-verdict">${badge(deal)} <span class="blurb">${escape(v.blurb)}</span></p>
        ${deal.lowNote ? `<p class="low-box">★ Lowest ever: ${escape(deal.lowNote)}</p>` : ""}
        ${v.warning ? `<p class="warning-box">⚠ ${escape(v.warning)}</p>` : ""}
    </div>
    <div class="detail-main">
    <h1>${escape(deal.title)}</h1>
    <p class="detail-price"><strong>${usd(deal.price)}</strong> <s>${usd(deal.was)}</s> <span class="save">you save ${usd(v.saving)}</span></p>
    <div class="cut-bar" role="img" aria-label="${v.pct}% off the usual price"><div style="width:${v.pct}%"></div></div>
    <p class="cut-label">${v.pct}% off the usual price of ${usd(deal.was)}</p>
    <dl class="facts">
        <dt>Store</dt><dd>${escape(deal.store)}</dd>
        <dt>Category</dt><dd>${escape(deal.category)}</dd>
        <dt>Sale price</dt><dd><strong>${usd(deal.price)}</strong></dd>
        <dt>Usual price</dt><dd>${usd(deal.was)}</dd>
        <dt>Discount</dt><dd>${v.pct}% off, you save ${usd(v.saving)}</dd>
        <dt>Price history</dt><dd>${deal.lowNote ? escape(deal.lowNote) : "No lowest-ever claim: the sources we read state the usual price only, so we claim nothing more."}</dd>
        <dt>Cyber Monday</dt><dd>${deal.cyber ? "Runs through Cyber Monday, Mon 30 Nov 2026." : "Black Friday only: this sale ends before Cyber Monday."}</dd>
        <dt>Checked</dt><dd>${checkedLabel(deal.checked)}</dd>
        <dt>Read in</dt><dd>${escape(deal.source)}</dd>
    </dl>
    <p><a class="buy" href="${escape(deal.url)}" rel="noopener" target="_blank">Find it at ${escape(deal.store)} ↗</a></p>
    <p class="note">Prices move all day on Black Friday. Re-check the price at
    checkout before you order, the checked time above is when our agent
    last saw this price.</p>
    </div>
</article>
${rel ? `<section class="related"><h2>More ${escape(deal.category)} deals</h2><div class="grid">${rel}</div></section>` : ""}`;
}

export function notFoundPage() {
    return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}

export { discountOf };
