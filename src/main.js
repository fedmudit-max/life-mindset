import "./style.css";
import { STORAGE_KEY, THEME_KEY, TABS } from "./lists.js";

const state = {
  data: {},
  tab: 0,
};

const view = document.getElementById("view");
const tabsEl = document.getElementById("tabs");
const noteEl = document.getElementById("note");
const resetBtn = document.getElementById("reset");
const themeBtn = document.getElementById("theme");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

let resetTimer = 0;

function note(text) {
  noteEl.textContent = text;
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    state.data = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    state.data = {};
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    note("Saved in this browser only.");
  } catch {
    note("Couldn’t save here. Your changes last until you close the page.");
  }
}

function items(key) {
  if (!Array.isArray(state.data[key])) state.data[key] = [];
  return state.data[key];
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function itemIndex(li) {
  return [...li.parentElement.querySelectorAll(":scope > li")].indexOf(li);
}

function appearance() {
  const explicit = localStorage.getItem(THEME_KEY);
  if (explicit === "light" || explicit === "dark") return explicit;
  return systemDark.matches ? "dark" : "light";
}

function applyTheme() {
  const explicit = localStorage.getItem(THEME_KEY);
  if (explicit === "light" || explicit === "dark") {
    document.documentElement.dataset.theme = explicit;
  } else {
    delete document.documentElement.dataset.theme;
  }
  const label = explicit === "dark" ? "Dark" : explicit === "light" ? "Light" : "System";
  themeBtn.textContent = `Theme: ${label}`;
  themeBtn.setAttribute("aria-label", `Color theme, currently ${label}. Activate to change.`);
  themeMeta.content = appearance() === "dark" ? "#172023" : "#eef1ee";
}

function cycleTheme() {
  const explicit = localStorage.getItem(THEME_KEY);
  const opposite = systemDark.matches ? "light" : "dark";
  const same = systemDark.matches ? "dark" : "light";
  if (explicit !== "light" && explicit !== "dark") {
    localStorage.setItem(THEME_KEY, opposite);
  } else if (explicit === opposite) {
    localStorage.setItem(THEME_KEY, same);
  } else {
    localStorage.removeItem(THEME_KEY);
  }
  applyTheme();
}

function renderItem(def, item) {
  const li = el("li", def.check && item.d ? "done" : "");
  if (def.check) {
    const box = el("input");
    box.type = "checkbox";
    box.checked = !!item.d;
    box.setAttribute("aria-label", `Mark “${item.t}” done`);
    li.append(box);
  }
  li.append(el("span", "", item.t));
  const remove = el("button", "x", "×");
  remove.type = "button";
  remove.setAttribute("aria-label", `Remove ${item.t}`);
  li.append(remove);
  return li;
}

function renderCard(def) {
  const card = el("section", "card");
  card.dataset.key = def.key;
  card.style.setProperty("--c", `var(${def.color})`);
  card.append(el("h2", "", def.title));
  card.append(el("p", "hint", def.hint));

  const list = el("ul");
  const rows = items(def.key).filter((item) => item && typeof item.t === "string");
  if (!rows.length) {
    list.append(el("div", "empty", "Nothing here yet. Add your first line below."));
  } else {
    rows.forEach((item) => list.append(renderItem(def, item)));
  }
  card.append(list);

  const form = el("form", "add");
  form.dataset.key = def.key;
  const input = el("input");
  input.placeholder = "Write a line…";
  input.setAttribute("aria-label", `Add to ${def.title}`);
  input.maxLength = 2000;
  input.autocomplete = "off";
  const add = el("button", "", "Add");
  add.type = "submit";
  form.append(input, add);
  card.append(form);
  return card;
}

function renderTabs() {
  tabsEl.replaceChildren();
  TABS.forEach((tab, index) => {
    const button = el("button", "", tab.name);
    button.type = "button";
    button.id = `tab-${index}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(index === state.tab));
    button.setAttribute("aria-controls", "view");
    button.tabIndex = index === state.tab ? 0 : -1;
    button.addEventListener("click", () => selectTab(index));
    tabsEl.append(button);
  });
  view.setAttribute("aria-labelledby", `tab-${state.tab}`);
}

function renderView() {
  const drafts = new Map();
  view.querySelectorAll("form.add").forEach((form) => {
    const input = form.querySelector("input");
    if (input && input.value) drafts.set(form.dataset.key, input.value);
  });

  view.replaceChildren();
  TABS[state.tab].lists.forEach((def) => view.append(renderCard(def)));

  drafts.forEach((value, key) => {
    const input = view.querySelector(`form.add[data-key="${CSS.escape(key)}"] input`);
    if (input) input.value = value;
  });
}

function selectTab(index) {
  if (index === state.tab) return;
  state.tab = index;
  renderTabs();
  renderView();
}

tabsEl.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  event.preventDefault();
  const next = event.key === "ArrowRight"
    ? (state.tab + 1) % TABS.length
    : (state.tab - 1 + TABS.length) % TABS.length;
  selectTab(next);
  document.getElementById(`tab-${next}`)?.focus();
});

function render() {
  renderTabs();
  renderView();
}

view.addEventListener("submit", (event) => {
  const form = event.target.closest("form.add");
  if (!form) return;
  event.preventDefault();
  const input = form.querySelector("input");
  const value = input.value.trim();
  if (!value) return;

  const def = TABS[state.tab].lists.find((list) => list.key === form.dataset.key);
  const rows = items(def.key);
  rows.push({ t: value });
  save();

  const list = form.parentElement.querySelector("ul");
  list.querySelector(".empty")?.remove();
  list.append(renderItem(def, rows[rows.length - 1]));
  input.value = "";
  input.focus();
});

view.addEventListener("click", (event) => {
  const remove = event.target.closest(".x");
  if (!remove || !view.contains(remove)) return;
  const li = remove.closest("li");
  const card = li.closest(".card");
  const rows = items(card.dataset.key);
  const index = itemIndex(li);
  if (index < 0) return;
  rows.splice(index, 1);
  save();
  li.remove();
  if (!rows.length) {
    card.querySelector("ul").append(el("div", "empty", "Nothing here yet. Add your first line below."));
  }
});

view.addEventListener("change", (event) => {
  const box = event.target;
  if (box.type !== "checkbox") return;
  const li = box.closest("li");
  const rows = items(li.closest(".card").dataset.key);
  const index = itemIndex(li);
  if (!rows[index]) return;
  rows[index].d = box.checked;
  li.classList.toggle("done", box.checked);
  save();
});

resetBtn.addEventListener("click", () => {
  if (resetBtn.dataset.sure) {
    clearTimeout(resetTimer);
    state.data = {};
    save();
    resetBtn.textContent = "Clear everything";
    delete resetBtn.dataset.sure;
    renderView();
    return;
  }
  resetBtn.dataset.sure = "1";
  resetBtn.textContent = "Tap again to confirm";
  clearTimeout(resetTimer);
  resetTimer = window.setTimeout(() => {
    resetBtn.textContent = "Clear everything";
    delete resetBtn.dataset.sure;
  }, 3000);
});

themeBtn.addEventListener("click", cycleTheme);
systemDark.addEventListener("change", () => {
  if (!localStorage.getItem(THEME_KEY)) applyTheme();
});

load();
applyTheme();
render();
