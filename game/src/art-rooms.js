// art-rooms.js — nine painted scenes, drawn in code. Every room has one
// clear focal point, a named palette, and details that answer the story:
// lanterns glow once lit, the clock turns once wound, dawn breaks on cue.

function seeded(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, 520);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 520);
}

function stars(ctx, seed, count, maxY = 240, alpha = 0.85) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * 1280, y = rnd() * maxY, r = rnd() * 1.7 + 0.5;
    ctx.fillStyle = `rgba(255,246,220,${alpha * (0.35 + rnd() * 0.65)})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
}

function glow(ctx, x, y, r, color = "255,190,80") {
  const g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, `rgba(${color},0.85)`);
  g.addColorStop(0.35, `rgba(${color},0.32)`);
  g.addColorStop(1, `rgba(${color},0)`);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

function flame(ctx, x, y, t, scale = 1) {
  const flick = Math.sin(t * 12 + x) * 2.2 * scale;
  ctx.fillStyle = "#ff9d3c";
  ctx.beginPath(); ctx.ellipse(x + flick * 0.35, y, 9 * scale, 17 * scale, flick * 0.02, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffe6ae";
  ctx.beginPath(); ctx.ellipse(x + flick * 0.2, y + 4 * scale, 4.6 * scale, 9 * scale, 0, 0, Math.PI * 2); ctx.fill();
}

export function lanternPost(ctx, x, topY, lit, t, h = 330) {
  if (lit) glow(ctx, x, topY + 42, 175);
  ctx.fillStyle = "#1c2438";
  ctx.fillRect(x - 6, topY + 84, 12, h - 84);
  ctx.beginPath(); ctx.ellipse(x, topY + h, 34, 9, 0, 0, Math.PI * 2); ctx.fill();
  // cage
  ctx.fillStyle = lit ? "#ffd98a" : "#46536e";
  ctx.beginPath();
  ctx.moveTo(x - 30, topY + 84); ctx.lineTo(x - 22, topY + 18);
  ctx.lineTo(x + 22, topY + 18); ctx.lineTo(x + 30, topY + 84);
  ctx.closePath(); ctx.fill();
  if (lit) flame(ctx, x, topY + 56, t, 1.15);
  else {
    ctx.strokeStyle = "#2b3550"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, topY + 84); ctx.quadraticCurveTo(x + 7, topY + 58, x, topY + 44); ctx.stroke();
  }
  ctx.strokeStyle = "#141b2c"; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 30, topY + 84); ctx.lineTo(x - 22, topY + 18); ctx.lineTo(x + 22, topY + 18); ctx.lineTo(x + 30, topY + 84);
  ctx.moveTo(x - 26, topY + 52); ctx.lineTo(x + 26, topY + 52);
  ctx.stroke();
  ctx.fillStyle = "#141b2c";
  ctx.beginPath();
  ctx.moveTo(x - 40, topY + 20); ctx.lineTo(x, topY - 22); ctx.lineTo(x + 40, topY + 20);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#c9a24d";
  ctx.beginPath(); ctx.arc(x, topY - 26, 6, 0, Math.PI * 2); ctx.fill();
}

function planks(ctx, y, colorA, colorB) {
  ctx.fillStyle = colorA; ctx.fillRect(0, y, 1280, 520 - y);
  ctx.strokeStyle = colorB; ctx.lineWidth = 3;
  for (let x = -80; x < 1360; x += 92) {
    ctx.beginPath(); ctx.moveTo(x, 520); ctx.lineTo(x + 46, y); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(0, y + 26); ctx.lineTo(1280, y + 26); ctx.stroke();
}

function harborSilhouette(ctx, baseY, color, seed = 7) {
  const rnd = seeded(seed);
  ctx.fillStyle = color;
  let x = -20;
  while (x < 1300) {
    const w = 60 + rnd() * 90, h = 46 + rnd() * 92;
    ctx.fillRect(x, baseY - h, w, h);
    ctx.beginPath();
    ctx.moveTo(x - 6, baseY - h); ctx.lineTo(x + w / 2, baseY - h - 26 - rnd() * 22); ctx.lineTo(x + w + 6, baseY - h);
    ctx.closePath(); ctx.fill();
    x += w + 8 + rnd() * 30;
  }
  // clocktower
  ctx.fillRect(596, baseY - 238, 58, 238);
  ctx.beginPath(); ctx.moveTo(586, baseY - 238); ctx.lineTo(625, baseY - 292); ctx.lineTo(664, baseY - 238); ctx.closePath(); ctx.fill();
}

function litWindows(ctx, seed, count, yMin, yMax) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * 1260 + 8, y = yMin + rnd() * (yMax - yMin);
    ctx.fillStyle = rnd() > 0.4 ? "rgba(255,205,110,0.92)" : "rgba(120,150,200,0.5)";
    ctx.fillRect(x, y, 9, 13);
  }
}

function frozenSea(ctx, y, h, t) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "#7d94b8"); g.addColorStop(0.5, "#54719c"); g.addColorStop(1, "#38517a");
  ctx.fillStyle = g; ctx.fillRect(0, y, 1280, h);
  const rnd = seeded(99);
  ctx.strokeStyle = "rgba(230,242,255,0.55)"; ctx.lineWidth = 1.6;
  for (let i = 0; i < 26; i++) {
    const x = rnd() * 1280, yy = y + rnd() * h;
    ctx.beginPath(); ctx.moveTo(x, yy);
    ctx.lineTo(x + 30 + rnd() * 90, yy + (rnd() - 0.5) * 12);
    ctx.lineTo(x + 70 + rnd() * 120, yy + (rnd() - 0.5) * 18);
    ctx.stroke();
  }
  for (let i = 0; i < 40; i++) {
    const x = (i * 173 + Math.sin(t * 1.4 + i) * 6) % 1280;
    ctx.fillStyle = `rgba(255,240,200,${0.25 + 0.2 * Math.sin(t * 2 + i * 2.1)})`;
    ctx.fillRect(x, y + 8 + (i * 37) % Math.max(10, h - 16), 22, 2.4);
  }
}

function sign(ctx, x, y, w, text, bg = "#2b2118", fg = "#ffd98a", size = 17) {
  ctx.fillStyle = bg; ctx.fillRect(x, y, w, size + 16);
  ctx.strokeStyle = "#c9a24d"; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, size + 16);
  ctx.fillStyle = fg; ctx.font = `bold ${size}px Georgia, serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(text, x + w / 2, y + (size + 16) / 2 + 1);
  ctx.textAlign = "left";
}

function crate(ctx, x, y, w, h, color = "#7a5a34") {
  ctx.fillStyle = color; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = "rgba(40,26,12,0.7)"; ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y + h); ctx.moveTo(x + w, y); ctx.lineTo(x, y + h); ctx.stroke();
}

function barrel(ctx, x, y, s = 1) {
  ctx.fillStyle = "#6b4a26";
  ctx.beginPath(); ctx.ellipse(x, y, 26 * s, 34 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#3d2a14"; ctx.lineWidth = 3;
  for (const dy of [-20, 0, 20]) {
    ctx.beginPath(); ctx.ellipse(x, y + dy * s, 25 * s, 7 * s, 0, 0, Math.PI); ctx.stroke();
  }
}

function gear(ctx, x, y, r, teeth, rot, color) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    ctx.save(); ctx.rotate(i * Math.PI * 2 / teeth);
    ctx.fillRect(-r * 0.13, -r * 1.16, r * 0.26, r * 0.34);
    ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(16,20,36,0.88)";
  ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = color;
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 2 / 5;
    ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.64, Math.sin(a) * r * 0.64, r * 0.13, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- Lantern Pier ---------------- */
function paintPier(ctx, state, t) {
  const dawn = state.flags.dawnRung;
  sky(ctx, dawn
    ? [[0, "#7fb2dd"], [0.45, "#f6c98a"], [0.72, "#ffd9a0"], [1, "#8a6a4a"]]
    : [[0, "#1d2a4d"], [0.42, "#4a4a72"], [0.66, "#c47a5a"], [0.78, "#e8a06a"], [1, "#38517a"]]);
  if (!dawn) stars(ctx, 12, 90, 210);
  // the stopped sun, a pale disc nailed to the horizon
  glow(ctx, 625, 318, dawn ? 320 : 210, dawn ? "255,214,130" : "240,170,110");
  ctx.fillStyle = dawn ? "#fff0c0" : "#f2c79b";
  ctx.beginPath(); ctx.arc(625, 318, dawn ? 58 : 46, 0, Math.PI * 2); ctx.fill();
  harborSilhouette(ctx, 352, dawn ? "#5a6a8a" : "#232f4d", 7);
  litWindows(ctx, 31, 42, 252, 338);
  // clock face on the tower, hands at 4:44
  ctx.fillStyle = "#f3e9d2"; ctx.beginPath(); ctx.arc(625, 158, 24, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#26304d"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
  const spin = state.flags.clockWound ? t * 0.5 : 0;
  ctx.beginPath(); ctx.moveTo(625, 158); ctx.lineTo(625 + Math.sin(4.73 + spin) * 13, 158 - Math.cos(4.73 + spin) * 13); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(625, 158); ctx.lineTo(625 + Math.sin(4.61 + spin * 12) * 19, 158 - Math.cos(4.61 + spin * 12) * 19); ctx.stroke();
  frozenSea(ctx, 352, 96, t);
  // frozen boats
  for (const [bx, s] of [[150, 1], [470, 0.8], [830, 0.9]]) {
    ctx.fillStyle = "#1c2438";
    ctx.beginPath();
    ctx.moveTo(bx - 52 * s, 404); ctx.lineTo(bx + 52 * s, 404); ctx.lineTo(bx + 34 * s, 424); ctx.lineTo(bx - 34 * s, 424);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(bx - 2, 404 - 86 * s, 4, 86 * s);
    ctx.fillStyle = "rgba(240,232,210,0.88)";
    ctx.beginPath(); ctx.moveTo(bx + 4, 404 - 82 * s); ctx.lineTo(bx + 40 * s, 400); ctx.lineTo(bx + 4, 400); ctx.closePath(); ctx.fill();
  }
  planks(ctx, 438, "#5d4630", "#43301e");
  // market arch, left
  ctx.fillStyle = "#33436e"; ctx.fillRect(28, 300, 18, 164); ctx.fillRect(168, 300, 18, 164);
  ctx.beginPath(); ctx.arc(107, 302, 79, Math.PI, Math.PI * 2); ctx.lineTo(186, 302); ctx.lineTo(28, 302); ctx.fill();
  sign(ctx, 34, 252, 146, "FISHMARKET", "#24304d", "#ffd98a", 16);
  // keeper's cottage, right
  ctx.fillStyle = "#8a5f43"; ctx.fillRect(990, 238, 262, 226);
  ctx.fillStyle = "#6d4630";
  for (let y = 258; y < 460; y += 26) ctx.fillRect(990, y, 262, 3);
  ctx.fillStyle = "#4a3049";
  ctx.beginPath(); ctx.moveTo(968, 244); ctx.lineTo(1121, 140); ctx.lineTo(1274, 244); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#5d3d5a";
  for (let i = 0; i < 7; i++) ctx.fillRect(992 + i * 36, 232 - Math.abs(i - 3) * -2, 30, 6);
  ctx.fillRect(1176, 118, 34, 74); // chimney
  ctx.fillStyle = "rgba(230,230,240,0.5)";
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(1193 + Math.sin(t * 0.8 + i * 1.7) * 8, 104 - i * 22, 11 + i * 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // cottage window + door
  glow(ctx, 1212, 322, 66);
  ctx.fillStyle = "#ffd98a"; ctx.fillRect(1184, 292, 56, 62);
  ctx.strokeStyle = "#4a3520"; ctx.lineWidth = 5; ctx.strokeRect(1184, 292, 56, 62);
  ctx.beginPath(); ctx.moveTo(1212, 292); ctx.lineTo(1212, 354); ctx.moveTo(1184, 323); ctx.lineTo(1240, 323); ctx.stroke();
  ctx.fillStyle = state.flags.cottageOpen ? "#2b2118" : "#5d3d26";
  ctx.fillRect(1038, 292, 92, 172);
  ctx.strokeStyle = "#3d2817"; ctx.lineWidth = 4; ctx.strokeRect(1038, 292, 92, 172);
  ctx.beginPath(); ctx.moveTo(1068, 292); ctx.lineTo(1068, 464); ctx.moveTo(1100, 292); ctx.lineTo(1100, 464); ctx.stroke();
  ctx.fillStyle = "#c9a24d"; ctx.beginPath(); ctx.arc(1114, 384, 7, 0, Math.PI * 2); ctx.fill();
  sign(ctx, 1026, 252, 116, "KEEPER", "#2b2118", "#ffd98a", 15);
  // notice board
  ctx.fillStyle = "#4a3520"; ctx.fillRect(928, 398, 10, 66);
  ctx.fillStyle = "#6b4a26"; ctx.fillRect(882, 288, 108, 112);
  ctx.fillStyle = "#f3e9d2";
  ctx.fillRect(892, 298, 40, 52); ctx.fillRect(940, 306, 40, 44); ctx.fillRect(906, 358, 58, 32);
  ctx.fillStyle = "#b8452e"; ctx.font = "bold 13px Georgia, serif"; ctx.fillText("TIDE", 898, 316);
  ctx.fillStyle = "#26304d"; ctx.font = "11px Georgia, serif";
  ctx.fillText("stopped", 896, 332); ctx.fillText("4:44 !!", 946, 326); ctx.fillText("lanterns out", 910, 378);
  // the pier lantern, focal point
  lanternPost(ctx, 320, 74, state.flags.lampPier, t, 392);
  // bucket + rope
  ctx.fillStyle = "#8fa3c8";
  ctx.beginPath(); ctx.moveTo(436, 404); ctx.lineTo(496, 404); ctx.lineTo(488, 460); ctx.lineTo(444, 460); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#5d6f92"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(466, 404, 30, Math.PI, Math.PI * 2); ctx.stroke();
  if (!state.flags.tookKey) {
    glow(ctx, 466, 402, 30, "255,220,130");
    ctx.fillStyle = "#ffe6ae"; ctx.font = "bold 20px Georgia, serif"; ctx.fillText("✦", 458, 398);
  }
  if (!state.flags.tookRope) {
    ctx.strokeStyle = "#c9a24d"; ctx.lineWidth = 8;
    for (const r of [42, 30, 18]) { ctx.beginPath(); ctx.ellipse(618, 452, r, r * 0.36, 0, 0, Math.PI * 2); ctx.stroke(); }
  }
  barrel(ctx, 862, 428, 0.95);
  crate(ctx, 210, 414, 58, 50);
  // frozen gulls in the sky
  ctx.strokeStyle = "rgba(240,244,250,0.9)"; ctx.lineWidth = 3; ctx.lineCap = "round";
  for (const [gx, gy, s] of [[210, 120, 1], [430, 84, 0.8], [880, 104, 1.1], [1010, 66, 0.7]]) {
    const flap = state.flags.dawnRung ? Math.sin(t * 6 + gx) * 6 : 0;
    ctx.beginPath();
    ctx.moveTo(gx - 16 * s, gy + flap); ctx.quadraticCurveTo(gx - 5 * s, gy - 8 * s, gx, gy);
    ctx.quadraticCurveTo(gx + 5 * s, gy - 8 * s, gx + 16 * s, gy + flap);
    ctx.stroke();
  }
}

/* ---------------- Keeper's Cottage ---------------- */
function paintCottage(ctx, state, t) {
  sky(ctx, [[0, "#4a3626"], [0.7, "#5d4430"], [1, "#3d2c1e"]]);
  ctx.fillStyle = "#6d5138";
  for (let x = 0; x < 1280; x += 128) ctx.fillRect(x, 0, 4, 520);
  ctx.fillStyle = "#3d2c1e"; ctx.fillRect(0, 0, 1280, 34);
  for (let x = 60; x < 1280; x += 240) ctx.fillRect(x, 0, 26, 92);
  // floor + rug
  ctx.fillStyle = "#4a3520"; ctx.fillRect(0, 452, 1280, 68);
  ctx.fillStyle = "#7e2c3a"; ctx.beginPath(); ctx.ellipse(640, 488, 330, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#c9a24d"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(640, 488, 290, 19, 0, 0, Math.PI * 2); ctx.stroke();
  // fireplace
  ctx.fillStyle = "#5d5148"; ctx.fillRect(96, 292, 168, 172);
  ctx.fillStyle = "#2b2118"; ctx.fillRect(126, 348, 108, 116);
  glow(ctx, 180, 420, 120, "255,150,60");
  flame(ctx, 162, 424, t, 1.7); flame(ctx, 196, 430, t + 2, 1.3);
  ctx.fillStyle = "#3d2817"; ctx.fillRect(132, 440, 96, 14);
  ctx.fillStyle = "#8a6234"; ctx.fillRect(84, 278, 192, 16);
  // mantel keepsakes
  ctx.fillStyle = "#c9a24d"; ctx.beginPath(); ctx.arc(130, 262, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#7e2c3a"; ctx.fillRect(216, 240, 16, 38); ctx.fillRect(236, 248, 14, 30);
  // loft + sailcloth
  ctx.fillStyle = "#4a3520"; ctx.fillRect(160, 196, 280, 14);
  for (let x = 176; x < 430; x += 36) ctx.fillRect(x, 196, 7, 58);
  if (!state.flags.tookSail) {
    ctx.fillStyle = "#e8dcc0";
    ctx.beginPath(); ctx.moveTo(196, 196); ctx.lineTo(212, 132); ctx.lineTo(330, 196); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#b8452e"; ctx.beginPath(); ctx.arc(252, 168, 11, 0, Math.PI * 2); ctx.fill();
  }
  // table with oil can + logbook
  ctx.fillStyle = "#6b4a26"; ctx.fillRect(440, 388, 300, 16);
  ctx.fillRect(462, 404, 16, 60); ctx.fillRect(702, 404, 16, 60);
  if (!state.flags.tookOil) {
    ctx.fillStyle = "#7a4a22";
    ctx.beginPath(); ctx.moveTo(484, 388); ctx.lineTo(490, 340); ctx.lineTo(522, 340); ctx.lineTo(528, 388); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#c9a24d"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(518, 342); ctx.lineTo(542, 318); ctx.stroke();
    ctx.fillStyle = "#ffd98a"; ctx.beginPath(); ctx.arc(506, 366, 8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = "#31456e"; ctx.fillRect(566, 372, 96, 18);
  ctx.fillStyle = "#f3e9d2"; ctx.fillRect(572, 366, 84, 10);
  ctx.fillStyle = "#26304d"; ctx.font = "italic 12px Georgia, serif"; ctx.fillText("logbook", 588, 375);
  // shelf + matches
  ctx.fillStyle = "#4a3520"; ctx.fillRect(610, 292, 190, 12);
  const jarColors = ["#7e2c3a", "#2e6f6a", "#c9a24d", "#5a4a8a"];
  jarColors.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(622 + i * 34, 254, 24, 38); });
  if (!state.flags.tookMatches) {
    ctx.fillStyle = "#8a3b2e"; ctx.fillRect(660, 268, 58, 24);
    ctx.fillStyle = "#7ee08a";
    for (const dx of [672, 688, 704]) { ctx.beginPath(); ctx.arc(dx, 262, 5, 0, Math.PI * 2); ctx.fill(); }
  }
  // tide chart on the wall
  ctx.fillStyle = "#efe3c2"; ctx.fillRect(810, 152, 146, 114);
  ctx.strokeStyle = "#8a6234"; ctx.lineWidth = 4; ctx.strokeRect(810, 152, 146, 114);
  ctx.strokeStyle = "#3d6f8e"; ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 0; x <= 126; x += 4) {
    const y = 226 + Math.sin(x * 0.09) * 20;
    if (x === 0) ctx.moveTo(820 + x, y); else ctx.lineTo(820 + x, y);
  }
  ctx.stroke();
  ctx.fillStyle = "#26304d"; ctx.font = "bold 14px Georgia, serif"; ctx.fillText("TIDES", 852, 178);
  ctx.font = "italic 12px Georgia, serif"; ctx.fillText("today: ?", 856, 252);
  // window with frozen dawn
  glow(ctx, 1062, 196, 90, "240,190,120");
  ctx.fillStyle = "#e8b98a"; ctx.fillRect(1018, 128, 88, 128);
  ctx.fillStyle = "#c47a5a"; ctx.fillRect(1018, 216, 88, 40);
  ctx.strokeStyle = "#3d2817"; ctx.lineWidth = 6; ctx.strokeRect(1018, 128, 88, 128);
  ctx.beginPath(); ctx.moveTo(1062, 128); ctx.lineTo(1062, 256); ctx.moveTo(1018, 192); ctx.lineTo(1106, 192); ctx.stroke();
  // door out
  ctx.fillStyle = "#5d3d26"; ctx.fillRect(1146, 252, 104, 212);
  ctx.strokeStyle = "#3d2817"; ctx.lineWidth = 4; ctx.strokeRect(1146, 252, 104, 212);
  ctx.fillStyle = "#c9a24d"; ctx.beginPath(); ctx.arc(1166, 366, 7, 0, Math.PI * 2); ctx.fill();
  sign(ctx, 1152, 216, 92, "PIER →", "#2b2118", "#ffd98a", 14);
}

/* ---------------- Fishmarket Arcade ---------------- */
function paintMarket(ctx, state, t) {
  sky(ctx, [[0, "#2a3350"], [0.5, "#5a5478"], [1, "#8a6a72"]]);
  // arcade arches
  ctx.fillStyle = "#3d4a70";
  for (let i = 0; i < 6; i++) {
    const x = 30 + i * 212;
    ctx.fillRect(x, 90, 34, 374);
    ctx.beginPath(); ctx.arc(x + 106, 96, 106, Math.PI, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = "#2b3757"; ctx.fillRect(0, 60, 1280, 40);
  sign(ctx, 440, 14, 400, "FISHMARKET ARCADE", "#24304d", "#ffd98a", 22);
  // hanging lanterns (unlit, but pretty)
  for (let i = 0; i < 7; i++) {
    const x = 110 + i * 178, y = 150 + Math.sin(i * 1.3) * 12;
    ctx.strokeStyle = "#141b2c"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, 100); ctx.lineTo(x, y); ctx.stroke();
    ctx.fillStyle = i % 2 ? "#b8452e" : "#2e6f6a";
    ctx.beginPath(); ctx.ellipse(x, y + 16, 17, 21, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,220,150,0.35)";
    ctx.beginPath(); ctx.ellipse(x, y + 16, 8, 12, 0, 0, Math.PI * 2); ctx.fill();
  }
  planks(ctx, 452, "#54402c", "#3d2c1c");
  // frozen fountain
  ctx.fillStyle = "#7d94b8";
  ctx.beginPath(); ctx.ellipse(345, 442, 118, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#a9c2de"; ctx.beginPath(); ctx.ellipse(345, 436, 104, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#5d7296"; ctx.fillRect(330, 348, 30, 92);
  ctx.beginPath(); ctx.ellipse(345, 348, 58, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(220,238,255,0.95)"; ctx.lineWidth = 5; ctx.lineCap = "round";
  for (const dx of [-44, -20, 0, 20, 44]) {
    ctx.beginPath(); ctx.moveTo(345, 330);
    ctx.quadraticCurveTo(345 + dx, 300, 345 + dx * 1.7, 420);
    ctx.stroke();
  }
  ctx.fillStyle = "#dfeaf8"; ctx.beginPath(); ctx.arc(345, 322, 12, 0, Math.PI * 2); ctx.fill();
  // Odile's stall
  ctx.fillStyle = "#6b4a26"; ctx.fillRect(540, 404, 330, 60);
  ctx.fillStyle = "#8a6234"; ctx.fillRect(530, 392, 350, 16);
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? "#f3e9d2" : "#6d2e5a";
    ctx.beginPath();
    ctx.moveTo(520 + i * 46, 252); ctx.lineTo(566 + i * 46, 252); ctx.lineTo(556 + i * 46, 300); ctx.lineTo(530 + i * 46, 300);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = "#4a3520"; ctx.fillRect(536, 252, 10, 150); ctx.fillRect(866, 252, 10, 150);
  sign(ctx, 592, 196, 226, "ODILE'S FINEST FISH", "#4c1f3f", "#ffd98a", 16);
  // fish on ice
  ctx.fillStyle = "#dfeaf8"; ctx.fillRect(700, 378, 150, 16);
  for (let i = 0; i < 4; i++) {
    const fx = 724 + i * 34;
    ctx.fillStyle = "#9fb6cc";
    ctx.beginPath(); ctx.ellipse(fx, 374, 17, 7, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(fx - 16, 374); ctx.lineTo(fx - 26, 366); ctx.lineTo(fx - 26, 382); ctx.closePath(); ctx.fill();
  }
  crate(ctx, 696, 404, 140, 58);
  if (!state.flags.tookSardines) {
    ctx.fillStyle = "#c7d6e8";
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(716 + i * 20, 402, 13, 5, (i % 3 - 1) * 0.4, 0, Math.PI * 2); ctx.fill(); }
  }
  // price board
  ctx.fillStyle = "#24304d"; ctx.fillRect(906, 214, 120, 146);
  ctx.strokeStyle = "#c9a24d"; ctx.lineWidth = 3; ctx.strokeRect(906, 214, 120, 146);
  ctx.fillStyle = "#ffd98a"; ctx.font = "bold 15px Georgia, serif"; ctx.fillText("PRICES", 934, 240);
  ctx.fillStyle = "#f3e9d2"; ctx.font = "13.5px Georgia, serif";
  ctx.fillText("sardines  2c", 918, 268);
  ctx.fillText("thimble  LOST", 918, 292);
  ctx.fillText("dawn  ???", 918, 316);
  ctx.fillText("gull  priceless", 918, 340);
  // stairs to roost
  ctx.fillStyle = "#46536e";
  for (let i = 0; i < 6; i++) ctx.fillRect(1088 + i * 28, 438 - i * 32, 190 - i * 28, 26);
  sign(ctx, 1078, 226, 178, "GULL ROOST ↑", "#24304d", "#ffd98a", 15);
  barrel(ctx, 492, 430, 0.9);
  crate(ctx, 84, 404, 64, 58);
  sign(ctx, 36, 352, 150, "← BOATHOUSE", "#24304d", "#ffd98a", 14);
}

/* ---------------- Gull Roost Rooftops ---------------- */
function paintRoost(ctx, state, t) {
  sky(ctx, [[0, "#24304d"], [0.55, "#6a5a7e"], [0.8, "#d98a62"], [1, "#8a5a4a"]]);
  stars(ctx, 44, 60, 180, 0.6);
  ctx.fillStyle = "#f2e3c2"; ctx.beginPath(); ctx.arc(150, 92, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#2c3a5e"; ctx.beginPath(); ctx.arc(166, 84, 30, 0, Math.PI * 2); ctx.fill();
  harborSilhouette(ctx, 470, "#2c3a5e", 19);
  litWindows(ctx, 53, 36, 360, 452);
  // near rooftops
  const roofs = [[-40, 392, 430, "#7e3a34"], [330, 428, 470, "#8a4438"], [760, 396, 560, "#74322e"]];
  for (const [x, y, w, c] of roofs) {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.moveTo(x, y + 128); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w, y + 128); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(40,18,14,0.55)"; ctx.lineWidth = 3;
    for (let i = 1; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(x + (w / 2) * (i / 6), y + 128 * (i / 6) + 6);
      ctx.lineTo(x + w - (w / 2) * (i / 6), y + 128 * (i / 6) + 6);
      ctx.stroke();
    }
  }
  ctx.fillStyle = "#4a3520"; ctx.fillRect(0, 470, 1280, 50);
  // clothesline with frozen laundry
  ctx.strokeStyle = "#d8d8d8"; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(70, 252); ctx.quadraticCurveTo(210, 282, 356, 250); ctx.stroke();
  const laundry = [["#f3e9d2", 96], ["#b8452e", 150], ["#2e6f6a", 206], ["#e8b64c", 262]];
  for (const [c, x] of laundry) {
    ctx.fillStyle = c;
    const sway = state.flags.dawnRung ? Math.sin(t * 3 + x) * 5 : 0;
    ctx.beginPath();
    ctx.moveTo(x, 262); ctx.lineTo(x + 42, 258); ctx.lineTo(x + 40 + sway, 316); ctx.lineTo(x + 2 + sway, 320);
    ctx.closePath(); ctx.fill();
  }
  // weather vane
  ctx.fillStyle = "#1c2438"; ctx.fillRect(382, 196, 7, 150);
  ctx.save(); ctx.translate(386, 182); ctx.rotate(state.flags.dawnRung ? Math.sin(t) * 0.6 : -0.4);
  ctx.fillStyle = "#c9a24d";
  ctx.beginPath(); ctx.moveTo(-52, 0); ctx.lineTo(30, -7); ctx.lineTo(30, 7); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(30, -16); ctx.lineTo(58, 0); ctx.lineTo(30, 16); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#ffd98a"; ctx.font = "bold 15px Georgia, serif";
  ctx.fillText("N", 378, 140); ctx.fillText("S", 378, 232);
  // chimney + Biscuit's nest of shinies
  ctx.fillStyle = "#6d4a3f"; ctx.fillRect(1042, 300, 92, 170);
  ctx.fillStyle = "#54382f"; ctx.fillRect(1032, 286, 112, 20);
  ctx.strokeStyle = "#8a6234"; ctx.lineWidth = 6; ctx.lineCap = "round";
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.moveTo(900 + (i % 3) * 46, 366);
    ctx.quadraticCurveTo(946, 336 + (i % 4) * 7, 1006 - (i % 3) * 30, 362);
    ctx.stroke();
  }
  const shinies = ["#cfd8e6", "#e8b64c", "#9fd6e8", "#e58aa5"];
  shinies.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.arc(922 + i * 26, 350 - (i % 2) * 9, 7, 0, Math.PI * 2); ctx.fill();
  });
  if (!state.flags.tookThimble) {
    glow(ctx, 958, 342, 42, "230,240,255");
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 19px Georgia, serif"; ctx.fillText("✦", 950, 338);
  }
  sign(ctx, 520, 462, 240, "↓ FISHMARKET", "#24304d", "#ffd98a", 15);
}

/* ---------------- Tidepool Observatory ---------------- */
function paintTidepool(ctx, state, t) {
  sky(ctx, [[0, "#141e38"], [0.55, "#2c3a5e"], [0.82, "#5a5478"], [1, "#33436e"]]);
  stars(ctx, 77, 170, 320);
  ctx.fillStyle = "#f2e3c2"; ctx.beginPath(); ctx.arc(1130, 84, 40, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(200,190,160,0.6)";
  ctx.beginPath(); ctx.arc(1116, 74, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1146, 96, 5, 0, Math.PI * 2); ctx.fill();
  glow(ctx, 1130, 84, 120, "240,230,190");
  // milky band
  ctx.save(); ctx.translate(640, 150); ctx.rotate(-0.32);
  const band = ctx.createLinearGradient(0, -70, 0, 70);
  band.addColorStop(0, "rgba(200,215,245,0)");
  band.addColorStop(0.5, "rgba(200,215,245,0.20)");
  band.addColorStop(1, "rgba(200,215,245,0)");
  ctx.fillStyle = band; ctx.fillRect(-760, -70, 1520, 140);
  ctx.restore();
  // rocks
  const rock = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x + w * 0.25, y - h); ctx.lineTo(x + w * 0.62, y - h * 0.82);
    ctx.lineTo(x + w, y); ctx.closePath(); ctx.fill();
  };
  rock(-30, 470, 420, 150, "#2c3550");
  rock(330, 486, 560, 120, "#232c46");
  rock(820, 474, 520, 168, "#2c3550");
  ctx.fillStyle = "#1a2238"; ctx.fillRect(0, 462, 1280, 58);
  // star pools
  for (const [x, y, w] of [[806, 452, 220], [300, 478, 180], [90, 500, 150]]) {
    const g = ctx.createRadialGradient(x, y, 4, x, y, w / 2);
    g.addColorStop(0, "#5d84b8"); g.addColorStop(1, "#24365c");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(x, y, w / 2, 17, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,246,220,0.9)";
    const rnd = seeded(x);
    for (let i = 0; i < 14; i++) {
      ctx.beginPath();
      ctx.arc(x - w / 2 + rnd() * w, y - 8 + rnd() * 16, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // moonpetals
  for (let i = 0; i < 7; i++) {
    const x = 196 + i * 26, y = 448 - (i % 3) * 12;
    ctx.strokeStyle = "#3f7a4d"; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(x, 470); ctx.quadraticCurveTo(x - 4, y + 14, x, y); ctx.stroke();
    glow(ctx, x, y, 26, "190,175,245");
    for (let p = 0; p < 6; p++) {
      const a = p * Math.PI / 3 + t * 0.1;
      ctx.fillStyle = p % 2 ? "#cfc4f2" : "#e6e0fb";
      ctx.beginPath();
      ctx.ellipse(x + Math.cos(a) * 8, y + Math.sin(a) * 8, 7.4, 4.4, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#ffcf6e"; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
  }
  // salt rocks
  ctx.fillStyle = "#dfe8f4";
  for (const [x, y, s] of [[126, 392, 34], [168, 404, 24], [104, 414, 20]]) {
    ctx.beginPath(); ctx.moveTo(x - s * 0.6, y + s * 0.6); ctx.lineTo(x, y - s); ctx.lineTo(x + s * 0.6, y + s * 0.6); ctx.closePath(); ctx.fill();
  }
  // rusted tide-gate wheel with the copper gear
  ctx.fillStyle = "#3d2c1e"; ctx.fillRect(512, 392, 130, 72);
  gear(ctx, 576, 356, 62, 12, state.flags.gearFreed ? 0.4 : 0, "#7a4a34");
  if (!state.flags.gearFreed) {
    gear(ctx, 576, 356, 34, 10, 0.3, "#c97b4a");
    glow(ctx, 576, 356, 56, "255,190,110");
  }
  ctx.strokeStyle = "#5d3d26"; ctx.lineWidth = 9; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(576, 356); ctx.lineTo(660, 300); ctx.stroke();
  ctx.fillStyle = "#8a6234"; ctx.beginPath(); ctx.arc(664, 296, 11, 0, Math.PI * 2); ctx.fill();
  sign(ctx, 496, 262, 162, "TIDE-GATE", "#24304d", "#ffd98a", 14);
  // brass telescope
  ctx.strokeStyle = "#3d2c1e"; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(940, 380); ctx.lineTo(896, 466); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(940, 380); ctx.lineTo(986, 466); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(940, 380); ctx.lineTo(940, 466); ctx.stroke();
  ctx.save(); ctx.translate(940, 352); ctx.rotate(-0.62);
  const tube = ctx.createLinearGradient(0, -20, 0, 20);
  tube.addColorStop(0, "#e8b64c"); tube.addColorStop(0.5, "#b8892e"); tube.addColorStop(1, "#7a5a1a");
  ctx.fillStyle = tube; ctx.fillRect(-118, -19, 236, 38);
  ctx.fillStyle = "#5d4a1a"; ctx.fillRect(96, -24, 26, 48); ctx.fillRect(-128, -13, 14, 26);
  ctx.fillStyle = "#a9d6ee"; ctx.beginPath(); ctx.ellipse(122, 0, 6, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  sign(ctx, 1092, 330, 168, "SALT CHAPEL →", "#24304d", "#ffd98a", 14);
  sign(ctx, 28, 428, 150, "← PIER", "#24304d", "#ffd98a", 14);
}

/* ---------------- Salt Chapel ---------------- */
function paintChapel(ctx, state, t) {
  sky(ctx, [[0, "#3a3f52"], [0.7, "#4a4a5e"], [1, "#2e3244"]]);
  ctx.strokeStyle = "rgba(20,22,34,0.5)"; ctx.lineWidth = 3;
  for (let y = 60; y < 470; y += 62) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke(); }
  for (let x = 40; x < 1280; x += 150) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 470); ctx.stroke(); }
  ctx.fillStyle = "#2e3244"; ctx.fillRect(0, 458, 1280, 62);
  ctx.fillStyle = "#5a2e3a"; ctx.beginPath(); ctx.ellipse(640, 492, 360, 24, 0, 0, Math.PI * 2); ctx.fill();
  // dawn window, stained glass
  glow(ctx, 620, 170, 230, "245,190,110");
  const panes = ["#e8a06a", "#c4574e", "#e8c96a", "#7a9ac4", "#c47ab0", "#f2d98a"];
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(528, 282); ctx.lineTo(528, 150);
  ctx.quadraticCurveTo(528, 62, 620, 56);
  ctx.quadraticCurveTo(712, 62, 712, 150);
  ctx.lineTo(712, 282); ctx.closePath(); ctx.clip();
  panes.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.fillRect(528 + (i % 3) * 62, 56 + Math.floor(i / 3) * 114, 62, 114);
  });
  ctx.fillStyle = "#fff0c0"; ctx.beginPath(); ctx.arc(620, 196, 40, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#38517a"; ctx.fillRect(528, 236, 184, 46);
  ctx.restore();
  ctx.strokeStyle = "#1c2030"; ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(528, 282); ctx.lineTo(528, 150);
  ctx.quadraticCurveTo(528, 62, 620, 56);
  ctx.quadraticCurveTo(712, 62, 712, 150);
  ctx.lineTo(712, 282); ctx.closePath(); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(590, 66); ctx.lineTo(590, 282); ctx.moveTo(650, 66); ctx.lineTo(650, 282); ctx.stroke();
  // light shaft
  ctx.fillStyle = "rgba(255,214,140,0.13)";
  ctx.beginPath(); ctx.moveTo(540, 282); ctx.lineTo(700, 282); ctx.lineTo(880, 470); ctx.lineTo(620, 470); ctx.closePath(); ctx.fill();
  // altar
  ctx.fillStyle = "#6a6f82"; ctx.fillRect(478, 376, 284, 88);
  ctx.fillStyle = "#f3e9d2"; ctx.fillRect(466, 356, 308, 24);
  ctx.fillStyle = "#c9a24d"; ctx.font = "bold 17px Georgia, serif"; ctx.textAlign = "center";
  ctx.fillText("✦ FIRST LIGHT ✦", 620, 424); ctx.textAlign = "left";
  for (const cx of [510, 552, 688, 730]) {
    ctx.fillStyle = "#f0dfae"; ctx.fillRect(cx - 6, 322, 12, 36);
    glow(ctx, cx, 312, 34);
    flame(ctx, cx, 310, t + cx, 0.72);
  }
  // candle rack
  ctx.fillStyle = "#2b2118"; ctx.fillRect(146, 428, 140, 12); ctx.fillRect(158, 440, 10, 28); ctx.fillRect(264, 440, 10, 28);
  for (let i = 0; i < 6; i++) {
    const cx = 162 + i * 22, h = 34 + (i % 3) * 16;
    ctx.fillStyle = "#f0dfae"; ctx.fillRect(cx - 5, 428 - h, 10, h);
    if (i % 2 === 0) { glow(ctx, cx, 420 - h, 26); flame(ctx, cx, 418 - h, t + i * 3, 0.55); }
  }
  // offering bowl
  ctx.fillStyle = "#c9a24d";
  ctx.beginPath(); ctx.ellipse(386, 430, 52, 16, 0, 0, Math.PI); ctx.fill();
  ctx.fillRect(378, 430, 16, 26);
  ctx.fillStyle = "#eef3fa";
  for (const dx of [-26, -8, 12, 28]) { ctx.beginPath(); ctx.arc(386 + dx, 424, 8, 0, Math.PI * 2); ctx.fill(); }
  sign(ctx, 1046, 300, 208, "GEAR HALL →", "#24304d", "#ffd98a", 15);
  ctx.fillStyle = "#232838"; ctx.fillRect(1086, 340, 130, 124);
  ctx.strokeStyle = "#c9a24d"; ctx.lineWidth = 3; ctx.strokeRect(1086, 340, 130, 124);
  sign(ctx, 26, 436, 196, "← OBSERVATORY", "#24304d", "#ffd98a", 14);
}

/* ---------------- Smuggler's Boathouse ---------------- */
function paintBoathouse(ctx, state, t) {
  sky(ctx, [[0, "#1e2e33"], [0.7, "#2a3f42"], [1, "#16242a"]]);
  ctx.fillStyle = "#24383c";
  for (let x = 0; x < 1280; x += 106) ctx.fillRect(x, 0, 5, 520);
  ctx.fillStyle = "#12202a"; ctx.fillRect(0, 0, 1280, 40);
  for (let x = 90; x < 1280; x += 280) ctx.fillRect(x, 0, 24, 96);
  // sea window
  glow(ctx, 1150, 150, 80, "150,190,220");
  ctx.fillStyle = "#7d94b8"; ctx.fillRect(1106, 96, 92, 110);
  ctx.fillStyle = "#e8a06a"; ctx.fillRect(1106, 160, 92, 46);
  ctx.strokeStyle = "#12202a"; ctx.lineWidth = 6; ctx.strokeRect(1106, 96, 92, 110);
  ctx.beginPath(); ctx.moveTo(1152, 96); ctx.lineTo(1152, 206); ctx.stroke();
  planks(ctx, 456, "#3d3226", "#2b2118");
  // hanging ropes + pulley
  ctx.strokeStyle = "#c9a24d"; ctx.lineWidth = 5; ctx.lineCap = "round";
  for (const x of [330, 560, 900]) {
    ctx.beginPath(); ctx.moveTo(x, 40); ctx.quadraticCurveTo(x + 14, 150, x, 240); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x, 258, 15, 20, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // chalk manifest
  ctx.fillStyle = "#22303a"; ctx.fillRect(262, 172, 126, 108);
  ctx.strokeStyle = "#8a6234"; ctx.lineWidth = 4; ctx.strokeRect(262, 172, 126, 108);
  ctx.fillStyle = "#e8eef8"; ctx.font = "13.5px Georgia, serif";
  ctx.fillText("MANIFEST", 282, 198);
  ctx.font = "12.5px Georgia, serif";
  ctx.fillText("tea ..... yes", 276, 222);
  ctx.fillText("silk .... maybe", 276, 242);
  ctx.fillText("crank ... Sella's", 276, 262);
  // the half-mended boat
  const mended = state.flags.sailGiven;
  ctx.fillStyle = "#5d3d26";
  ctx.beginPath();
  ctx.moveTo(566, 392); ctx.lineTo(986, 392); ctx.lineTo(930, 458); ctx.lineTo(630, 458);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#7a5230"; ctx.fillRect(556, 376, 440, 20);
  ctx.strokeStyle = "rgba(40,26,12,0.7)"; ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(596 + i * 84, 396); ctx.lineTo(640 + i * 74, 454); ctx.stroke(); }
  ctx.fillStyle = "#ffd98a"; ctx.font = "italic bold 19px Georgia, serif";
  ctx.fillText(mended ? "“Second Dawn”" : "“Second Da—”", 700, 432);
  ctx.fillStyle = "#3d2c1e"; ctx.fillRect(770, 150, 10, 232); // mast
  if (mended) {
    ctx.fillStyle = "#e8dcc0";
    ctx.beginPath(); ctx.moveTo(782, 162); ctx.lineTo(782, 368); ctx.lineTo(946, 368); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#b8452e"; ctx.beginPath(); ctx.arc(838, 286, 17, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#c9a24d"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(782, 162); ctx.lineTo(946, 368); ctx.stroke();
  } else {
    ctx.fillStyle = "rgba(232,220,192,0.55)";
    ctx.beginPath(); ctx.moveTo(782, 162); ctx.lineTo(782, 300); ctx.lineTo(872, 300); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#8a6234"; ctx.setLineDash([7, 7]); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(782, 300); ctx.lineTo(946, 368); ctx.stroke(); ctx.setLineDash([]);
  }
  // boathouse lantern
  lanternPost(ctx, 200, 128, state.flags.lampBoat, t, 336);
  // workbench
  ctx.fillStyle = "#6b4a26"; ctx.fillRect(1008, 392, 196, 16);
  ctx.fillRect(1024, 408, 14, 56); ctx.fillRect(1172, 408, 14, 56);
  ctx.fillStyle = "#8fa3c8"; ctx.fillRect(1040, 374, 54, 18);
  gear(ctx, 1140, 376, 20, 8, 0.4, "#c97b4a");
  if (state.flags.sailGiven && !state.flags.tookCrank) {
    glow(ctx, 1090, 372, 44, "255,220,130");
    ctx.fillStyle = "#ffe6ae"; ctx.font = "bold 20px Georgia, serif"; ctx.fillText("✦", 1082, 368);
  }
  barrel(ctx, 316, 430, 0.95); barrel(ctx, 368, 438, 0.8);
  crate(ctx, 452, 410, 62, 54);
  sign(ctx, 28, 436, 186, "← FISHMARKET", "#24304d", "#ffd98a", 14);
}

/* ---------------- Clocktower Gear Hall ---------------- */
function paintGearhall(ctx, state, t) {
  sky(ctx, [[0, "#2e2a3a"], [0.7, "#3d3648"], [1, "#241f30"]]);
  ctx.strokeStyle = "rgba(14,12,22,0.55)"; ctx.lineWidth = 3;
  for (let y = 70; y < 470; y += 76) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke(); }
  ctx.fillStyle = "#1e1a28"; ctx.fillRect(0, 458, 1280, 62);
  const turning = state.flags.clockWound;
  const rot = turning ? t * 0.45 : 0;
  // background gears
  gear(ctx, 150, 170, 96, 12, rot, "#5a4a34");
  gear(ctx, 300, 96, 58, 10, -rot * 1.6, "#6d5a3a");
  gear(ctx, 1080, 140, 84, 12, -rot, "#5a4a34");
  gear(ctx, 958, 86, 46, 9, rot * 1.8, "#6d5a3a");
  // the Dawn Clock face
  glow(ctx, 670, 196, 240, "255,205,120");
  ctx.fillStyle = "#8a6c2a"; ctx.beginPath(); ctx.arc(670, 196, 158, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f6ecd2"; ctx.beginPath(); ctx.arc(670, 196, 140, 0, Math.PI * 2); ctx.fill();
  // painted dawn inside the dial
  ctx.save();
  ctx.beginPath(); ctx.arc(670, 196, 140, 0, Math.PI * 2); ctx.clip();
  const dial = ctx.createLinearGradient(0, 56, 0, 336);
  dial.addColorStop(0, "#33436e"); dial.addColorStop(0.62, "#c47a5a"); dial.addColorStop(1, "#38517a");
  ctx.fillStyle = dial; ctx.fillRect(530, 56, 280, 280);
  ctx.fillStyle = "#ffd98a"; ctx.beginPath(); ctx.arc(670, 268, 44, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#232f4d";
  ctx.beginPath(); ctx.moveTo(530, 336); ctx.lineTo(600, 268); ctx.lineTo(660, 336); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(680, 336); ctx.lineTo(756, 258); ctx.lineTo(810, 336); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#26304d"; ctx.font = "bold 25px Georgia, serif"; ctx.textAlign = "center";
  const numerals = ["XII", "III", "VI", "IX"];
  numerals.forEach((n, i) => {
    const a = i * Math.PI / 2;
    ctx.fillText(n, 670 + Math.sin(a) * 112, 196 - Math.cos(a) * 112 + 8);
  });
  ctx.textAlign = "left";
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    ctx.strokeStyle = "#26304d"; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(670 + Math.sin(a) * 124, 196 - Math.cos(a) * 124);
    ctx.lineTo(670 + Math.sin(a) * 134, 196 - Math.cos(a) * 134);
    ctx.stroke();
  }
  // hands: frozen at 4:44 until wound
  const hourA = 4.73 + (turning ? t * 0.06 : 0);
  const minA = 4.61 + (turning ? t * 0.72 : 0);
  ctx.strokeStyle = "#1c2438"; ctx.lineCap = "round";
  ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(670, 196); ctx.lineTo(670 + Math.sin(hourA) * 74, 196 - Math.cos(hourA) * 74); ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(670, 196); ctx.lineTo(670 + Math.sin(minA) * 108, 196 - Math.cos(minA) * 108); ctx.stroke();
  ctx.fillStyle = "#c9a24d"; ctx.beginPath(); ctx.arc(670, 196, 13, 0, Math.PI * 2); ctx.fill();
  sign(ctx, 566, 366, 208, "THE DAWN CLOCK", "#2b2118", "#ffd98a", 16);
  // gear socket
  ctx.fillStyle = "#241f30"; ctx.beginPath(); ctx.arc(952, 376, 72, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#8a6c2a"; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(952, 376, 72, 0, Math.PI * 2); ctx.stroke();
  if (state.flags.gearInstalled) gear(ctx, 952, 376, 54, 10, rot * 2.2, "#c97b4a");
  else {
    ctx.strokeStyle = "rgba(255,217,138,0.65)"; ctx.setLineDash([8, 8]); ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(952, 376, 52, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "#ffd98a"; ctx.font = "italic 15px Georgia, serif"; ctx.textAlign = "center";
    ctx.fillText("one gear", 952, 370); ctx.fillText("missing", 952, 390); ctx.textAlign = "left";
  }
  // crank slot
  ctx.fillStyle = "#3d3648"; ctx.fillRect(1052, 356, 92, 108);
  ctx.strokeStyle = "#8a6c2a"; ctx.lineWidth = 4; ctx.strokeRect(1052, 356, 92, 108);
  ctx.fillStyle = "#14101e"; ctx.beginPath(); ctx.arc(1098, 404, 17, 0, Math.PI * 2); ctx.fill();
  if (state.flags.crankInstalled) {
    ctx.strokeStyle = "#b9c4de"; ctx.lineWidth = 9; ctx.lineCap = "round";
    const a = turning ? t * 2.4 : -0.7;
    ctx.beginPath(); ctx.moveTo(1098, 404);
    ctx.lineTo(1098 + Math.cos(a) * 42, 404 + Math.sin(a) * 42); ctx.stroke();
    ctx.fillStyle = "#6b4a26";
    ctx.beginPath(); ctx.arc(1098 + Math.cos(a) * 48, 404 + Math.sin(a) * 48, 11, 0, Math.PI * 2); ctx.fill();
  }
  // toolbox
  ctx.fillStyle = "#7e2c3a"; ctx.fillRect(156, 414, 128, 50);
  ctx.strokeStyle = "#4c1a24"; ctx.lineWidth = 4; ctx.strokeRect(156, 414, 128, 50);
  ctx.beginPath(); ctx.arc(220, 414, 30, Math.PI, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#ffd98a"; ctx.font = "bold 13px Georgia, serif"; ctx.fillText("MIRA", 200, 444);
  // belfry stairs
  ctx.fillStyle = "#3d3648";
  for (let i = 0; i < 6; i++) ctx.fillRect(1152 + i * 18, 438 - i * 40, 140 - i * 18, 24);
  sign(ctx, 1116, 196, 152, "BELFRY ↑", "#24304d", "#ffd98a", 15);
  sign(ctx, 26, 436, 166, "← SALT CHAPEL", "#24304d", "#ffd98a", 14);
}

/* ---------------- Dawn Belfry ---------------- */
function paintBelfry(ctx, state, t) {
  const dawn = state.flags.dawnRung;
  sky(ctx, dawn
    ? [[0, "#8fc3e8"], [0.5, "#f6c98a"], [0.78, "#ffd9a0"], [1, "#c98a5a"]]
    : [[0, "#1d2a4d"], [0.48, "#5a5478"], [0.74, "#d98a62"], [1, "#8a5a4a"]]);
  if (!dawn) stars(ctx, 91, 80, 200, 0.7);
  glow(ctx, 1060, 330, dawn ? 340 : 220, dawn ? "255,220,150" : "240,180,120");
  ctx.fillStyle = dawn ? "#fff3c8" : "#f2c79b";
  ctx.beginPath(); ctx.arc(1060, 330, dawn ? 64 : 48, 0, Math.PI * 2); ctx.fill();
  harborSilhouette(ctx, 470, dawn ? "#6a7a9a" : "#232f4d", 23);
  litWindows(ctx, 61, 30, 386, 458);
  // belfry arches + columns
  ctx.fillStyle = dawn ? "#5a4a52" : "#33304a";
  ctx.fillRect(0, 0, 1280, 52);
  for (const x of [36, 392, 836, 1196]) ctx.fillRect(x, 52, 48, 412);
  ctx.beginPath(); ctx.arc(214, 56, 178, 0, Math.PI); ctx.fill();
  ctx.beginPath(); ctx.arc(614, 56, 222, 0, Math.PI); ctx.fill();
  ctx.beginPath(); ctx.arc(1016, 56, 180, 0, Math.PI); ctx.fill();
  planks(ctx, 458, "#4a3a2e", "#33261c");
  // the Dawn Bell
  const swing = dawn ? Math.sin(t * 2.2) * 0.16 : 0;
  ctx.save(); ctx.translate(650, 84); ctx.rotate(swing);
  ctx.fillStyle = "#3d2c1e"; ctx.fillRect(-150, -16, 300, 30);
  const bellGrad = ctx.createLinearGradient(-110, 0, 110, 0);
  bellGrad.addColorStop(0, "#8a6c2a"); bellGrad.addColorStop(0.38, "#e8c96a");
  bellGrad.addColorStop(0.62, "#c9a24d"); bellGrad.addColorStop(1, "#7a5a1a");
  ctx.fillStyle = bellGrad;
  ctx.beginPath();
  ctx.moveTo(-34, 14);
  ctx.quadraticCurveTo(-96, 60, -104, 196);
  ctx.quadraticCurveTo(-112, 232, -128, 240);
  ctx.lineTo(128, 240);
  ctx.quadraticCurveTo(112, 232, 104, 196);
  ctx.quadraticCurveTo(96, 60, 34, 14);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(90,64,16,0.8)"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-108, 206); ctx.quadraticCurveTo(0, 228, 108, 206); ctx.stroke();
  ctx.fillStyle = "#7a5a1a"; ctx.font = "bold 21px Georgia, serif"; ctx.textAlign = "center";
  ctx.fillText("✦ DAWN ✦", 0, 158); ctx.textAlign = "left";
  ctx.fillStyle = "#5d4a1a"; ctx.beginPath(); ctx.arc(0, 252, 17, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  if (dawn) {
    ctx.strokeStyle = "rgba(255,230,170,0.75)"; ctx.lineWidth = 4;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.arc(650, 220, 190 + i * 52 + Math.sin(t * 3) * 8, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
    }
  }
  // bell rope
  ctx.strokeStyle = "#c9a24d"; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(796, 120);
  ctx.quadraticCurveTo(786 + Math.sin(t * 1.6) * 6, 300, 796, 452); ctx.stroke();
  ctx.fillStyle = "#8a6c2a"; ctx.beginPath(); ctx.ellipse(796, 458, 13, 20, 0, 0, Math.PI * 2); ctx.fill();
  // belfry lantern
  lanternPost(ctx, 224, 122, state.flags.lampBelfry, t, 342);
  // dawn pearl on its pedestal
  ctx.fillStyle = "#4a4458"; ctx.fillRect(912, 398, 44, 66);
  ctx.fillStyle = "#5d5670"; ctx.fillRect(896, 384, 76, 18);
  if (!state.flags.pearlTaken) {
    glow(ctx, 934, 356, 86, "255,226,170");
    const pearl = ctx.createRadialGradient(922, 342, 3, 934, 356, 30);
    pearl.addColorStop(0, "#ffffff"); pearl.addColorStop(0.55, "#ffe6c8"); pearl.addColorStop(1, "#e8a87a");
    ctx.fillStyle = pearl; ctx.beginPath(); ctx.arc(934, 356, 27, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.95)"; ctx.font = "bold 18px Georgia, serif";
    ctx.fillText("✦", 958, 332);
  }
  sign(ctx, 30, 436, 216, "↓ GEAR HALL", "#24304d", "#ffd98a", 14);
}

const PAINTERS = {
  pier: paintPier,
  cottage: paintCottage,
  market: paintMarket,
  roost: paintRoost,
  tidepool: paintTidepool,
  chapel: paintChapel,
  boathouse: paintBoathouse,
  gearhall: paintGearhall,
  belfry: paintBelfry,
};

export function paintRoom(ctx, roomId, state, t) {
  const painter = PAINTERS[roomId] || paintPier;
  painter(ctx, state, t);
}

export function drawHotspotMarkers(ctx, room, state, hoverId, t, showLabels) {
  for (const spot of room.hotspots) {
    const cx = spot.x + spot.w / 2;
    const cy = Math.min(spot.y + 26, 452);
    const isHover = spot.id === hoverId;
    const pulse = 0.72 + Math.sin(t * 3.4 + spot.x) * 0.28;
    ctx.save();
    if (isHover || showLabels) {
      ctx.strokeStyle = `rgba(255,207,110,${isHover ? 0.95 : 0.5})`;
      ctx.lineWidth = isHover ? 3.4 : 2.2;
      ctx.setLineDash([9, 7]);
      ctx.strokeRect(spot.x + 3, spot.y + 3, spot.w - 6, spot.h - 6);
      ctx.setLineDash([]);
    }
    glow(ctx, cx, cy, isHover ? 30 : 19, "255,207,110");
    ctx.fillStyle = `rgba(255,230,170,${pulse})`;
    ctx.font = `${isHover ? 25 : 19}px Georgia, serif`;
    ctx.textAlign = "center";
    ctx.fillText("✦", cx, cy + 7);
    if (showLabels && !spot.exit) {
      ctx.font = "bold 14.5px Georgia, serif";
      const label = spot.label.replace(/\s*\(dark\)/, "");
      const w = ctx.measureText(label).width + 18;
      const lx = Math.max(6, Math.min(1280 - w - 6, cx - w / 2));
      const ly = Math.max(8, spot.y - 34);
      ctx.fillStyle = "rgba(16,20,36,0.88)";
      ctx.beginPath(); ctx.roundRect(lx, ly, w, 25, 7); ctx.fill();
      ctx.strokeStyle = "rgba(201,162,77,0.9)"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = "#ffd98a";
      ctx.fillText(label, lx + w / 2, ly + 17);
    }
    ctx.restore();
  }
  ctx.textAlign = "left";
}
