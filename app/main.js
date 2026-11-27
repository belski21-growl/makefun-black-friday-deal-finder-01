// Friday Verdict, the wiring.
//
// Hash routes, two pages:
//   #/            the board, with live search and filters
//   #/deal/<id>   one deal's full maths
// The board's state lives in one object; every control re-renders the
// list in place, so search and filters work without a reload and without
// any network, the deals are already in the page's own files.
//
// window.__shotReady is false while a page renders and true once it is
// on screen, so a screenshot script knows when to capture.

import { CATEGORIES, CHECKED_LABEL, CHECKED_LABEL_2, CYBER_COUNT, STORES, deals } from "./data.js";
import { boardControls, boardPage, dealCard, dealPage, notFoundPage } from "./views.js";
import { boardTotals, discountOf, savingOf, summaryLine, verdictOf } from "./verdict.js";

const app = document.getElementById("app");
const footerNote = document.getElementById("checked-note");

const state = {
    q: "",
    category: "All categories",
    store: "All stores",
    minCut: "any",
    sale: "all",
    lowOnly: false,
    sort: "cut",
};

function visibleDeals() {
    const q = state.q.trim().toLowerCase();
    const min = state.minCut === "any" ? 0 : Number(state.minCut);
    let shown = deals.filter((d) => {
        if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
        if (state.category !== "All categories" && d.category !== state.category) return false;
        if (state.store !== "All stores" && d.store !== state.store) return false;
        if (state.sale === "cyber" && !d.cyber) return false;
        if (state.lowOnly && !d.lowNote) return false;
        if (discountOf(d) < min) return false;
        return true;
    });
    const by = {
        cut: (a, b) => discountOf(b) - discountOf(a),
        saving: (a, b) => savingOf(b) - savingOf(a),
        price: (a, b) => a.price - b.price,
    }[state.sort];
    return [...shown].sort(by);
}

function renderBoard() {
    const shown = visibleDeals();
    const controls = boardControls(CATEGORIES, STORES, state);
    app.innerHTML = boardPage({
        totals: boardTotals(deals),
        shown,
        total: deals.length,
        controls,
        summary: summaryLine(deals),
        categories: CATEGORIES,
        state,
    });
    for (const pill of app.querySelectorAll(".pill[data-cat]")) {
        pill.addEventListener("click", () => {
            state.category = pill.dataset.cat;
            renderBoard();
        });
    }
    for (const pill of app.querySelectorAll(".pill[data-quick]")) {
        pill.addEventListener("click", () => {
            const k = pill.dataset.quick;
            state.minCut = "any";
            state.sale = "all";
            state.lowOnly = false;
            if (k === "real") state.minCut = "50";
            if (k === "cyber") state.sale = "cyber";
            if (k === "low") state.lowOnly = true;
            renderBoard();
        });
    }
    app.querySelector("#q").addEventListener("input", (e) => {
        state.q = e.target.value;
        refreshListOnly();
    });
    for (const [id, key] of [
        ["category", "category"],
        ["store", "store"],
        ["mincut", "minCut"],
        ["sale", "sale"],
        ["sort", "sort"],
    ]) {
        app.querySelector(`#${id}`).addEventListener("change", (e) => {
            state[key] = e.target.value;
            refreshListOnly();
        });
    }
}

function refreshListOnly() {
    // Re-render the cards and the count without rebuilding the controls,
    // so the search box keeps focus and the typed text stays put.
    const shown = visibleDeals();
    const grid = app.querySelector(".grid");
    const count = app.querySelector(".count");
    if (!grid || !count) return;
    grid.innerHTML =
        shown.map(dealCard).join("\n") ||
        '<p class="empty">No deal matches. Loosen a filter or clear the search.</p>';
    count.textContent = `Showing ${shown.length} of ${deals.length} deals`;
}

function applyHashFilters() {
    // Shareable filtered views: #/?mincut=50, #/?q=airpods&store=Amazon …
    // A filter in the address bar wins over the defaults, and the controls
    // show it, so a screenshot of a filtered board is the site itself.
    const m = location.hash.match(/^#\/\?(.*)$/);
    if (!m) return;
    const params = new URLSearchParams(m[1]);
    const q = params.get("q");
    if (q !== null) state.q = q;
    const cat = params.get("category");
    if (cat && (cat === "All categories" || CATEGORIES.includes(cat))) state.category = cat;
    const store = params.get("store");
    if (store && (store === "All stores" || STORES.includes(store))) state.store = store;
    const min = params.get("mincut");
    if (min && ["any", "30", "50", "60"].includes(min)) state.minCut = min;
    const sale = params.get("sale");
    if (sale && ["all", "cyber"].includes(sale)) state.sale = sale;
    const low = params.get("low");
    if (low === "1") state.lowOnly = true;
    const sort = params.get("sort");
    if (sort && ["cut", "saving", "price"].includes(sort)) state.sort = sort;
}

function render() {
    window.__shotReady = false;
    const match = location.hash.match(/^#\/deal\/([^/?]+)/);
    if (match) {
        const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
        document.title = `${found ? found.title : "Not found"} | Friday Verdict`;
        const related = found
            ? deals
                    .filter((d) => d.category === found.category && d.id !== found.id)
                    .sort((a, b) => discountOf(b) - discountOf(a))
                    .slice(0, 3)
            : [];
        app.innerHTML = found ? dealPage(found, related) : notFoundPage();
    } else {
        document.title = "Friday Verdict, Black Friday deals, checked today";
        applyHashFilters();
        renderBoard();
    }
    window.scrollTo(0, 0);
    window.__shotReady = true;
}

if (footerNote) footerNote.textContent = `All ${deals.length} prices checked: 27 on ${CHECKED_LABEL}, 32 new plus 6 re-checked on ${CHECKED_LABEL_2}. ${CYBER_COUNT} run through Cyber Monday, Mon 30 Nov 2026. Verdicts computed from the discount; see How we check below.`;
void verdictOf;

window.addEventListener("hashchange", render);
render();
