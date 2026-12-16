"use strict";

const API = {
  shorten: "/api/shorten",
  links: "/api/links",
  link: (code) => `/api/links/${encodeURIComponent(code)}`,
  analytics: (code) => `/api/links/${encodeURIComponent(code)}/analytics`,
  deactivate: (code) => `/api/links/${encodeURIComponent(code)}/deactivate`,
  activate: (code) => `/api/links/${encodeURIComponent(code)}/activate`,
  qr: (code) => `/api/links/${encodeURIComponent(code)}/qr`,
};

const THEME_ICONS = {
  light:
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  dark:
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
};

const I18N = {
  en: {
    pageTitle: "URL Shortener — Dashboard",
    langGroupLabel: "Language",
    toggleTheme: "Toggle theme",
    createHeading: "Create short link",
    longUrlLabel: "Long URL",
    aliasLabel: "Custom alias",
    optional: "(optional)",
    ttlLabel: "TTL",
    ttlNever: "Never expires",
    ttl1h: "1 hour",
    ttl1d: "1 day",
    ttl7d: "7 days",
    ttl30d: "30 days",
    shortenBtn: "Shorten",
    yourLinks: "Your links",
    refresh: "Refresh",
    thShort: "Short",
    thDestination: "Destination",
    thClicks: "Clicks",
    thStatus: "Status",
    thCreated: "Created",
    loading: "Loading…",
    emptyLinks: "No links yet — create your first one above.",
    analyticsTitle: "Analytics",
    close: "Close",
    totalClicks: "Total clicks",
    uniqueVisitors: "Unique visitors",
    clicksOverTime: "Clicks over time",
    topReferrers: "Top referrers",
    devices: "Devices",
    countries: "Countries",
    browsers: "Browsers",
    statusActive: "active",
    statusInactive: "inactive",
    statusExpired: "expired",
    stats: "Stats",
    copy: "Copy",
    enable: "Enable",
    disable: "Disable",
    delete: "Delete",
    qrAlt: "QR code",
    linkCreated: "Short link created",
    copied: "Copied to clipboard",
    copyFailed: "Failed to copy",
    linkEnabled: "Link enabled",
    linkDisabled: "Link disabled",
    linkDeleted: "Link deleted",
    confirmDelete: (code) => `Delete /${code}? This cannot be undone.`,
    requestFailed: (status) => `Request failed (${status})`,
    chartClicksLabel: "Clicks",
  },
  uk: {
    pageTitle: "Скорочувач URL — Панель керування",
    langGroupLabel: "Мова",
    toggleTheme: "Змінити тему",
    createHeading: "Створити коротке посилання",
    longUrlLabel: "Довгий URL",
    aliasLabel: "Власний аліас",
    optional: "(необов'язково)",
    ttlLabel: "Термін дії",
    ttlNever: "Без обмеження",
    ttl1h: "1 година",
    ttl1d: "1 день",
    ttl7d: "7 днів",
    ttl30d: "30 днів",
    shortenBtn: "Скоротити",
    yourLinks: "Ваші посилання",
    refresh: "Оновити",
    thShort: "Коротке",
    thDestination: "Призначення",
    thClicks: "Переходи",
    thStatus: "Статус",
    thCreated: "Створено",
    loading: "Завантаження…",
    emptyLinks: "Посилань ще немає — створіть перше вище.",
    analyticsTitle: "Аналітика",
    close: "Закрити",
    totalClicks: "Усього переходів",
    uniqueVisitors: "Унікальні відвідувачі",
    clicksOverTime: "Переходи за часом",
    topReferrers: "Топ джерел",
    devices: "Пристрої",
    countries: "Країни",
    browsers: "Браузери",
    statusActive: "активне",
    statusInactive: "неактивне",
    statusExpired: "прострочене",
    stats: "Статистика",
    copy: "Копіювати",
    enable: "Увімкнути",
    disable: "Вимкнути",
    delete: "Видалити",
    qrAlt: "QR-код",
    linkCreated: "Коротке посилання створено",
    copied: "Скопійовано до буфера обміну",
    copyFailed: "Не вдалося скопіювати",
    linkEnabled: "Посилання увімкнено",
    linkDisabled: "Посилання вимкнено",
    linkDeleted: "Посилання видалено",
    confirmDelete: (code) => `Видалити /${code}? Цю дію не можна скасувати.`,
    requestFailed: (status) => `Помилка запиту (${status})`,
    chartClicksLabel: "Переходи",
  },
};

const charts = {};
let activeCode = null;
let lastCreatedLink = null;
let currentLang = "en";

function getStoredLang() {
  const stored = localStorage.getItem("lang");
  return stored === "uk" || stored === "en" ? stored : "en";
}

function t(key, ...args) {
  const dict = I18N[currentLang] || I18N.en;
  const val = dict[key] !== undefined ? dict[key] : I18N.en[key];
  return typeof val === "function" ? val(...args) : val;
}

// ---------- Theme ----------
const themeToggle = document.getElementById("theme-toggle");
function applyTheme(theme) {
  const normalized = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", normalized);
  localStorage.setItem("theme", normalized);
  themeToggle.querySelector(".theme-icon").innerHTML = THEME_ICONS[normalized];
}
themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
  if (activeCode) loadAnalytics(activeCode); // re-render charts with new palette
});
applyTheme(localStorage.getItem("theme") || "light");

// ---------- Localization ----------
function applyLanguage(lang) {
  currentLang = lang === "uk" ? "uk" : "en";
  localStorage.setItem("lang", currentLang);
  document.documentElement.lang = currentLang;
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
  });
  themeToggle.setAttribute("title", t("toggleTheme"));
  themeToggle.setAttribute("aria-label", t("toggleTheme"));

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  if (lastCreatedLink && !document.getElementById("create-result").classList.contains("hidden")) {
    showCreateResult(lastCreatedLink);
  }
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.lang === currentLang) return;
    applyLanguage(btn.dataset.lang);
    loadLinks();
    if (activeCode) loadAnalytics(activeCode);
  });
});

// ---------- Helpers ----------
function toast(message, kind = "") {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.className = `toast ${kind}`;
  setTimeout(() => el.classList.add("hidden"), 2600);
}

async function api(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    let detail = t("requestFailed", res.status);
    try { const body = await res.json(); detail = body.detail || detail; } catch (_) {}
    throw new Error(detail);
  }
  return res.status === 204 ? null : res.json();
}

function fmtDate(iso) {
  const d = new Date(iso);
  const locale = currentLang === "uk" ? "uk-UA" : "en-US";
  return d.toLocaleDateString(locale, { year: "numeric", month: "short", day: "numeric" });
}

function statusBadge(link) {
  if (!link.is_active) return `<span class="badge inactive">${escapeHtml(t("statusInactive"))}</span>`;
  if (link.expires_at && new Date(link.expires_at) <= new Date())
    return `<span class="badge expired">${escapeHtml(t("statusExpired"))}</span>`;
  return `<span class="badge active">${escapeHtml(t("statusActive"))}</span>`;
}

function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function palette(n) {
  const base = ["#5b8cff", "#34d399", "#fbbf24", "#f472b6", "#a78bfa", "#22d3ee", "#fb7185", "#4ade80", "#facc15", "#60a5fa"];
  return Array.from({ length: n }, (_, i) => base[i % base.length]);
}

// ---------- Create ----------
document.getElementById("shorten-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const url = document.getElementById("url").value.trim();
  const alias = document.getElementById("alias").value.trim();
  const ttl = document.getElementById("ttl").value;

  const payload = { url };
  if (alias) payload.alias = alias;
  if (ttl) payload.ttl_seconds = Number(ttl);

  try {
    const link = await api(API.shorten, { method: "POST", body: JSON.stringify(payload) });
    lastCreatedLink = link;
    showCreateResult(link);
    document.getElementById("shorten-form").reset();
    toast(t("linkCreated"), "success");
    loadLinks();
  } catch (err) {
    toast(err.message, "error");
  }
});

function showCreateResult(link) {
  const box = document.getElementById("create-result");
  box.innerHTML = `
    <img src="${API.qr(link.code)}" alt="${escapeHtml(t("qrAlt"))}" />
    <div class="grow">
      <div class="short-link">${escapeHtml(link.short_url)}</div>
      <div class="muted" style="margin-top:6px">→ ${escapeHtml(link.original_url)}</div>
    </div>
    <button class="btn ghost tiny" type="button" data-copy="${escapeHtml(link.short_url)}">${escapeHtml(t("copy"))}</button>`;
  box.classList.remove("hidden");
  box.querySelector("[data-copy]").addEventListener("click", (e) => copy(e.currentTarget.dataset.copy));
}

function copy(text) {
  navigator.clipboard.writeText(text)
    .then(() => toast(t("copied"), "success"))
    .catch(() => toast(t("copyFailed"), "error"));
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// ---------- List ----------
async function loadLinks() {
  const body = document.getElementById("links-body");
  try {
    const data = await api(`${API.links}?limit=100&offset=0`);
    if (!data.items.length) {
      body.innerHTML = `<tr><td colspan="6" class="empty">${escapeHtml(t("emptyLinks"))}</td></tr>`;
      return;
    }
    body.innerHTML = data.items.map(rowHtml).join("");
    bindRowActions();
  } catch (err) {
    body.innerHTML = `<tr><td colspan="6" class="empty">${escapeHtml(err.message)}</td></tr>`;
  }
}

function rowHtml(link) {
  const toggleLabel = link.is_active ? t("disable") : t("enable");
  return `
    <tr data-code="${escapeHtml(link.code)}" data-active="${link.is_active ? "1" : "0"}">
      <td><a href="${escapeHtml(link.short_url)}" target="_blank" rel="noopener" class="mono">/${escapeHtml(link.code)}</a></td>
      <td class="dest" title="${escapeHtml(link.original_url)}">${escapeHtml(link.original_url)}</td>
      <td>${link.click_count}</td>
      <td>${statusBadge(link)}</td>
      <td>${fmtDate(link.created_at)}</td>
      <td>
        <div class="row-actions">
          <button class="btn ghost tiny" type="button" data-action="stats">${escapeHtml(t("stats"))}</button>
          <button class="btn ghost tiny" type="button" data-action="copy">${escapeHtml(t("copy"))}</button>
          <button class="btn ghost tiny" type="button" data-action="toggle">${escapeHtml(toggleLabel)}</button>
          <button class="btn ghost tiny danger" type="button" data-action="delete">${escapeHtml(t("delete"))}</button>
        </div>
      </td>
    </tr>`;
}

function bindRowActions() {
  document.querySelectorAll("#links-body tr").forEach((tr) => {
    const code = tr.dataset.code;
    const link = tr.querySelector("a").getAttribute("href");
    tr.querySelector('[data-action="stats"]').addEventListener("click", () => openAnalytics(code));
    tr.querySelector('[data-action="copy"]').addEventListener("click", () => copy(link));
    tr.querySelector('[data-action="toggle"]').addEventListener("click", () => toggleLink(code, tr));
    tr.querySelector('[data-action="delete"]').addEventListener("click", () => deleteLink(code));
  });
}

async function toggleLink(code, tr) {
  const isEnabling = tr.dataset.active !== "1";
  try {
    await api(isEnabling ? API.activate(code) : API.deactivate(code), { method: "PATCH" });
    toast(isEnabling ? t("linkEnabled") : t("linkDisabled"), "success");
    loadLinks();
  } catch (err) {
    toast(err.message, "error");
  }
}

async function deleteLink(code) {
  if (!confirm(t("confirmDelete", code))) return;
  try {
    await api(API.link(code), { method: "DELETE" });
    toast(t("linkDeleted"), "success");
    if (activeCode === code) closeAnalytics();
    loadLinks();
  } catch (err) {
    toast(err.message, "error");
  }
}

// ---------- Analytics ----------
async function openAnalytics(code) {
  activeCode = code;
  document.getElementById("analytics").classList.remove("hidden");
  document.getElementById("analytics-code").textContent = `/${code}`;
  document.getElementById("analytics").scrollIntoView({ behavior: "smooth" });
  await loadAnalytics(code);
}

function closeAnalytics() {
  activeCode = null;
  document.getElementById("analytics").classList.add("hidden");
}
document.getElementById("close-analytics").addEventListener("click", closeAnalytics);

async function loadAnalytics(code) {
  try {
    const data = await api(API.analytics(code));
    document.getElementById("stat-total").textContent = data.total_clicks;
    document.getElementById("stat-unique").textContent = data.unique_visitors;

    const tick = cssVar("--text-muted");
    const grid = cssVar("--border");
    Chart.defaults.color = tick;
    Chart.defaults.borderColor = grid;

    renderLine("chart-timeseries", data.timeseries.map((p) => p.bucket), data.timeseries.map((p) => p.clicks));
    renderBar("chart-referrers", data.top_referrers);
    renderDoughnut("chart-devices", data.devices);
    renderBar("chart-countries", data.countries);
    renderDoughnut("chart-browsers", data.browsers);
  } catch (err) {
    toast(err.message, "error");
  }
}

function destroy(id) { if (charts[id]) { charts[id].destroy(); delete charts[id]; } }

function renderLine(id, labels, values) {
  destroy(id);
  const ctx = document.getElementById(id);
  charts[id] = new Chart(ctx, {
    type: "line",
    data: { labels, datasets: [{ label: t("chartClicksLabel"), data: values, borderColor: "#5b8cff", backgroundColor: "rgba(91,140,255,0.15)", fill: true, tension: 0.35, pointRadius: 3 }] },
    options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } },
  });
}

function renderBar(id, items) {
  destroy(id);
  const ctx = document.getElementById(id);
  charts[id] = new Chart(ctx, {
    type: "bar",
    data: { labels: items.map((i) => i.label), datasets: [{ data: items.map((i) => i.count), backgroundColor: palette(items.length), borderRadius: 6 }] },
    options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } },
  });
}

function renderDoughnut(id, items) {
  destroy(id);
  const ctx = document.getElementById(id);
  charts[id] = new Chart(ctx, {
    type: "doughnut",
    data: { labels: items.map((i) => i.label), datasets: [{ data: items.map((i) => i.count), backgroundColor: palette(items.length), borderWidth: 0 }] },
    options: { responsive: true, plugins: { legend: { position: "bottom", labels: { boxWidth: 12, padding: 12 } } }, cutout: "60%" },
  });
}

// ---------- Init ----------
applyLanguage(getStoredLang());
document.getElementById("refresh").addEventListener("click", loadLinks);
loadLinks();
