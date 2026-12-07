// state.js — game state, flags, inventory, journal notes, achievements,
// and browser saving. One object the whole game reads and writes.

import { ACHIEVEMENTS, CHAPTERS } from "./story-data.js";

const SAVE_KEY = "marrowlight-harbor-save-v1";

export function freshState() {
  return {
    room: "pier",
    inventory: [],
    selected: null,
    verb: "use",
    flags: {},
    visited: ["pier"],
    notes: [],
    achievements: [],
    hintsUsed: 0,
    moves: 0,
    startedAt: Date.now(),
    ending: null,
    sound: true,
    wrenX: 520,
    wrenTargetX: 520,
    wrenFacing: 1,
  };
}

export const state = freshState();

export function resetState() {
  Object.assign(state, freshState());
}

export function has(item) { return state.inventory.includes(item); }

export function give(item) {
  if (!has(item)) state.inventory.push(item);
}

export function take(item) {
  state.inventory = state.inventory.filter((i) => i !== item);
  if (state.selected === item) state.selected = null;
}

export function flag(name) { return !!state.flags[name]; }

export function setFlag(name, value = true) { state.flags[name] = value; }

export function lanternsLit() {
  return ["lampPier", "lampBoat", "lampBelfry"].filter((f) => flag(f)).length;
}

export function refreshDerivedFlags() {
  if (flag("tookOil") && flag("tookMatches") && flag("tookChart")) setFlag("hasKit");
  if (lanternsLit() === 3) setFlag("allLanterns");
  if (has("crank-handle")) setFlag("hasCrank");
}

export function addNote(note) {
  if (!state.notes.includes(note)) state.notes.push(note);
}

export function unlockAchievement(id) {
  if (state.achievements.includes(id)) return null;
  state.achievements.push(id);
  return ACHIEVEMENTS.find((a) => a.id === id) || null;
}

export function visitRoom(room) {
  if (!state.visited.includes(room)) state.visited.push(room);
}

export function startChapter(chapterId) {
  const chapter = CHAPTERS.find((c) => c.id === chapterId);
  if (!chapter) return;
  const keepSound = state.sound;
  resetState();
  state.sound = keepSound;
  state.room = chapter.room;
  state.inventory = [...chapter.kit];
  state.flags = { ...chapter.flags };
  state.visited = ["pier", "cottage", "market", "roost", "tidepool", "chapel", "boathouse", "gearhall", "belfry"];
  state.wrenX = 520; state.wrenTargetX = 520;
  addNote(chapter.name + " — replaying with its starting kit.");
  refreshDerivedFlags();
}

export function saveGame() {
  try {
    const { wrenTargetX, ...rest } = state;
    localStorage.setItem(SAVE_KEY, JSON.stringify(rest));
  } catch { /* saving is best-effort; the harbor forgives */ }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (!data || typeof data.room !== "string") return false;
    Object.assign(state, freshState(), data);
    state.wrenTargetX = state.wrenX;
    return true;
  } catch {
    return false;
  }
}

export function hasSave() {
  try { return !!localStorage.getItem(SAVE_KEY); } catch { return false; }
}

export function clearSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch { /* nothing to clear */ }
}
