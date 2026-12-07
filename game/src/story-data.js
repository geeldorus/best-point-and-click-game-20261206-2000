// story-data.js — the authored world of Marrowlight Harbor: rooms, hotspots,
// items, named characters, quests and achievements. Pure data, no logic.

export const ROOMS = {
  pier: {
    name: "Lantern Pier",
    mood: "the tide is holding its breath",
    chapter: 1,
    hotspots: [
      { id: "pier-lantern", label: "Pier Lantern (dark)", x: 268, y: 64, w: 104, h: 250, walkX: 380 },
      { id: "bucket", label: "Tin Bucket", x: 428, y: 398, w: 76, h: 62, walkX: 470 },
      { id: "rope-coil", label: "Coil of Rope", x: 566, y: 428, w: 104, h: 44, walkX: 610 },
      { id: "tammas", label: "Old Tammas Rook", x: 724, y: 268, w: 84, h: 196, walkX: 690, npc: "tammas" },
      { id: "notice-board", label: "Harbor Notice Board", x: 880, y: 286, w: 112, h: 118, walkX: 920 },
      { id: "cottage-door", label: "Keeper's Cottage Door", x: 1036, y: 196, w: 118, h: 268, walkX: 1010 },
      { id: "exit-market", label: "→ Fishmarket Arcade", x: 36, y: 300, w: 150, h: 164, walkX: 130, exit: "market" },
      { id: "frozen-tide", label: "Frozen Tide", x: 120, y: 392, w: 300, h: 58, walkX: 300 },
    ],
  },
  cottage: {
    name: "Keeper's Cottage",
    mood: "soup, lamp-oil and forty years of logbooks",
    chapter: 1,
    hotspots: [
      { id: "oil-can", label: "Oil Can", x: 470, y: 322, w: 74, h: 66, walkX: 500 },
      { id: "matches", label: "Phosphor Matches", x: 648, y: 238, w: 84, h: 54, walkX: 680 },
      { id: "tide-chart", label: "Tide Chart", x: 806, y: 150, w: 150, h: 118, walkX: 870 },
      { id: "sailcloth", label: "Folded Sailcloth (loft)", x: 196, y: 128, w: 150, h: 74, walkX: 280 },
      { id: "logbook", label: "Keeper's Logbook", x: 560, y: 392, w: 110, h: 52, walkX: 600 },
      { id: "fireplace", label: "Fireplace", x: 92, y: 300, w: 170, h: 164, walkX: 300 },
      { id: "miso", label: "Miso the Cat", x: 1010, y: 414, w: 96, h: 56, walkX: 980, npc: "miso" },
      { id: "exit-pier", label: "→ Lantern Pier", x: 1140, y: 250, w: 118, h: 214, walkX: 1120, exit: "pier" },
    ],
  },
  market: {
    name: "Fishmarket Arcade",
    mood: "frozen fountains and yesterday's prices",
    chapter: 2,
    hotspots: [
      { id: "odile", label: "Madame Odile Fenn", x: 586, y: 252, w: 88, h: 212, walkX: 545, npc: "odile" },
      { id: "sardine-crate", label: "Crate of Dried Sardines", x: 690, y: 384, w: 150, h: 76, walkX: 720 },
      { id: "fountain", label: "Frozen Fountain", x: 250, y: 300, w: 190, h: 164, walkX: 380 },
      { id: "price-board", label: "Price Board", x: 902, y: 210, w: 128, h: 150, walkX: 930 },
      { id: "exit-roost", label: "↑ Gull Roost Stairs", x: 1080, y: 250, w: 160, h: 214, walkX: 1080, exit: "roost" },
      { id: "exit-boathouse", label: "→ Smuggler's Boathouse", x: 30, y: 330, w: 170, h: 134, walkX: 170, exit: "boathouse" },
      { id: "exit-pier2", label: "→ Lantern Pier", x: 470, y: 452, w: 200, h: 52, walkX: 560, exit: "pier" },
    ],
  },
  roost: {
    name: "Gull Roost Rooftops",
    mood: "a parliament of gulls, adjourned mid-squawk",
    chapter: 2,
    hotspots: [
      { id: "biscuit", label: "Biscuit the Gull", x: 760, y: 196, w: 120, h: 96, walkX: 720, npc: "biscuit" },
      { id: "nest", label: "Biscuit's Nest of Shinies", x: 884, y: 300, w: 150, h: 76, walkX: 880 },
      { id: "weather-vane", label: "Weather Vane", x: 330, y: 110, w: 110, h: 150, walkX: 400 },
      { id: "clothesline", label: "Frozen Laundry Line", x: 90, y: 240, w: 260, h: 110, walkX: 260 },
      { id: "chimney", label: "Warm Chimney", x: 1030, y: 270, w: 120, h: 194, walkX: 1010 },
      { id: "exit-market2", label: "↓ Fishmarket Arcade", x: 520, y: 440, w: 220, h: 56, walkX: 620, exit: "market" },
    ],
  },
  tidepool: {
    name: "Tidepool Observatory",
    mood: "stars in the rock pools, fish in the sky's mirror",
    chapter: 3,
    hotspots: [
      { id: "telescope", label: "Brass Telescope", x: 850, y: 190, w: 190, h: 190, walkX: 840 },
      { id: "moonpetal", label: "Moonpetal Flowers", x: 180, y: 386, w: 180, h: 84, walkX: 300 },
      { id: "tide-gate", label: "Rusted Tide-Gate Wheel", x: 480, y: 270, w: 170, h: 194, walkX: 560 },
      { id: "star-pool", label: "Star Pool", x: 700, y: 420, w: 220, h: 62, walkX: 760 },
      { id: "salt-rocks", label: "Salt-Crusted Rocks", x: 96, y: 300, w: 130, h: 96, walkX: 240 },
      { id: "exit-chapel", label: "→ Salt Chapel", x: 1090, y: 300, w: 160, h: 164, walkX: 1080, exit: "chapel" },
      { id: "exit-pier3", label: "→ Lantern Pier", x: 30, y: 420, w: 150, h: 60, walkX: 170, exit: "pier" },
    ],
  },
  chapel: {
    name: "Salt Chapel",
    mood: "candle-smoke, brine and patient stone",
    chapter: 3,
    hotspots: [
      { id: "anselm", label: "Brother Anselm", x: 760, y: 248, w: 88, h: 216, walkX: 720, npc: "anselm" },
      { id: "altar", label: "Altar of the First Light", x: 470, y: 300, w: 240, h: 164, walkX: 560 },
      { id: "stained-glass", label: "Dawn Window", x: 520, y: 60, w: 200, h: 220, walkX: 600 },
      { id: "offering-bowl", label: "Offering Bowl", x: 330, y: 390, w: 110, h: 60, walkX: 400 },
      { id: "candle-rack", label: "Candle Rack", x: 140, y: 310, w: 150, h: 154, walkX: 300 },
      { id: "exit-gearhall", label: "→ Clocktower Gear Hall", x: 1040, y: 280, w: 210, h: 184, walkX: 1030, exit: "gearhall" },
      { id: "exit-tidepool", label: "→ Tidepool Observatory", x: 24, y: 430, w: 210, h: 56, walkX: 220, exit: "tidepool" },
    ],
  },
  boathouse: {
    name: "Smuggler's Boathouse",
    mood: "tar, rope and things not on any manifest",
    chapter: 3,
    hotspots: [
      { id: "sella", label: "Captain Sella Brine", x: 430, y: 248, w: 88, h: 216, walkX: 395, npc: "sella" },
      { id: "boat-lantern", label: "Boathouse Lantern (dark)", x: 150, y: 120, w: 100, h: 250, walkX: 280 },
      { id: "half-boat", label: "The Half-Mended Boat", x: 560, y: 300, w: 430, h: 164, walkX: 700 },
      { id: "workbench", label: "Workbench", x: 1010, y: 350, w: 190, h: 114, walkX: 1000 },
      { id: "manifest", label: "Chalk Manifest", x: 260, y: 170, w: 130, h: 110, walkX: 330 },
      { id: "exit-market3", label: "→ Fishmarket Arcade", x: 24, y: 430, w: 200, h: 56, walkX: 210, exit: "market" },
    ],
  },
  gearhall: {
    name: "Clocktower Gear Hall",
    mood: "the whole town's heartbeat, missing a beat",
    chapter: 4,
    hotspots: [
      { id: "mira", label: "Mira Venn, Clockwright", x: 300, y: 252, w: 88, h: 212, walkX: 270, npc: "mira" },
      { id: "dawn-clock", label: "The Dawn Clock", x: 520, y: 40, w: 300, h: 300, walkX: 640 },
      { id: "gear-socket", label: "Gear Socket", x: 880, y: 300, w: 150, h: 150, walkX: 870 },
      { id: "crank-slot", label: "Winding Crank Slot", x: 1040, y: 330, w: 120, h: 120, walkX: 1030 },
      { id: "toolbox", label: "Mira's Toolbox", x: 150, y: 400, w: 140, h: 64, walkX: 260 },
      { id: "exit-belfry", label: "↑ Dawn Belfry Stairs", x: 1120, y: 180, w: 140, h: 284, walkX: 1110, exit: "belfry" },
      { id: "exit-chapel2", label: "→ Salt Chapel", x: 24, y: 430, w: 180, h: 56, walkX: 190, exit: "chapel" },
    ],
  },
  belfry: {
    name: "Dawn Belfry",
    mood: "above the frozen harbor, the sky is listening",
    chapter: 4,
    hotspots: [
      { id: "belfry-lantern", label: "Belfry Lantern (dark)", x: 170, y: 110, w: 110, h: 270, walkX: 320 },
      { id: "dawn-bell", label: "The Dawn Bell", x: 520, y: 70, w: 260, h: 260, walkX: 640 },
      { id: "dawn-pearl", label: "The Dawn Pearl", x: 880, y: 330, w: 110, h: 90, walkX: 870 },
      { id: "bell-rope", label: "Bell Rope", x: 770, y: 220, w: 60, h: 244, walkX: 760 },
      { id: "harbor-view", label: "View of Marrowlight Harbor", x: 980, y: 120, w: 270, h: 200, walkX: 1000 },
      { id: "exit-gearhall2", label: "↓ Clocktower Gear Hall", x: 30, y: 430, w: 230, h: 56, walkX: 240, exit: "gearhall" },
    ],
  },
};

export const ITEMS = {
  "brass-key": { name: "Brass Key", desc: "Warm from the bucket's shadow. Teeth like a tiny skyline. It opens the keeper's cottage." },
  "rope-coil": { name: "Coil of Rope", desc: "Good tarred rope, smelling of rain. Sella could rig a sail with this." },
  "oil-can": { name: "Oil Can", desc: "Lamp oil, half full, sloshing like a small sea. Enough for three lanterns if I'm careful." },
  "phosphor-matches": { name: "Phosphor Matches", desc: "They strike green, then gold. Tammas says they remember the sun." },
  "tide-chart": { name: "Tide Chart", desc: "Every tide of Marrowlight Harbor, inked by hand. Today's tide is drawn as a question mark." },
  "marked-chart": { name: "Marked Tide Chart", desc: "Through Odile's lens, a second ink appears: a path to the Tidepool Observatory, and a star to steer by." },
  "sailcloth": { name: "Folded Sailcloth", desc: "Heavy canvas, patched with a star. A boat could wear this proudly." },
  "mended-sail": { name: "Mended Sail Bundle", desc: "Sailcloth lashed with good rope. Sella's boat is one favour from floating." },
  "dried-sardines": { name: "Dried Sardines", desc: "Odile's finest. Currency, if you're a gull." },
  "silver-thimble": { name: "Silver Thimble", desc: "Odile's mother's thimble, stolen by Biscuit, reclaimed by diplomacy." },
  "glass-lens": { name: "Glass Lens", desc: "Ground from harbor glass. It shows the ink beneath the ink." },
  "moonpetal": { name: "Moonpetal", desc: "It only opens when the tide stops. It is, regrettably, wide open." },
  "salt-crystals": { name: "Salt Crystals", desc: "Harbor salt, gathered from the observatory rocks. Anselm trades in such things." },
  "beeswax-candle": { name: "Beeswax Candle", desc: "Anselm's chapel candle. It smells of honey and patience." },
  "lit-candle": { name: "Lit Candle", desc: "A small, brave flame. It can coax a lantern wick awake." },
  "copper-gear": { name: "Copper Gear", desc: "Freed from the tide-gate. Nineteen teeth — Mira counted them in her sleep, probably." },
  "crank-handle": { name: "Crank Handle", desc: "Sella kept it as a 'souvenir'. It winds the Dawn Clock." },
  "wick-trimmer": { name: "Wick Trimmer", desc: "Tammas's own trimmer. A lantern lit with a ragged wick smokes; a trimmed one sings." },
};

export const CHARACTERS = {
  wren: { name: "Wren Hallow", role: "lantern keeper's apprentice" },
  tammas: { name: "Old Tammas Rook", role: "keeper of the pier lantern, retired twice" },
  odile: { name: "Madame Odile Fenn", role: "fishmonger, creditor, undefeated" },
  biscuit: { name: "Biscuit the Gull", role: "thief, landlord of the rooftops" },
  anselm: { name: "Brother Anselm", role: "keeper of the Salt Chapel" },
  sella: { name: "Captain Sella Brine", role: "smuggler, retired-ish" },
  mira: { name: "Mira Venn", role: "clockwright of the Dawn Clock" },
  miso: { name: "Miso the Cat", role: "supervisor of the cottage" },
};

export const QUESTS = [
  { id: "q-key", text: "Find a way into the keeper's cottage", flag: "cottageOpen" },
  { id: "q-kit", text: "Gather the keeper's kit: oil, matches, tide chart", flag: "hasKit" },
  { id: "q-thimble", text: "Recover Madame Odile's silver thimble from Biscuit", flag: "thimbleReturned" },
  { id: "q-lens", text: "Read the chart's hidden ink and find the observatory", flag: "observatoryKnown" },
  { id: "q-gear", text: "Free a copper gear for Mira's Dawn Clock", flag: "gearInstalled" },
  { id: "q-crank", text: "Earn Captain Sella's crank handle", flag: "hasCrank" },
  { id: "q-lanterns", text: "Relight the three harbor lanterns", flag: "allLanterns" },
  { id: "q-dawn", text: "Wind the Dawn Clock and ring in the morning", flag: "dawnRung" },
];

export const ACHIEVEMENTS = [
  { id: "first-key", name: "Under the Bucket", hint: "Find the brass key" },
  { id: "cat-friend", name: "Supervisor Approved", hint: "Pet Miso the cat" },
  { id: "gull-diplomat", name: "Gull Diplomat", hint: "Trade with Biscuit fairly" },
  { id: "hidden-ink", name: "Ink Beneath Ink", hint: "Read the chart through the lens" },
  { id: "first-light", name: "First Light", hint: "Relight any harbor lantern" },
  { id: "sail-mender", name: "Sail Mender", hint: "Combine rope and sailcloth" },
  { id: "gear-freed", name: "Nineteen Teeth", hint: "Free the copper gear" },
  { id: "chapel-trade", name: "Salt and Honey", hint: "Trade with Brother Anselm" },
  { id: "clock-wound", name: "Heartbeat Restored", hint: "Wind the Dawn Clock" },
  { id: "all-lanterns", name: "Three Flames", hint: "Relight all three lanterns" },
  { id: "hintless", name: "No Hints Needed", hint: "Finish without asking for a hint" },
  { id: "dawn-keeper", name: "Dawn Keeper", hint: "Ring the Dawn Bell" },
];

export const CHAPTERS = [
  { id: 1, name: "Chapter 1 — The Frozen Tide", room: "pier", kit: [], flags: {} },
  { id: 2, name: "Chapter 2 — The Gull's Price", room: "market",
    kit: ["brass-key", "oil-can", "phosphor-matches", "tide-chart"],
    flags: { cottageOpen: true, hasKit: true, tookOil: true, tookMatches: true, tookChart: true } },
  { id: 3, name: "Chapter 3 — Ink Beneath Ink", room: "tidepool",
    kit: ["oil-can", "phosphor-matches", "marked-chart", "glass-lens", "rope-coil", "sailcloth"],
    flags: { cottageOpen: true, hasKit: true, thimbleReturned: true, observatoryKnown: true, tookOil: true, tookMatches: true, tookChart: true, tookRope: true, tookSail: true } },
  { id: 4, name: "Chapter 4 — The Dawn Bell", room: "gearhall",
    kit: ["oil-can", "phosphor-matches", "glass-lens", "copper-gear", "crank-handle", "wick-trimmer", "lit-candle"],
    flags: { cottageOpen: true, hasKit: true, thimbleReturned: true, observatoryKnown: true, hasCrank: true, lampPier: true, lampBoat: true, tookOil: true, tookMatches: true, tookChart: true } },
];

export const COMBINES = {
  "rope-coil+sailcloth": {
    result: "mended-sail", consumeBoth: true,
    line: "Rope through every eyelet, knots Tammas would approve of. One mended sail bundle.",
    achievement: "sail-mender",
  },
  "beeswax-candle+phosphor-matches": {
    result: "lit-candle", consume: ["beeswax-candle"],
    line: "Green spark, gold flame. Anselm's candle wakes up brave.",
  },
  "glass-lens+tide-chart": {
    result: "marked-chart", consume: ["tide-chart"],
    line: "Through the lens the chart blooms with second ink: a path east to the Tidepool Observatory, marked with a star.",
    flag: "observatoryKnown", achievement: "hidden-ink",
  },
  "oil-can+phosphor-matches": {
    line: "Oil and open flame, in my satchel, on purpose? No. The lanterns get those, one at a time.",
  },
  "dried-sardines+silver-thimble": {
    line: "A sardine in a thimble is a hat, not a meal. Biscuit would still steal it.",
  },
};
