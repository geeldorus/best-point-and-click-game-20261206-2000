// ui.js — DOM interface around the painted scene: dialogue box with choices,
// satchel inventory, journal with quest log and achievements, harbor map.

import { ACHIEVEMENTS, CHAPTERS, ITEMS, QUESTS, ROOMS } from "./story-data.js";
import { state, flag, lanternsLit } from "./state.js";
import { drawItemIcon } from "./art-items.js";
import { currentQuest } from "./engine.js";

const el = (id) => document.getElementById(id);
let toastTimer = null;

export function showDialogue(speaker, mood, text, choices) {
  el("speaker-name").textContent = speaker;
  el("speaker-mood").textContent = mood;
  el("dialogue-text").textContent = text;
  const row = el("choice-row");
  row.innerHTML = "";
  for (const choice of choices || []) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = choice.label;
    btn.addEventListener("click", () => { row.innerHTML = ""; choice.run(); });
    row.appendChild(btn);
  }
}

export function showToast(text) {
  const toast = el("toast");
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
}

export function renderRoomBanner() {
  const room = ROOMS[state.room];
  el("room-name").textContent = room.name;
  el("room-mood").textContent = room.mood;
  el("lamp-pier").className = "lamp-dot" + (flag("lampPier") ? " lit" : "");
  el("lamp-boat").className = "lamp-dot" + (flag("lampBoat") ? " lit" : "");
  el("lamp-belfry").className = "lamp-dot" + (flag("lampBelfry") ? " lit" : "");
  el("lamp-label").textContent = `${lanternsLit()} / 3 lanterns`;
}

export function renderInventory(onItemClick, onItemExamine) {
  const box = el("inventory");
  box.innerHTML = "";
  el("selected-label").textContent = state.selected
    ? `using: ${ITEMS[state.selected].name} — click a hotspot or another object`
    : "nothing selected";
  if (!state.inventory.length) {
    const empty = document.createElement("div");
    empty.className = "empty-satchel";
    empty.textContent = "The satchel is empty. The harbor will fix that.";
    box.appendChild(empty);
    return;
  }
  for (const item of state.inventory) {
    const slot = document.createElement("div");
    slot.className = "item-slot" + (state.selected === item ? " selected" : "");
    slot.title = `${ITEMS[item].name} — click to select, right-click to examine`;
    const icon = document.createElement("canvas");
    icon.width = 44; icon.height = 44;
    drawItemIcon(icon.getContext("2d"), item);
    const name = document.createElement("div");
    name.className = "item-name";
    name.textContent = ITEMS[item].name;
    slot.append(icon, name);
    slot.addEventListener("click", () => onItemClick(item));
    slot.addEventListener("contextmenu", (ev) => { ev.preventDefault(); onItemExamine(item); });
    box.appendChild(slot);
  }
}

export function renderJournal() {
  const quest = currentQuest();
  el("quest-now").innerHTML = quest
    ? `<b>Now:</b> ${quest.text}`
    : "<b>Now:</b> Dawn is back. Wander the harbor, keeper.";
  const list = el("quest-list");
  list.innerHTML = "";
  for (const q of QUESTS) {
    const li = document.createElement("li");
    li.textContent = q.text;
    if (flag(q.flag)) li.className = "done";
    list.appendChild(li);
  }
  const notes = el("note-list");
  notes.innerHTML = "";
  const shown = state.notes.length ? state.notes : ["No notes yet. The harbor is keeping secrets."];
  for (const note of shown) {
    const li = document.createElement("li");
    li.textContent = note;
    notes.appendChild(li);
  }
  el("ach-count").textContent = `(${state.achievements.length}/${ACHIEVEMENTS.length})`;
  const ach = el("ach-list");
  ach.innerHTML = "";
  for (const a of ACHIEVEMENTS) {
    const li = document.createElement("li");
    const got = state.achievements.includes(a.id);
    li.textContent = got ? a.name : `${a.name} — ${a.hint}`;
    if (got) li.className = "got";
    ach.appendChild(li);
  }
}

export function renderMap(onTravel, onChapter) {
  const rooms = el("map-rooms");
  rooms.innerHTML = "";
  for (const [id, room] of Object.entries(ROOMS)) {
    const btn = document.createElement("button");
    btn.type = "button";
    const known = state.visited.includes(id);
    btn.textContent = known ? `${id === state.room ? "● " : ""}${room.name}` : "· · · undiscovered · · ·";
    btn.disabled = !known || id === state.room;
    if (id === state.room) btn.className = "here";
    btn.addEventListener("click", () => onTravel(id));
    rooms.appendChild(btn);
  }
  const chapters = el("chapter-list");
  chapters.innerHTML = "";
  for (const chapter of CHAPTERS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = chapter.name;
    btn.addEventListener("click", () => onChapter(chapter.id));
    chapters.appendChild(btn);
  }
}

export function togglePanel(id, force) {
  const panel = el(id);
  const show = force !== undefined ? force : panel.hidden;
  panel.hidden = !show;
  return show;
}

export function closePanels() {
  el("journal").hidden = true;
  el("map-panel").hidden = true;
}

const ENDINGS = {
  dawn: {
    kicker: "ENDING 1 OF 3 — THE KEEPER",
    title: "Dawn Returns",
    text: "The bell speaks, the clock answers, and the sun — late, sheepish, magnificent — climbs over Marrowlight Harbor. The tide moves. Biscuit finishes a squawk begun at 4:44. Tammas hangs up his keeper's coat for the third and final time, because Wren Hallow is keeper now.",
  },
  pearl: {
    kicker: "ENDING 2 OF 3 — THE QUIET THIEF",
    title: "A Pocketful of Dawn",
    text: "Wren walks out of the belfry with a sunrise in her satchel and never wants for anything again — except, on still mornings, a harbor that moves. Marrowlight keeps its frozen tide, its dark lanterns, and one empty pedestal. The pearl hums, warm as a held breath, forever.",
  },
  frozen: {
    kicker: "ENDING 3 OF 3 — THE STILL MORNING",
    title: "Keeper of the Frozen Tide",
    text: "Wren lets go of the rope. Some mornings are too beautiful to spend. The harbor keeps its held breath, its glass tide, its gulls mid-squawk — and Wren keeps the lanterns lit against a dawn that waits, patient as Anselm, for another keeper to ask.",
  },
};

export function showEnding(id) {
  const ending = ENDINGS[id];
  if (!ending) return;
  el("ending-kicker").textContent = ending.kicker;
  el("ending-title").textContent = ending.title;
  el("ending-text").textContent = ending.text;
  const minutes = Math.max(1, Math.round((Date.now() - state.startedAt) / 60000));
  el("ending-stats").textContent =
    `${lanternsLit()}/3 lanterns · ${state.achievements.length}/${ACHIEVEMENTS.length} achievements · ` +
    `${state.hintsUsed} hints · ${state.moves} actions · ${minutes} min in the frozen harbor`;
  el("ending-panel").hidden = false;
}

export function hideEnding() { el("ending-panel").hidden = true; }
