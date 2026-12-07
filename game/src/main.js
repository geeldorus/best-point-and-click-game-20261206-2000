// main.js — boot, canvas loop, mouse and keyboard, walking, room travel,
// menu, save/continue, and the staged scenes used for screenshots.

import { ROOMS } from "./story-data.js";
import {
  state, resetState, startChapter, saveGame, loadGame, hasSave,
  clearSave, visitRoom, setFlag, give, addNote,
} from "./state.js";
import { paintRoom, drawHotspotMarkers } from "./art-rooms.js";
import { drawWren, drawNPC, drawBiscuit, drawMiso } from "./art-characters.js";
import { hooks, interact, combineItems, examineItem, nextHint, moodOf, wrenSay } from "./engine.js";
import {
  showDialogue, showToast, renderRoomBanner, renderInventory,
  renderJournal, renderMap, togglePanel, closePanels, showEnding, hideEnding,
} from "./ui.js";
import { sfx, setSoundEnabled } from "./audio.js";

const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const hoverLabel = document.getElementById("hover-label");
const params = new URLSearchParams(location.search);
const shotMode = params.get("shot");

let hoverSpot = null;
let pendingSpot = null;
let menuOpen = true;
let frameCount = 0;

const NPC_SPOTS = {
  pier: [["tammas", 766, 470]],
  cottage: [["miso", 1058, 452]],
  market: [["odile", 630, 464]],
  roost: [["biscuit", 820, 292]],
  tidepool: [],
  chapel: [["anselm", 804, 464]],
  boathouse: [["sella", 474, 464]],
  gearhall: [["mira", 344, 464]],
  belfry: [],
};

function refresh() {
  renderRoomBanner();
  renderInventory(onItemClick, examineItem);
  renderJournal();
  renderMap(travel, replayChapter);
  document.querySelectorAll(".verb").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.verb === state.verb);
  });
  if (!shotMode) saveGame();
}

function onItemClick(item) {
  sfx.click();
  if (state.selected && state.selected !== item) {
    const first = state.selected;
    state.selected = null;
    combineItems(first, item);
    refresh();
    return;
  }
  state.selected = state.selected === item ? null : item;
  if (state.selected) examineItem(item);
  refresh();
}

function travel(roomId) {
  if (roomId === "belfry" && !state.flags.clockWound && !shotMode) {
    wrenSay("The belfry stairs stay shut until the Dawn Clock is wound. Mira's house, Mira's rules.");
    sfx.denied();
    return;
  }
  state.room = roomId;
  visitRoom(roomId);
  state.wrenX = 520; state.wrenTargetX = 520;
  pendingSpot = null;
  closePanels();
  sfx.step();
  refresh();
}

function replayChapter(chapterId) {
  startChapter(chapterId);
  menuOpen = false;
  document.getElementById("menu-panel").hidden = true;
  hideEnding();
  closePanels();
  wrenSay("Chapter replay — starting kit in the satchel, harbor as it was. The saved game waits apart.");
  refresh();
}

hooks.say = showDialogue;
hooks.toast = showToast;
hooks.refresh = refresh;
hooks.ending = (id) => { showEnding(id); refresh(); };
hooks.travel = travel;

/* ---------------- walking + clicking ---------------- */

function canvasPoint(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - rect.left) * (1280 / rect.width),
    y: (ev.clientY - rect.top) * (520 / rect.height),
    px: ev.clientX - rect.left,
    py: ev.clientY - rect.top,
  };
}

function spotAt(x, y) {
  const spots = ROOMS[state.room].hotspots;
  for (let i = spots.length - 1; i >= 0; i--) {
    const s = spots[i];
    if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return s;
  }
  return null;
}

canvas.addEventListener("mousemove", (ev) => {
  const p = canvasPoint(ev);
  hoverSpot = spotAt(p.x, p.y);
  if (hoverSpot && !menuOpen) {
    hoverLabel.hidden = false;
    hoverLabel.textContent = state.selected
      ? `Use ${state.selected.replaceAll("-", " ")} on ${hoverSpot.label}`
      : `${state.verb === "look" ? "Look at" : state.verb === "talk" ? "Talk to" : state.verb === "take" ? "Take" : "Use"}: ${hoverSpot.label}`;
    hoverLabel.style.left = p.px + "px";
    hoverLabel.style.top = p.py + "px";
    canvas.style.cursor = "pointer";
  } else {
    hoverLabel.hidden = true;
    canvas.style.cursor = "crosshair";
  }
});
canvas.addEventListener("mouseleave", () => { hoverLabel.hidden = true; hoverSpot = null; });

canvas.addEventListener("click", (ev) => {
  if (menuOpen) return;
  const p = canvasPoint(ev);
  const spot = spotAt(p.x, p.y);
  if (spot) {
    pendingSpot = spot;
    state.wrenTargetX = Math.max(70, Math.min(1210, spot.walkX));
    state.wrenFacing = state.wrenTargetX >= state.wrenX ? 1 : -1;
    if (Math.abs(state.wrenTargetX - state.wrenX) < 14) arriveAtSpot();
  } else {
    pendingSpot = null;
    state.wrenTargetX = Math.max(70, Math.min(1210, p.x));
    state.wrenFacing = state.wrenTargetX >= state.wrenX ? 1 : -1;
  }
});

function arriveAtSpot() {
  if (!pendingSpot) return;
  const spot = pendingSpot;
  pendingSpot = null;
  const verb = spot.npc && state.verb === "use" && !state.selected ? "talk" : state.verb;
  interact(spot, verb, state.selected);
  if (state.selected && !state.inventory.includes(state.selected)) state.selected = null;
  refresh();
}

/* ---------------- render loop ---------------- */

function draw(t) {
  paintRoom(ctx, state.room, state, t);
  const walking = Math.abs(state.wrenTargetX - state.wrenX) > 4;
  if (walking) {
    const dir = Math.sign(state.wrenTargetX - state.wrenX);
    state.wrenX += dir * 5.2;
    state.wrenFacing = dir;
    if (Math.abs(state.wrenTargetX - state.wrenX) <= 5.2) {
      state.wrenX = state.wrenTargetX;
      arriveAtSpot();
    }
  }
  for (const [id, x, y] of NPC_SPOTS[state.room] || []) {
    if (id === "biscuit") drawBiscuit(ctx, x, y, t, moodOf("biscuit"));
    else if (id === "miso") drawMiso(ctx, x, y, t);
    else drawNPC(ctx, id, x, y, t, moodOf(id));
  }
  drawWren(ctx, state.wrenX, 470, t, walking, state.wrenFacing);
  drawHotspotMarkers(ctx, ROOMS[state.room], state, hoverSpot?.id, t, !!shotMode);
}

function loop(now) {
  draw(now / 1000);
  frameCount++;
  if (frameCount === 12) window.__shotReady = true;
  requestAnimationFrame(loop);
}

/* ---------------- menu, buttons, keys ---------------- */

function startNewGame() {
  const keepSound = state.sound;
  resetState();
  state.sound = keepSound;
  clearSave();
  menuOpen = false;
  document.getElementById("menu-panel").hidden = true;
  hideEnding();
  closePanels();
  addNote("4:44 — the Dawn Clock stopped, the tide froze, the lanterns died. Keeper's work.");
  wrenSay("The tide stopped at 4:44 and nobody has blinked since. Fine. I'll relight this harbor myself. Tammas first — he's by the pier lantern, pretending not to worry.");
  refresh();
}

function continueGame() {
  if (!loadGame()) { startNewGame(); return; }
  menuOpen = false;
  document.getElementById("menu-panel").hidden = true;
  hideEnding();
  wrenSay("Back to the frozen harbor. Where was I? The journal remembers, even if the tide doesn't.");
  refresh();
}

document.getElementById("btn-new").addEventListener("click", startNewGame);
document.getElementById("btn-continue").addEventListener("click", continueGame);
document.getElementById("btn-how").addEventListener("click", () => {
  const box = document.getElementById("how-box");
  box.hidden = !box.hidden;
});
document.getElementById("btn-journal").addEventListener("click", () => { renderJournal(); togglePanel("journal"); });
document.getElementById("btn-map").addEventListener("click", () => { renderMap(travel, replayChapter); togglePanel("map-panel"); });
document.getElementById("btn-hint").addEventListener("click", () => { if (!menuOpen) nextHint(); });
document.getElementById("btn-sound").addEventListener("click", (ev) => {
  state.sound = !state.sound;
  setSoundEnabled(state.sound);
  ev.target.textContent = state.sound ? "Sound: On" : "Sound: Off";
  if (state.sound) sfx.chime();
});
document.getElementById("btn-menu").addEventListener("click", () => {
  menuOpen = true;
  document.getElementById("btn-continue").disabled = !hasSave();
  document.getElementById("menu-panel").hidden = false;
});
document.getElementById("btn-ending-again").addEventListener("click", startNewGame);
document.getElementById("btn-ending-keep").addEventListener("click", () => { hideEnding(); refresh(); });
document.querySelectorAll(".panel-close").forEach((btn) => {
  btn.addEventListener("click", () => togglePanel(btn.dataset.close, false));
});
document.querySelectorAll(".verb").forEach((btn) => {
  btn.addEventListener("click", () => { state.verb = btn.dataset.verb; sfx.click(); refresh(); });
});

document.addEventListener("keydown", (ev) => {
  if (menuOpen && ev.key !== "Escape") return;
  const verbs = { 1: "look", 2: "talk", 3: "take", 4: "use" };
  if (verbs[ev.key]) { state.verb = verbs[ev.key]; refresh(); }
  else if (ev.key === "j" || ev.key === "J") { renderJournal(); togglePanel("journal"); }
  else if (ev.key === "m" || ev.key === "M") { renderMap(travel, replayChapter); togglePanel("map-panel"); }
  else if (ev.key === "h" || ev.key === "H") nextHint();
  else if (ev.key === "Escape") {
    closePanels();
    state.selected = null;
    refresh();
  }
});

/* ---------------- staged scenes for screenshots ---------------- */

function stageShot(name) {
  menuOpen = false;
  document.getElementById("menu-panel").hidden = true;
  resetState();
  const common = () => {
    setFlag("cottageOpen"); setFlag("hasKit");
    setFlag("tookKey"); setFlag("tookOil"); setFlag("tookMatches"); setFlag("tookChart");
    state.achievements = ["first-key", "cat-friend", "gull-diplomat"];
    state.notes = [
      "4:44 — the Dawn Clock stopped, the tide froze, the lanterns died.",
      "Tammas's rule: trim first, light second, brag third.",
      "Biscuit traded fairly: sardines for Odile's silver thimble.",
    ];
    state.visited = ["pier", "cottage", "market", "roost", "tidepool", "chapel", "boathouse", "gearhall"];
  };
  if (name === "cover") {
    common();
    state.room = "pier";
    state.inventory = ["brass-key", "oil-can", "phosphor-matches", "tide-chart", "rope-coil", "wick-trimmer"];
    setFlag("tookRope"); setFlag("lampPier"); setFlag("trimmerGiven");
    state.achievements.push("first-light");
    state.wrenX = 408; state.wrenTargetX = 408;
    showDialogue("Old Tammas Rook", "relieved",
      "That flame… that's my flame, trimmed proper. Two lanterns to go, keeper — and a clock to wind.",
      [{ label: "“Two lanterns to go.”", run: () => {} }]);
    document.getElementById("journal").hidden = false;
  } else if (name === "market") {
    common();
    state.room = "market";
    state.inventory = ["oil-can", "phosphor-matches", "tide-chart", "dried-sardines", "rope-coil"];
    setFlag("sardinesGiven"); setFlag("tookSardines"); setFlag("tookRope");
    state.wrenX = 470; state.wrenTargetX = 470;
    showDialogue("Madame Odile Fenn", "suspicious",
      "Sardines for diplomacy, keeper. Bring back my silver thimble from Biscuit, and my glass lens is yours.",
      [{ label: "“Where does Biscuit nest?”", run: () => {} },
       { label: "“Trade fair. Noted.”", run: () => {} }]);
  } else if (name === "gearhall") {
    common();
    state.room = "gearhall";
    state.inventory = ["oil-can", "phosphor-matches", "glass-lens", "wick-trimmer", "lit-candle"];
    setFlag("thimbleReturned"); setFlag("observatoryKnown"); setFlag("gearFreed");
    setFlag("gearInstalled"); setFlag("crankInstalled"); setFlag("hasCrank");
    setFlag("clockWound"); setFlag("lampPier"); setFlag("lampBoat");
    state.achievements.push("hidden-ink", "gear-freed", "clock-wound", "first-light");
    state.wrenX = 540; state.wrenTargetX = 540;
    showDialogue("Mira Venn, Clockwright", "proud",
      "Hear that? Tick, tock — the town's heartbeat. One lantern and the bell, Wren. I'll keep her wound.",
      [{ label: "“To the belfry, then.”", run: () => {} }]);
  } else if (name === "ending") {
    common();
    state.room = "belfry";
    state.inventory = ["oil-can", "phosphor-matches", "glass-lens", "wick-trimmer"];
    setFlag("thimbleReturned"); setFlag("observatoryKnown"); setFlag("gearInstalled");
    setFlag("crankInstalled"); setFlag("clockWound");
    setFlag("lampPier"); setFlag("lampBoat"); setFlag("lampBelfry"); setFlag("allLanterns");
    setFlag("dawnRung");
    state.achievements.push("hidden-ink", "gear-freed", "clock-wound", "first-light", "all-lanterns", "dawn-keeper", "hintless");
    state.moves = 87;
    state.wrenX = 1046; state.wrenTargetX = 1046;
    showDialogue("Wren Hallow", "determined",
      "Three flames below, a wound clock behind me — and the sun, climbing over Marrowlight Harbor.",
      []);
    showEnding("dawn");
  }
  refresh();
}

/* ---------------- boot ---------------- */

document.getElementById("btn-continue").disabled = !hasSave();
if (shotMode) stageShot(shotMode);
else refresh();
requestAnimationFrame(loop);

// Small handle for automated play-testing in a headless browser.
window.__game = {
  state,
  startNewGame,
  travel,
  interactById(id, verb = "use", item = null) {
    const spot = ROOMS[state.room].hotspots.find((s) => s.id === id);
    if (!spot) throw new Error("no hotspot " + id + " in " + state.room);
    interact(spot, verb, item);
    refresh();
    return { room: state.room, inventory: [...state.inventory], flags: { ...state.flags } };
  },
  combine(a, b) { combineItems(a, b); refresh(); },
};
