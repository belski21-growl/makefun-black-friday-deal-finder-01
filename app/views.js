// Friday Verdict views: pure HTML builders for the board and the deal page.
// Nothing here touches the network or the address bar; main.js owns routing.
import { CHECKED_LABEL } from "./data.js";
import { discountOf, money, verdictOf } from "./verdict.js";

export const RAISED_NOTE = "List price was raised earlier in 2026, so the headline discount overstates the saving.";

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function badgeHtml(deal) {
  const v = verdictOf(deal);
  return `<span class="badge badge-${v.tier}">${v.label} · ${v.pct}% off</span>`;
}

export function cardHtml(deal) {
  const v = verdictOf(deal);
  const raised = deal.listRaised
    ? `<p class="raised">List price was raised earlier in 2026</p>`
    : "";
  return `<article class="card">
  <h2 class="card-title"><a href="#/deal/${deal.id}">${esc(deal.title)}</a></h2>
  <p class="card-meta">${esc(deal.store)} · ${esc(deal.category)}</p>
  <p class="price-line"><span class="sale">${money(deal.price)}</span> <s class="was">${money(deal.was)}</s> <span class="save">+save ${money(v.saving)}</span> ${badgeHtml(deal)}</p>
  ${raised}
  <p class="checked">Checked ${esc(CHECKED_LABEL)}</p>
  <p class="store-link"><a href="${esc(deal.url)}" target="_blank" rel="noopener">Find it at ${esc(deal.store)}</a></p>
</article>`;
}

export function boardHtml(deals) {
  if (deals.length === 0) {
    return `<p class="empty">No deal matches. Loosen a filter or clear the search.</p>`;
  }
  return `<div class="grid">${deals.map(cardHtml).join("\n")}</div>`;
}

export function detailHtml(deal) {
  const v = verdictOf(deal);
  const pct = discountOf(deal);
  const warning = deal.listRaised
    ? `<div class="warning" role="note">${esc(RAISED_NOTE)}</div>`
    : "";
  return `<article class="detail">
  <p class="back"><a href="#/">&larr; All deals</a></p>
  <h1 class="detail-title">${esc(deal.title)}</h1>
  <p class="detail-verdict">${badgeHtml(deal)} <span class="blurb">A ${pct}% discount on a ${esc(deal.category.toLowerCase())} deal, ${v.blurb}.</span></p>
  ${warning}
  <table class="facts">
    <tr><th scope="row">Store</th><td>${esc(deal.store)}</td></tr>
    <tr><th scope="row">Category</th><td>${esc(deal.category)}</td></tr>
    <tr><th scope="row">Sale price</th><td>${money(deal.price)}</td></tr>
    <tr><th scope="row">Usual price</th><td>${money(deal.was)}</td></tr>
    <tr><th scope="row">Discount</th><td>${pct}% off &mdash; you save ${money(v.saving)}</td></tr>
    <tr><th scope="row">Checked</th><td>${esc(CHECKED_LABEL)}</td></tr>
    <tr><th scope="row">Read in</th><td>${esc(deal.source)}</td></tr>
  </table>
  <p><a class="buy" href="${esc(deal.url)}" target="_blank" rel="noopener">Find it at ${esc(deal.store)}</a></p>
  <p class="moves"><em>Prices move all day on Black Friday. Re-check the price at checkout.</em></p>
</article>`;
}

export function notFoundHtml(id) {
  return `<article class="detail">
  <p class="back"><a href="#/">&larr; All deals</a></p>
  <h1 class="detail-title">Deal not found</h1>
  <p>There is no deal with the id &ldquo;${esc(id)}&rdquo;. It may have been removed from the board.</p>
</article>`;
}
