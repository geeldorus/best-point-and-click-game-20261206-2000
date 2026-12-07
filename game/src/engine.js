// engine.js — puzzles, dialogue trees, NPC memory, hints and endings.
// Every hotspot answers every verb with authored text; items from one room
// unlock progress in another, and people remember what Wren did for them.

import { CHARACTERS, COMBINES, ITEMS, QUESTS } from "./story-data.js";
import {
  state, has, give, take, flag, setFlag, lanternsLit,
  refreshDerivedFlags, addNote, unlockAchievement, visitRoom,
} from "./state.js";
import { sfx } from "./audio.js";

export const hooks = {
  say: () => {}, toast: () => {}, refresh: () => {},
  ending: () => {}, travel: () => {},
};

export function moodOf(id) {
  switch (id) {
    case "tammas":
      if (flag("dawnRung")) return "proud";
      if (flag("lampPier")) return "relieved";
      if (flag("hasKit")) return "hopeful";
      return "worried";
    case "odile":
      if (flag("thimbleReturned")) return "happy";
      if (flag("sardinesGiven")) return "suspicious";
      return "grumpy";
    case "biscuit":
      if (flag("tookThimble")) return "happy";
      if (has("dried-sardines")) return "suspicious";
      return "grumpy";
    case "anselm":
      if (flag("candleGiven")) return "happy";
      if (has("salt-crystals") || has("moonpetal")) return "hopeful";
      return "calm";
    case "sella":
      if (flag("sailGiven")) return "happy";
      if (has("mended-sail")) return "hopeful";
      return "suspicious";
    case "mira":
      if (flag("clockWound")) return "proud";
      if (flag("gearInstalled") && flag("crankInstalled")) return "hopeful";
      if (has("copper-gear") || has("crank-handle")) return "hopeful";
      return "worried";
    case "miso": return "calm";
    default: return "determined";
  }
}

function say(speakerId, text, choices = null) {
  const who = CHARACTERS[speakerId] || CHARACTERS.wren;
  hooks.say(who.name, speakerId === "wren" ? "determined" : moodOf(speakerId), text, choices);
}
export function wrenSay(text, choices = null) { say("wren", text, choices); }

function award(id) {
  const ach = unlockAchievement(id);
  if (ach) { hooks.toast(`★ Achievement — ${ach.name}`); sfx.achievement(); }
}

function got(item, line) {
  give(item);
  sfx.pickup();
  hooks.toast(`Satchel: ${ITEMS[item].name}`);
  if (line) wrenSay(line);
  afterChange();
}

function afterChange() {
  refreshDerivedFlags();
  hooks.refresh();
}

export function currentQuest() {
  refreshDerivedFlags();
  return QUESTS.find((q) => !flag(q.flag)) || null;
}

export function nextHint() {
  state.hintsUsed++;
  let hint;
  if (!flag("cottageOpen") && !has("brass-key"))
    hint = "Tammas hides the cottage key where only a keeper would look: under the tin bucket on the pier.";
  else if (!flag("cottageOpen"))
    hint = "The brass key opens the keeper's cottage door, on the right of the pier.";
  else if (!flag("hasKit"))
    hint = "Inside the cottage: oil can on the table, phosphor matches on the shelf, tide chart on the wall. And perhaps sailcloth from the loft.";
  else if (!flag("sardinesGiven"))
    hint = "Show the tide chart to Madame Odile in the Fishmarket. She pays in sardines — gull currency.";
  else if (!flag("tookThimble"))
    hint = "Biscuit the gull nests on the rooftops above the market. A fair trade: sardines for whatever shines in that nest.";
  else if (!flag("thimbleReturned"))
    hint = "Take the silver thimble back to Madame Odile. She keeps her bargains and her lens.";
  else if (!flag("observatoryKnown"))
    hint = "Combine the glass lens with the tide chart in your satchel. Some ink only shows through harbor glass.";
  else if (!flag("gearFreed"))
    hint = "At the Tidepool Observatory, the rusted tide-gate holds a copper gear. Rust fears lamp oil.";
  else if (!flag("sailGiven"))
    hint = "Captain Sella needs a mended sail: combine the rope coil with the sailcloth, then bring her the bundle.";
  else if (!flag("gearInstalled") || !flag("crankInstalled"))
    hint = "Mira in the Gear Hall needs the copper gear fitted and Sella's crank handle in its slot. Then wind the Dawn Clock.";
  else if (!flag("clockWound"))
    hint = "Gear and crank are in. Use the Dawn Clock — or the crank slot — and wind, Wren, wind.";
  else if (lanternsLit() < 3)
    hint = "Relight all three lanterns: pier (oil, trimmed wick, match), boathouse (a lit candle coaxes it), belfry (oil and match, focused through the lens). Anselm trades a candle for harbor salt.";
  else if (!flag("dawnRung"))
    hint = "Three flames and a wound clock. Climb to the Dawn Belfry and ring. Or… don't. The pearl is also listening.";
  else hint = "Dawn is back. The harbor is yours to wander.";
  wrenSay("Hint, then, from me to me: " + hint);
  afterChange();
}

/* ---------------- dialogue trees (NPCs remember) ---------------- */

function talkTammas() {
  if (flag("dawnRung")) {
    say("tammas", "Forty years I kept that lantern, and you lit the whole sky in one morning. Keeper, Wren. Say it back to yourself sometimes.");
    return;
  }
  if (flag("lampPier") && !flag("tammasThanked")) {
    setFlag("tammasThanked");
    say("tammas", "That flame… that's my flame, trimmed proper. You remembered the wick. The harbor remembers you now, too.", [
      { label: "“Two lanterns to go.”", run: () => wrenSay("Two lanterns to go, and a clock to wind. Keep the soup warm.") },
      { label: "“Any advice?”", run: () => say("tammas", "Sella's crank, Mira's gear, Anselm's candle. Everyone in this harbor owes everyone something. Collect kindly.") },
    ]);
    return;
  }
  if (flag("hasKit") && !has("wick-trimmer") && !flag("trimmerGiven")) {
    setFlag("trimmerGiven");
    give("wick-trimmer"); sfx.pickup();
    hooks.toast("Satchel: Wick Trimmer");
    say("tammas", "Oil, matches, chart — good. But a ragged wick smokes and dies. Take my trimmer. Trim first, light second, brag third.", [
      { label: "“Trim, light, brag. Got it.”", run: () => { addNote("Tammas's rule: trim first, light second, brag third."); afterChange(); } },
    ]);
    afterChange();
    return;
  }
  say("tammas", "Wren. The tide stopped at 4:44, the Dawn Clock ate the morning, and my knees have filed a formal complaint. The cottage key's under the bucket, same as always.", [
    { label: "“What happened to the dawn?”", run: () => say("tammas", "Clock stopped, tide froze, lanterns died — in that order, or the other. Mira swears a gear's gone from the Dawn Clock. Odile swears it's the gull. Anselm just lights candles.") },
    { label: "“How do I fix it?”", run: () => say("tammas", "Three lanterns relit, clock wound, bell rung. Keeper's work, apprentice. Start with my cottage: oil, matches, chart.") },
    { label: "“Are you alright?”", run: () => say("tammas", "I'm a lighthouse with no light, girl. Ask me again when the pier lantern burns.") },
  ]);
}

function talkOdile() {
  if (has("silver-thimble")) {
    take("silver-thimble"); setFlag("thimbleReturned");
    give("glass-lens"); sfx.chime();
    hooks.toast("Satchel: Glass Lens");
    addNote("Odile's lens shows the ink beneath the ink. Try it on the tide chart.");
    say("odile", "My mother's thimble! Biscuit lives another day. Here — my harbor-glass lens, as agreed. Read your chart through it, keeper. The second ink is the interesting one.");
    afterChange();
    return;
  }
  if (flag("thimbleReturned")) {
    say("odile", flag("lampPier")
      ? "Pier lantern's burning, I see. When the tide moves again, first catch is yours, Wren. Don't tell the others."
      : "Lens working, keeper? Chart, lens, combine. Even a gull could do it. A clever gull. Biscuit, specifically.");
    return;
  }
  if (has("tide-chart") && !flag("sardinesGiven")) {
    setFlag("sardinesGiven"); setFlag("tookSardines");
    give("dried-sardines"); sfx.pickup();
    hooks.toast("Satchel: Dried Sardines");
    addNote("Biscuit stole Odile's silver thimble. Sardines are gull currency.");
    say("odile", "That chart says today's tide is a question mark. Hmph. Fine — a deal: my dried sardines for your diplomacy. Biscuit the gull stole my silver thimble. Bring it back and my glass lens is yours.", [
      { label: "“Where does Biscuit nest?”", run: () => say("odile", "Rooftops, up the stairs. Mind the laundry. And Wren — trade fair. That gull keeps accounts.") },
    ]);
    afterChange();
    return;
  }
  say("odile", "No tide, no fish, no customers — and that thief Biscuit has my mother's silver thimble. Show me a keeper's tide chart and maybe we talk business.", [
    { label: "“What's the thimble worth?”", run: () => say("odile", "My harbor-glass lens. It reads the ink beneath the ink. Worth more than your whole satchel, probably.") },
    { label: "“Prices look frozen too.”", run: () => say("odile", "Everything's frozen, darling. Even the gull is mid-squawk. Buy something or save the world, in that order.") },
  ]);
}

function talkBiscuit() {
  if (flag("tookThimble")) {
    sfx.gull();
    say("biscuit", "Squawk. (Translation: the sardines were excellent. The thimble was tacky anyway. We are even, keeper.)");
    return;
  }
  sfx.gull();
  say("biscuit", has("dried-sardines")
    ? "Squawk?! (Translation: those are Odile's sardines. Name your price, keeper. I am a reasonable gull.)"
    : "Squawk. (Translation: this roof is mine, the shinies are mine, and you smell of lamp oil and optimism.)", [
    { label: "“Nice nest. Shiny.”", run: () => say("biscuit", "Preen. (Translation: flattery noted. Sardines would be noted harder.)") },
  ]);
}

function talkAnselm() {
  if (has("salt-crystals") && !flag("candleGiven")) {
    take("salt-crystals"); setFlag("candleGiven");
    give("beeswax-candle"); award("chapel-trade"); sfx.chime();
    hooks.toast("Satchel: Beeswax Candle");
    addNote("Anselm's candle, lit with a phosphor match, can coax the boathouse lantern awake.");
    say("anselm", "Harbor salt for chapel honey. A fair trade, Wren. Light the candle with your phosphor matches — its flame is patient, and so is a ragged wick, given company.");
    afterChange();
    return;
  }
  if (has("moonpetal") && !flag("moonpetalGiven")) {
    setFlag("moonpetalGiven"); take("moonpetal");
    say("anselm", "A moonpetal, open because the tide stopped. I'll keep it on the altar until dawn decides. You have a kind eye, keeper.");
    afterChange();
    return;
  }
  say("anselm", flag("candleGiven")
    ? "The candle burns, the salt keeps. When you ring that bell, Wren, ring it like you mean the morning."
    : "The chapel keeps one candle for every boat. Bring me harbor salt from the observatory rocks, and a beeswax candle is yours. The boathouse lantern answers to a patient flame.", [
    { label: "“Why is the dawn stuck?”", run: () => say("anselm", "Perhaps the morning is waiting to be asked properly: three flames, a wound clock, a rung bell. Or perhaps Mira dropped a gear. Faith and clockwork, Wren.") },
  ]);
}

function talkSella() {
  if (has("mended-sail") && !flag("sailGiven")) {
    take("mended-sail"); setFlag("sailGiven"); sfx.chime();
    addNote("Sella's crank handle waits on her workbench.");
    say("sella", "Well, look at that — a sail with its pride back. The Second Dawn floats again. My crank handle's on the workbench, keeper. It winds Mira's clock. Tell her Sella Brine pays her debts.");
    afterChange();
    return;
  }
  if (flag("sailGiven")) {
    say("sella", flag("lampBoat")
      ? "Boathouse lantern burning, sail mended, tide still frozen. One of those is your doing and I'm grateful for two."
      : "Crank's on the workbench, Wren. And my lantern's still dark, if your matches feel generous.");
    return;
  }
  say("sella", "Mind the manifest, keeper — everything's legal, eventually. My boat's one mended sail from floating, and I've got a crank handle Mira would marry. Rope plus sailcloth, stitched proper. That's my price.", [
    { label: "“Where's the sailcloth?”", run: () => say("sella", "Tammas keeps folded sailcloth in his cottage loft, and rope coils live on piers. Combine them in that satchel of yours.") },
    { label: "“Smuggling anything?”", run: () => say("sella", "Dawn, apparently. It's stuck in my boathouse and I can't shift it. Help a captain out.") },
  ]);
}

function talkMira() {
  if (flag("clockWound")) {
    say("mira", "Hear that? Tick, tock, tick — the town's heartbeat. Three lanterns and the bell, Wren. I'll keep her wound.");
    return;
  }
  if (has("copper-gear") && !flag("gearInstalled")) {
    take("copper-gear"); setFlag("gearInstalled"); sfx.gear();
    say("mira", "Nineteen teeth! You beautiful apprentice. That's the Dawn Clock's missing gear, fitted. Now I need Sella's crank handle in the slot, and we wind this morning back to life.");
    afterChange();
    return;
  }
  if (has("crank-handle") && !flag("crankInstalled")) {
    take("crank-handle"); setFlag("crankInstalled"); setFlag("hasCrank"); sfx.unlock();
    say("mira", "Sella actually parted with it? Miracles before dawn. Crank's seated, Wren. " +
      (flag("gearInstalled") ? "Gear's in too — wind the clock, keeper!" : "Now the copper gear: the tide-gate at the observatory is holding one hostage, rusted solid. Oil frees rust."));
    afterChange();
    return;
  }
  say("mira", "The Dawn Clock stopped at 4:44 because it's missing a copper gear — nineteen teeth — and its winding crank is Sella's 'souvenir'. Fix both, and time remembers its job.", [
    { label: "“Where's a copper gear?”", run: () => say("mira", "The rusted tide-gate at the Tidepool Observatory has one. Lamp oil on the rust, then turn. Odile's lens on Tammas's chart shows the path.") },
    { label: "“And the crank?”", run: () => say("mira", "Captain Sella Brine, boathouse. She trades in favours. A mended sail might open her heart and her workbench.") },
  ]);
}

/* ---------------- lantern lighting ---------------- */

function lightLantern(which) {
  const flagName = { pier: "lampPier", boat: "lampBoat", belfry: "lampBelfry" }[which];
  if (flag(flagName)) { wrenSay("Burning steady and proud. One flame doing its whole job."); return; }
  if (which === "boat" && has("lit-candle")) {
    take("lit-candle"); setFlag(flagName); sfx.flame(); award("first-light");
    if (lanternsLit() === 3) award("all-lanterns");
    wrenSay("Anselm's candle coaxes the boathouse wick awake — green, gold, then a proper harbor flame. Sella pretends not to smile.");
    afterChange(); return;
  }
  if (!has("oil-can")) { wrenSay("No oil, no flame. The keeper's kit is in Tammas's cottage."); sfx.denied(); return; }
  if (!has("wick-trimmer")) { wrenSay("The wick is ragged — it would smoke and die. Tammas has a trimmer, and opinions. Talk to him with the kit gathered."); sfx.denied(); return; }
  if (!has("phosphor-matches")) { wrenSay("Trimmed and oiled, but nothing to strike. Phosphor matches, cottage shelf."); sfx.denied(); return; }
  if (which === "belfry" && !has("glass-lens")) {
    wrenSay("The belfry flame needs focusing through harbor glass, or the wind up here eats it. Odile's lens, Wren.");
    sfx.denied(); return;
  }
  setFlag(flagName); sfx.flame(); award("first-light");
  if (lanternsLit() === 3) award("all-lanterns");
  const lines = {
    pier: "Trim, oil, strike — green spark, gold flame. The pier lantern burns again, and somewhere Tammas stands a little straighter.",
    boat: "Trim, oil, strike. The boathouse lantern wakes, painting Sella's boat the colour of honey.",
    belfry: "Through Odile's lens the match-flame gathers itself — and the belfry lantern catches, high above the frozen harbor. Three flames, Wren. Three.",
  };
  wrenSay(lines[which]);
  addNote(`Lantern relit: ${which}. ${lanternsLit()} of 3 burning.`);
  afterChange();
}

/* ---------------- endings ---------------- */

function triggerEnding(id) {
  state.ending = id;
  if (id === "dawn") {
    setFlag("dawnRung"); award("dawn-keeper");
    if (state.hintsUsed === 0) award("hintless");
    sfx.bell(); setTimeout(() => sfx.dawn(), 700);
  } else if (id === "pearl") {
    setFlag("pearlTaken"); sfx.chime();
  } else if (id === "frozen") {
    setFlag("frozenKept"); sfx.bell();
  }
  afterChange();
  hooks.ending(id);
}

function ringBell() {
  if (flag("dawnRung")) { wrenSay("The bell has rung, the tide is moving, and gulls are finishing their sentences. Morning, properly."); return; }
  if (!flag("clockWound")) {
    wrenSay("I pull. The bell tolls once, dull as a bucket. The Dawn Clock must be wound first — Mira, gear, crank.");
    sfx.denied(); return;
  }
  if (lanternsLit() < 3) {
    wrenSay(`The bell wants three flames to guide the dawn in. ${lanternsLit()} of 3 are burning. The harbor is not ready to be woken.`);
    sfx.denied(); return;
  }
  wrenSay("Three flames below, a wound clock behind me, the whole frozen harbor holding its breath. The rope is in my hands. What is the dawn worth, Wren?", [
    { label: "🔔 Ring in the dawn", run: () => triggerEnding("dawn") },
    { label: "❄ Keep the frozen morning", run: () => triggerEnding("frozen") },
    { label: "Not yet — keep exploring", run: () => wrenSay("Not yet. The morning can wait a little longer; it's had practice.") },
  ]);
}

/* ---------------- item use / combine ---------------- */

export function combineItems(a, b) {
  const key = [a, b].sort().join("+");
  const recipe = COMBINES[key] || COMBINES[[b, a].sort().join("+")];
  if (!recipe) {
    wrenSay(`The ${ITEMS[a].name.toLowerCase()} and the ${ITEMS[b].name.toLowerCase()} regard each other politely and do nothing.`);
    sfx.denied();
    return;
  }
  if (recipe.result) {
    if (recipe.consumeBoth) { take(a); take(b); }
    for (const item of recipe.consume || []) take(item);
    give(recipe.result);
    if (recipe.flag) {
      setFlag(recipe.flag);
      visitRoom("tidepool");
      addNote("The marked chart shows a path east: Tidepool Observatory. (Harbor Map updated.)");
    }
    if (recipe.achievement) award(recipe.achievement);
    sfx.chime();
    hooks.toast(`Satchel: ${ITEMS[recipe.result].name}`);
  }
  wrenSay(recipe.line);
  afterChange();
}

function useItemOn(item, spotId) {
  const pair = `${item}->${spotId}`;
  const handled = (() => {
    switch (pair) {
      case "brass-key->cottage-door": openCottage(); return true;
      case "tide-chart->odile": talkOdile(); return true;
      case "silver-thimble->odile": talkOdile(); return true;
      case "dried-sardines->biscuit": feedBiscuit(); return true;
      case "oil-can->tide-gate": freeGear(); return true;
      case "salt-crystals->anselm": talkAnselm(); return true;
      case "moonpetal->anselm": talkAnselm(); return true;
      case "mended-sail->sella": talkSella(); return true;
      case "copper-gear->mira": case "copper-gear->gear-socket": talkMira(); return true;
      case "crank-handle->mira": case "crank-handle->crank-slot": talkMira(); return true;
      case "oil-can->pier-lantern": case "phosphor-matches->pier-lantern": case "wick-trimmer->pier-lantern":
        lightLantern("pier"); return true;
      case "oil-can->boat-lantern": case "phosphor-matches->boat-lantern":
      case "wick-trimmer->boat-lantern": case "lit-candle->boat-lantern":
        lightLantern("boat"); return true;
      case "oil-can->belfry-lantern": case "phosphor-matches->belfry-lantern":
      case "wick-trimmer->belfry-lantern": case "glass-lens->belfry-lantern":
        lightLantern("belfry"); return true;
      case "glass-lens->telescope": lookThroughTelescope(true); return true;
      case "glass-lens->tide-chart": combineItems("glass-lens", "tide-chart"); return true;
      default: return false;
    }
  })();
  if (!handled) {
    wrenSay(`Using the ${ITEMS[item].name.toLowerCase()} here achieves nothing but confidence. ${nextStepNudge()}`);
    sfx.denied();
  }
}

function nextStepNudge() {
  const quest = currentQuest();
  return quest ? `Current business: ${quest.text.toLowerCase()}.` : "";
}

function openCottage() {
  if (flag("cottageOpen")) { hooks.travel("cottage"); return; }
  if (!has("brass-key")) {
    wrenSay("Locked, and Tammas is pretending not to watch. Keepers hide keys under buckets. It's practically maritime law.");
    sfx.denied(); return;
  }
  setFlag("cottageOpen"); sfx.unlock();
  addNote("Cottage open. Keeper's kit: oil, matches, chart — and sailcloth in the loft.");
  wrenSay("The brass key turns like it missed me. Keeper's cottage, open. Oil, matches, chart — and whatever else Tammas hoards.");
  afterChange();
  hooks.travel("cottage");
}

function feedBiscuit() {
  if (flag("tookThimble")) { talkBiscuit(); return; }
  if (!has("dried-sardines")) { talkBiscuit(); return; }
  take("dried-sardines"); setFlag("tookThimble");
  give("silver-thimble"); award("gull-diplomat"); sfx.gull();
  hooks.toast("Satchel: Silver Thimble");
  addNote("Biscuit traded fairly: sardines for Odile's silver thimble.");
  say("biscuit", "Squawk! (Translation: a fair trade, keeper. The shiny thimble is yours. Tell Odile the roof sends its regards.)");
  afterChange();
}

function freeGear() {
  if (flag("gearFreed")) { wrenSay("The tide-gate turns freely now, oiled and smug. The copper gear is already mine."); return; }
  if (!has("oil-can")) {
    wrenSay("Rusted solid. The copper gear in its heart needs lamp oil before it will even discuss leaving.");
    sfx.denied(); return;
  }
  setFlag("gearFreed"); give("copper-gear"); award("gear-freed"); sfx.gear();
  hooks.toast("Satchel: Copper Gear");
  addNote("Copper gear freed from the tide-gate. Mira counts nineteen teeth.");
  wrenSay("Oil on rust, patience on the wheel — and the tide-gate sighs open. One copper gear, nineteen teeth, for Mira's Dawn Clock.");
  afterChange();
}

function lookThroughTelescope(withLens) {
  if (withLens || has("glass-lens")) {
    addNote("Through the telescope: a star that is not on any chart, winking at 4:44.");
    wrenSay("Through Odile's lens the telescope finds a star no chart admits to — winking, patient, exactly where the dawn should be. It's waiting for the bell, I think.");
  } else {
    wrenSay("The telescope shows a beautiful blur. A glass lens would sharpen the sky's handwriting.");
  }
  afterChange();
}

/* ---------------- look text for every hotspot ---------------- */

const LOOKS = {
  "pier-lantern": () => flag("lampPier")
    ? "My flame, trimmed proper. Tammas would pretend it's adequate and mean it's perfect."
    : "The pier lantern, dark since 4:44. Trim the wick, oil the reservoir, strike a phosphor match. Keeper's work.",
  "bucket": () => flag("tookKey")
    ? "An honest bucket. It kept the key and its dignity."
    : "A tin bucket, upside down, suspiciously keeper-shaped. Something glints beneath it.",
  "rope-coil": () => flag("tookRope") ? "Pier planks, rope-shaped memory." : "Good tarred rope. Sella could rig a sail with this — with sailcloth, combined proper.",
  "tammas": () => "Old Tammas Rook: forty years a keeper, twice retired, currently a lighthouse with no light. He believes in me loudly and worries quietly.",
  "notice-board": () => "TIDE: stopped. LANTERNS: out. DAWN: pending. Someone has added, in pencil: 'ask Wren.'",
  "cottage-door": () => flag("cottageOpen") ? "The keeper's cottage. Soup, lamp-oil and forty years of logbooks." : "Locked. The key is under the bucket. It is always under the bucket.",
  "frozen-tide": () => flag("dawnRung") ? "The tide moves again, apologising to every boat personally." : "The tide, frozen mid-sigh. Fish hang in it like punctuation. A gull is stuck mid-squawk above the boats.",
  "oil-can": () => flag("tookOil") ? "A ring of oil on the table, shaped like a small moon." : "Lamp oil, half full. Enough for three lanterns, if I'm careful and Tammas isn't watching.",
  "matches": () => flag("tookMatches") ? "Jar lids and good intentions." : "Phosphor matches: they strike green, then gold. Tammas says they remember the sun.",
  "tide-chart": () => "Every tide of Marrowlight Harbor, inked by hand. Today's is a question mark. Through a harbor-glass lens, there might be second ink.",
  "sailcloth": () => flag("tookSail") ? "Loft dust and a star-shaped patch of sunlight." : "Folded sailcloth, patched with a star. Sella's boat would wear this proudly — with rope, combined.",
  "logbook": () => "Last entry, Tammas's hand: '4:44. Clock stopped. Tide stopped. Wren will know what to do. She always does, eventually, loudly.'",
  "fireplace": () => "A fire that refused to freeze. The cottage believes in mornings.",
  "miso": () => "Miso, supervisor of the cottage, asleep on duty. The harbor's only unbothered soul.",
  "odile": () => "Madame Odile Fenn: fishmonger, creditor, undefeated. Her ledger has a column for favours and it is not empty.",
  "sardine-crate": () => flag("sardinesGiven") ? "Odile's sardines, minus my diplomatic portion." : "Dried sardines, Odile's finest. Currency, if you're a gull. She'd notice a theft; she notices weather.",
  "fountain": () => "The market fountain, frozen mid-arc. Someone has hung a tiny sign on it: 'back soon.'",
  "price-board": () => "Sardines 2c. Thimble: LOST. Dawn: ???. Gull: priceless. Odile's accounting is honest, at least.",
  "biscuit": () => "Biscuit the gull: thief, landlord of the rooftops, keeper of accounts. Currently judging my satchel.",
  "nest": () => flag("tookThimble") ? "Buttons, bottle glass, one heroic spoon. The thimble has been repatriated." : "Biscuit's nest of shinies: buttons, glass, a spoon — and something silver that looks like a thimble.",
  "weather-vane": () => flag("dawnRung") ? "The vane spins, delighted to have weather again." : "The vane points at the frozen sun, accusingly.",
  "clothesline": () => "Laundry frozen mid-flap. Someone's best shirt is saluting the stopped dawn.",
  "chimney": () => "A warm chimney. The house below believes in breakfast, dawn or no dawn.",
  "telescope": () => "A brass telescope, aimed at where the dawn should be. A glass lens would sharpen its sight.",
  "moonpetal": () => "Moonpetals, open only when the tide stops. They are, regrettably, wide open. Anselm would treasure one.",
  "tide-gate": () => flag("gearFreed") ? "The tide-gate wheel turns freely now. Oiled, forgiven." : "The rusted tide-gate. In its heart, a copper gear — nineteen teeth, exactly what Mira's clock is missing. Rust fears lamp oil.",
  "star-pool": () => "A rock pool holding a piece of sky. The stars in it are the only ones not worried.",
  "salt-rocks": () => "Harbor salt crusting the observatory rocks. Brother Anselm trades candles for such things.",
  "anselm": () => "Brother Anselm, keeper of the Salt Chapel. Patient as stone, kind as soup.",
  "altar": () => "The Altar of the First Light. Candles for every boat, and one extra, unlabelled, for whoever fixes this.",
  "stained-glass": () => "The Dawn Window: a sunrise in coloured glass, doing the sky's job until the sky returns.",
  "offering-bowl": () => "Salt, coins and one button. The harbor pays what it can.",
  "candle-rack": () => "Chapel candles, half lit. Anselm keeps the rest for boats still out.",
  "sella": () => "Captain Sella Brine: smuggler, retired-ish. Her manifest says 'tea'. Her boat says otherwise.",
  "boat-lantern": () => flag("lampBoat") ? "Burning honey-gold over the Second Dawn." : "The boathouse lantern, dark. A lit candle coaxes a ragged wick awake — or trim, oil and strike, keeper-style.",
  "half-boat": () => flag("sailGiven") ? "The Second Dawn, sail mended, ready for a tide that moves." : "The Half-Mended Boat, name unfinished like her sail. Rope plus sailcloth would finish both.",
  "workbench": () => flag("sailGiven") && !flag("tookCrank")
    ? "Sella's crank handle, left out for me like a tip. It winds the Dawn Clock."
    : "Tools, tar, and a gear that fits nothing. Sella's workbench keeps its secrets until a favour is done.",
  "manifest": () => "MANIFEST: tea — yes. Silk — maybe. Crank — Sella's. Honesty, of a kind.",
  "mira": () => "Mira Venn, clockwright. Goggles up, sleeves rolled, personally offended by 4:44.",
  "dawn-clock": () => flag("clockWound")
    ? "Tick, tock — the Dawn Clock remembers its job. The painted sun on its dial looks smug."
    : "The Dawn Clock, stopped at 4:44, painted dawn and all. Missing a copper gear; its crank is Sella's souvenir.",
  "gear-socket": () => flag("gearInstalled") ? "The copper gear turns in its socket, nineteen teeth of heartbeat." : "An empty gear socket, gear-shaped and patient. Mira needs a copper gear, nineteen teeth.",
  "crank-slot": () => flag("crankInstalled") ? "Sella's crank, seated and ready to wind." : "The winding crank slot. The crank itself is Captain Sella's 'souvenir'.",
  "toolbox": () => "Mira's toolbox. Every tool labelled, including the one labelled 'persuasion' (it's a hammer).",
  "belfry-lantern": () => flag("lampBelfry") ? "The highest flame in Marrowlight, focused through harbor glass." : "The belfry lantern, dark. Up here the wind eats small flames — focus it through Odile's lens: trim, oil, strike.",
  "dawn-bell": () => flag("dawnRung") ? "The Dawn Bell, still humming with morning." : "The Dawn Bell. Three flames and a wound clock, and it will call the sun by name.",
  "dawn-pearl": () => flag("pearlTaken") ? "An empty pedestal, and a heavier pocket." : "The Dawn Pearl: a sunrise you can hold. It hums against the pedestal, warm as a held breath. It would fetch a fortune. It would also end the story differently.",
  "bell-rope": () => "The bell rope, worn smooth by a hundred dawns. It wants three flames below and a wound clock behind it.",
  "harbor-view": () => flag("dawnRung")
    ? "Marrowlight Harbor, awake: tide moving, lanterns lit, gulls finishing their sentences."
    : "Marrowlight Harbor below: frozen tide, dark lanterns, one small apprentice with a satchel. From up here, it looks fixable.",
};

/* ---------------- main interaction dispatch ---------------- */

export function interact(spot, verb, selectedItem) {
  state.moves++;
  if (spot.exit) { travelTo(spot); return; }
  if (selectedItem) { useItemOn(selectedItem, spot.id); return; }

  const id = spot.id;
  if (verb === "look") { wrenSay((LOOKS[id] || (() => "Worth a look. Nothing more, yet."))()); return; }
  if (verb === "talk" && spot.npc) { talkTo(spot.npc); return; }

  switch (id) {
    case "bucket":
      if (!flag("tookKey")) {
        setFlag("tookKey"); award("first-key");
        got("brass-key", "Under the bucket, as maritime law demands: the brass cottage key. Tammas is pretending not to watch.");
      } else wrenSay(LOOKS.bucket());
      break;
    case "rope-coil":
      if (!flag("tookRope")) { setFlag("tookRope"); got("rope-coil", "Good tarred rope. With sailcloth, combined, that's Sella's price."); }
      else wrenSay(LOOKS["rope-coil"]());
      break;
    case "cottage-door": openCottage(); break;
    case "pier-lantern": lightLantern("pier"); break;
    case "boat-lantern": lightLantern("boat"); break;
    case "belfry-lantern": lightLantern("belfry"); break;
    case "notice-board": case "frozen-tide": wrenSay(LOOKS[id]()); break;
    case "oil-can":
      if (!flag("tookOil")) { setFlag("tookOil"); got("oil-can", "Lamp oil, half full, sloshing like a small sea."); }
      else wrenSay(LOOKS["oil-can"]());
      break;
    case "matches":
      if (!flag("tookMatches")) { setFlag("tookMatches"); got("phosphor-matches", "Phosphor matches. Green spark, gold flame, remembered sun."); }
      else wrenSay(LOOKS.matches());
      break;
    case "tide-chart":
      if (!flag("tookChart")) { setFlag("tookChart"); got("tide-chart", "The tide chart. Today's tide: a question mark. Odile will want to see this."); }
      else wrenSay(LOOKS["tide-chart"]());
      break;
    case "sailcloth":
      if (!flag("tookSail")) { setFlag("tookSail"); got("sailcloth", "Folded sailcloth from the loft, patched with a star. Rope plus this, combined, is Sella's price."); }
      else wrenSay(LOOKS.sailcloth());
      break;
    case "miso":
      award("cat-friend"); sfx.cat();
      say("miso", "Mrrp. (Translation: supervisor approval granted. Continue saving the harbor, quietly.)");
      afterChange();
      break;
    case "sardine-crate":
      if (flag("sardinesGiven")) wrenSay(LOOKS["sardine-crate"]());
      else { say("odile", "Hands off the sardines, keeper. Show me a tide chart and we trade like civilised people."); sfx.denied(); }
      break;
    case "nest":
      if (flag("tookThimble")) wrenSay(LOOKS.nest());
      else { sfx.gull(); say("biscuit", "SQUAWK. (Translation: touch the shinies and lose a finger, keeper. Trade, don't take.)"); }
      break;
    case "moonpetal":
      if (!flag("tookMoonpetal")) { setFlag("tookMoonpetal"); got("moonpetal", "A moonpetal, open because the tide stopped. Anselm would treasure this."); }
      else wrenSay(LOOKS.moonpetal());
      break;
    case "salt-rocks":
      if (!flag("tookSalt")) { setFlag("tookSalt"); got("salt-crystals", "Harbor salt crystals, gathered clean. Brother Anselm trades in such things."); }
      else wrenSay(LOOKS["salt-rocks"]());
      break;
    case "tide-gate": freeGear(); break;
    case "telescope": lookThroughTelescope(false); break;
    case "workbench":
      if (flag("sailGiven") && !flag("tookCrank")) {
        setFlag("tookCrank"); setFlag("hasCrank");
        got("crank-handle", "Sella's crank handle. It winds the Dawn Clock. Mira is going to frame this moment.");
      } else wrenSay(LOOKS.workbench());
      break;
    case "dawn-clock": case "crank-slot": windClock(); break;
    case "gear-socket":
      if (has("copper-gear")) talkMira(); else wrenSay(LOOKS["gear-socket"]());
      break;
    case "dawn-bell": case "bell-rope": ringBell(); break;
    case "dawn-pearl":
      if (flag("pearlTaken")) { wrenSay(LOOKS["dawn-pearl"]()); break; }
      wrenSay("The Dawn Pearl is warm as a held breath. Pocket it, and the harbor stays frozen — but Wren Hallow never wants for anything again. Leave it, and the bell can still be rung.", [
        { label: "✦ Pocket the Dawn Pearl", run: () => triggerEnding("pearl") },
        { label: "Leave it. Ring the bell instead.", run: () => wrenSay("No. Some mornings aren't for sale. Three flames, a wound clock, a rung bell.") },
      ]);
      break;
    default:
      if (spot.npc) talkTo(spot.npc);
      else wrenSay((LOOKS[id] || (() => "Nothing to do there but admire it."))());
  }
  afterChange();
}

function talkTo(npcId) {
  ({ tammas: talkTammas, odile: talkOdile, biscuit: talkBiscuit,
     anselm: talkAnselm, sella: talkSella, mira: talkMira,
     miso: () => interact({ id: "miso", npc: "miso" }, "use", null) }[npcId] || (() => {}))();
  afterChange();
}

function windClock() {
  if (flag("clockWound")) { wrenSay(LOOKS["dawn-clock"]()); return; }
  if (!flag("gearInstalled") || !flag("crankInstalled")) {
    const missing = [
      flag("gearInstalled") ? null : "a copper gear in the socket",
      flag("crankInstalled") ? null : "Sella's crank in its slot",
    ].filter(Boolean).join(" and ");
    say("mira", `Not yet, Wren. The clock still needs ${missing}. Then we wind, and time remembers its job.`);
    sfx.denied();
    return;
  }
  setFlag("clockWound"); award("clock-wound"); sfx.gear();
  setTimeout(() => sfx.tick(), 650);
  addNote("Dawn Clock wound. The belfry stairs are open; the bell wants three flames.");
  say("mira", "There — tick, tock, tick. The town's heartbeat, back on duty. Now: three lanterns burning, then the belfry bell. Go on, keeper.");
  afterChange();
}

function travelTo(spot) {
  const dest = spot.exit;
  if (dest === "belfry" && !flag("clockWound")) {
    say("mira", "Belfry stairs stay shut until the clock is wound, Wren. House rules. My house, my rules, my clock.");
    sfx.denied();
    return;
  }
  if (dest === "cottage") { openCottage(); return; }
  hooks.travel(dest);
}

export function examineItem(item) {
  wrenSay(`${ITEMS[item].name}. ${ITEMS[item].desc}`);
}
