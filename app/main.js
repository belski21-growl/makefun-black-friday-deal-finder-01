// Friday Verdict app shell: hash routing, live filtering, and rendering.
// All data is local. The filter state lives in the URL hash so a filtered
// board can be shared as a link, for example #/?q=airpods&store=Amazon&mincut=50.
import { CATEGORIES, CHECKED_LABEL, DEALS, STORES } from "./data.js";
import { boardTotals, discountOf, money, summaryLine, verdictOf } from "./verdict.js";
import { boardHtml, detailHtml, notFoundHtml } from "./views.js";

window.__shotReady = false;

const boardEl = document.getElementById("board");
const detailEl = document.getElementById("detail");
const gridEl = document.getElementById("grid");
const countEl = document.getElementById("count");
const summaryEl = document.getElementById("summary");
const searchEl = document.getElementById("q");
const categoryEl = document.getElementById("category");
const storeEl = document.getElementById("store");
const mincutEl = document.getElementById("mincut");
const sortEl = document.getElementById("sort");
const clearEl = document.getElementById("clear-search");

const SORTS = {
  cut: (a, b) => discountOf(b) - discountOf(a),
  saving: (a, b) => verdictOf(b).saving - verdictOf(a).saving,
  price: (a, b) => a.price - b.price,
};

function readHash() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const params = new URLSearchParams(raw);
  const dealMatch = window.location.hash.match(/^#\/deal\/([^/?#]+)/);
  return {
    dealId: dealMatch ? decodeURIComponent(dealMatch[1]) : null,
    q: params.get("q") || "",
    category: params.get("category") || "",
    store: params.get("store") || "",
    mincut: params.get("mincut") || "any",
    sort: SORTS[params.get("sort") || ""] ? params.get("sort") : "cut",
  };
}

function writeHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category) params.set("category", state.category);
  if (state.store) params.set("store", state.store);
  if (state.mincut && state.mincut !== "any") params.set("mincut", state.mincut);
  if (state.sort && state.sort !== "cut") params.set("sort", state.sort);
  const query = params.toString();
  const next = "#/" + (query ? "?" + query : "");
  if (window.location.hash !== next) history.replaceState(null, "", next);
}

function currentState() {
  return {
    q: searchEl.value.trim(),
    category: categoryEl.value,
    store: storeEl.value,
    mincut: mincutEl.value,
    sort: sortEl.value,
  };
}

function applyFilters(state) {
  const needle = state.q.toLowerCase();
  let list = DEALS.filter((d) => {
    if (needle && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(needle)) return false;
    if (state.category && d.category !== state.category) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.mincut !== "any" && discountOf(d) < Number(state.mincut)) return false;
    return true;
  });
  list = [...list].sort(SORTS[state.sort] || SORTS.cut);
  return list;
}

function renderStats() {
  const t = boardTotals(DEALS);
  document.getElementById("stat-deals").textContent = String(t.count);
  document.getElementById("stat-saving").textContent = money(t.totalSaving);
  document.getElementById("stat-avg").textContent = t.avgDiscount + "%";
  document.getElementById("stat-real").textContent = String(t.real);
  summaryEl.textContent = summaryLine(t);
}

function fillOptions(el, values) {
  for (const v of values) {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    el.appendChild(opt);
  }
}

function renderBoard() {
  const state = readHash();
  document.getElementById("hero").hidden = false;
  document.getElementById("stats-block").hidden = false;
  searchEl.value = state.q;
  categoryEl.value = state.category;
  storeEl.value = state.store;
  mincutEl.value = state.mincut;
  sortEl.value = state.sort;
  clearEl.hidden = state.q === "";
  const list = applyFilters(state);
  gridEl.innerHTML = boardHtml(list);
  countEl.textContent = `Showing ${list.length} of ${DEALS.length} deals`;
  boardEl.hidden = false;
  detailEl.hidden = true;
  detailEl.innerHTML = "";
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  document.getElementById("hero").hidden = true;
  document.getElementById("stats-block").hidden = true;
  detailEl.innerHTML = deal ? detailHtml(deal) : notFoundHtml(id);
  boardEl.hidden = true;
  detailEl.hidden = false;
}

function render() {
  const state = readHash();
  renderStats();
  if (state.dealId) renderDetail(state.dealId);
  else renderBoard();
  window.__shotReady = true;
}

function onControl() {
  const state = currentState();
  clearEl.hidden = state.q === "";
  writeHash(state);
  const list = applyFilters(state);
  gridEl.innerHTML = boardHtml(list);
  countEl.textContent = `Showing ${list.length} of ${DEALS.length} deals`;
}

fillOptions(categoryEl, CATEGORIES);
fillOptions(storeEl, STORES);

for (const el of [searchEl, categoryEl, storeEl, mincutEl, sortEl]) {
  el.addEventListener("input", onControl);
  el.addEventListener("change", onControl);
}
clearEl.addEventListener("click", () => {
  searchEl.value = "";
  searchEl.focus();
  onControl();
});

document.getElementById("checked-line").textContent =
  `All ${DEALS.length} prices checked ${CHECKED_LABEL}.`;

window.addEventListener("hashchange", render);
render();
