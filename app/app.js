// Deal or Dud? — Black Friday 2026 Truth Check.
// Rendering, search, filters, sorting and the hash-routed detail view.
// No network requests: all data comes from deals.js, bundled with the site.

import { DEALS, CATEGORIES, STORES, VERDICTS, SOURCES, CHECKED_RANGE } from "./deals.js";

const $ = (sel) => document.querySelector(sel);
const money = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const state = { q: "", store: "", minpct: 0, verdict: "", sort: "pct", cats: new Set() };

// Verdict strength order, so "strong or better" can include new lows.
const VERDICT_RANK = { newlow: 3, strong: 2, decent: 1, routine: 0 };

function verdictBadge(d) {
  const v = VERDICTS[d.verdict];
  return `<span class="verdict ${d.verdict}">${v.label} · ${d.pct}% OFF</span>`;
}

function cardHtml(d) {
  return `<article class="card" data-id="${d.id}" tabindex="0" role="link" aria-label="${esc(d.name)}">
    <div class="card-top"><span class="cat">${esc(d.category)}</span><span class="store">${esc(d.store)}</span></div>
    <h2>${esc(d.name)}</h2>
    <div class="price-row"><span class="sale">${money(d.sale)}</span><span class="was">${money(d.usual)}</span></div>
    <p class="save-line">You save ${money(d.save)} (${d.pct}% off)</p>
    ${verdictBadge(d)}
    <p class="evidence">${esc(d.evidence)}</p>
    <div class="card-foot">
      <span>Checked ${d.checked}</span>
      <a class="view-link" href="${esc(d.url)}" target="_blank" rel="noopener" data-store-link>View at ${esc(d.store)} ↗</a>
    </div>
  </article>`;
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (q && !(d.name + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (state.store && d.store !== state.store) return false;
    if (d.pct < state.minpct) return false;
    if (state.verdict && VERDICT_RANK[d.verdict] < VERDICT_RANK[state.verdict]) return false;
    if (state.cats.size && !state.cats.has(d.category)) return false;
    return true;
  });
  const by = {
    pct: (a, b) => b.pct - a.pct || b.save - a.save,
    save: (a, b) => b.save - a.save,
    price: (a, b) => a.sale - b.sale,
    name: (a, b) => a.name.localeCompare(b.name),
  }[state.sort];
  return list.sort(by);
}

function statusHtml(n) {
  const bits = [];
  if (state.q.trim()) bits.push(`“${esc(state.q.trim())}”`);
  if (state.store) bits.push(esc(state.store));
  if (state.minpct) bits.push(`${state.minpct}%+ off`);
  if (state.verdict) bits.push(VERDICTS[state.verdict].label + " or better");
  for (const c of state.cats) bits.push(esc(c));
  const chips = bits.map((b) => `<span class="chip">${b}</span>`).join("");
  const clear = bits.length ? `<button class="clear-btn" id="clear-filters" type="button">Clear all ✕</button>` : "";
  return `<strong>${n} deal${n === 1 ? "" : "s"}</strong> of ${DEALS.length} · ${chips}${clear}`;
}

function renderList() {
  const list = filtered();
  const view = $("#view");
  $("#statusline").innerHTML = statusHtml(list.length);
  $("#toolbar").style.display = "";
  if (!list.length) {
    view.innerHTML = `<div class="empty"><p><strong>No deals match those filters.</strong></p>
      <p>Try a different search, or clear a filter or two.</p>
      <button type="button" id="reset-empty">Clear all filters</button></div>`;
    $("#reset-empty").addEventListener("click", resetFilters);
    return;
  }
  view.innerHTML = `<div class="grid">${list.map(cardHtml).join("")}</div>`;
  view.querySelectorAll(".card").forEach((el) => {
    const open = () => { location.hash = "#/deal/" + el.dataset.id; };
    el.addEventListener("click", (e) => { if (!e.target.closest("[data-store-link]")) open(); });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter") open(); });
  });
}

function renderDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  const view = $("#view");
  $("#toolbar").style.display = "none";
  if (!d) {
    view.innerHTML = `<div class="empty"><p><strong>That deal is not on the list.</strong></p>
      <p><a href="#/">Back to all deals</a></p></div>`;
    return;
  }
  const v = VERDICTS[d.verdict];
  const similar = DEALS.filter((x) => x.id !== d.id && (x.category === d.category || x.store === d.store))
    .sort((a, b) => b.pct - a.pct)
    .slice(0, 3);
  view.innerHTML = `<article class="detail">
    <a class="back" href="#/">← All deals</a>
    <div class="card-top" style="margin-top:12px"><span class="cat">${esc(d.category)}</span><span class="store">${esc(d.store)}</span></div>
    <h2>${esc(d.name)}</h2>
    <p class="meta">Black Friday Week · checked ${d.checked} · ${esc(d.source)}</p>
    <div class="price-row"><span class="sale">${money(d.sale)}</span><span class="was">${money(d.usual)}</span></div>
    <div class="price-facts">
      <div class="fact"><b>${money(d.save)}</b><span>You save</span></div>
      <div class="fact"><b>${d.pct}%</b><span>Discount</span></div>
      <div class="fact"><b>${money(d.usual)}</b><span>Usual price</span></div>
      <div class="fact"><b>${d.checked}</b><span>Price checked</span></div>
    </div>
    <div class="callout"><strong>Verdict: ${v.label}</strong>${v.blurb} ${esc(d.evidence)}</div>
    <div class="cta-row">
      <a class="cta" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
      <span class="fineprint">Opens the store's own search for this exact product. Confirm the live price before buying — Black Friday prices move fast.</span>
    </div>
    <div class="similar"><h3>More like this</h3><div class="grid">${similar.map(cardHtml).join("")}</div></div>
  </article>`;
  view.querySelectorAll(".card").forEach((el) => {
    const open = () => { location.hash = "#/deal/" + el.dataset.id; };
    el.addEventListener("click", (e) => { if (!e.target.closest("[data-store-link]")) open(); });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter") open(); });
  });
  window.scrollTo(0, 0);
}

function route() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDetail(m[1]);
  else renderList();
}

function resetFilters() {
  state.q = ""; state.store = ""; state.minpct = 0; state.verdict = ""; state.sort = "pct";
  state.cats.clear();
  $("#q").value = ""; $("#store").value = ""; $("#minpct").value = "0";
  $("#verdict").value = ""; $("#sort").value = "pct";
  document.querySelectorAll(".pill").forEach((p) => p.setAttribute("aria-pressed", "false"));
  renderList();
}

function init() {
  // Header stats.
  const avgPct = Math.round(DEALS.reduce((s, d) => s + d.pct, 0) / DEALS.length);
  const best = DEALS.reduce((a, b) => (b.save > a.save ? b : a));
  $("#stats").innerHTML = `
    <div><b>${DEALS.length}</b><span>verified deals</span></div>
    <div><b>${STORES.length}</b><span>stores</span></div>
    <div><b>${avgPct}%</b><span>average discount</span></div>
    <div><b>${money(best.save)}</b><span>biggest saving (${esc(best.name)})</span></div>
    <div><b>${CHECKED_RANGE}</b><span>prices checked</span></div>`;

  // Store dropdown.
  $("#store").innerHTML = `<option value="">All stores</option>` +
    STORES.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join("");

  // Category pills.
  $("#pills").innerHTML = CATEGORIES.map((c) =>
    `<button class="pill" type="button" data-cat="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("");

  // Sources.
  $("#sources").innerHTML = SOURCES.map((s) => `<li>${esc(s)}</li>`).join("");

  // Events.
  $("#q").addEventListener("input", (e) => { state.q = e.target.value; renderList(); });
  $("#store").addEventListener("change", (e) => { state.store = e.target.value; renderList(); });
  $("#minpct").addEventListener("change", (e) => { state.minpct = Number(e.target.value); renderList(); });
  $("#verdict").addEventListener("change", (e) => { state.verdict = e.target.value; renderList(); });
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; renderList(); });
  document.querySelectorAll(".pill").forEach((p) => p.addEventListener("click", () => {
    const c = p.dataset.cat;
    const on = state.cats.has(c);
    if (on) state.cats.delete(c); else state.cats.add(c);
    p.setAttribute("aria-pressed", String(!on));
    renderList();
  }));
  $("#statusline").addEventListener("click", (e) => { if (e.target.id === "clear-filters") resetFilters(); });

  window.addEventListener("hashchange", route);
  route();
}

init();
