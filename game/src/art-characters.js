// art-characters.js — code-drawn people (and one gull, one cat). Each named
// soul reads by silhouette: coat colour, hat, posture and a mood face.

function shadow(ctx, x, y, w) {
  ctx.fillStyle = "rgba(5,8,18,0.35)";
  ctx.beginPath(); ctx.ellipse(x, y, w, 9, 0, 0, Math.PI * 2); ctx.fill();
}

function face(ctx, x, y, mood, skin = "#f2c79b") {
  ctx.fillStyle = skin;
  ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#26304d";
  ctx.beginPath(); ctx.arc(x - 6, y - 2, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 6, y - 2, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#8a5a3b"; ctx.lineWidth = 2; ctx.lineCap = "round";
  ctx.beginPath();
  if (mood === "happy" || mood === "proud" || mood === "relieved") ctx.arc(x, y + 4, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  else if (mood === "worried" || mood === "grumpy" || mood === "suspicious") ctx.arc(x, y + 13, 6, 1.15 * Math.PI, 1.85 * Math.PI);
  else { ctx.moveTo(x - 5, y + 8); ctx.lineTo(x + 5, y + 8); }
  ctx.stroke();
  // brows carry the readable mood
  ctx.strokeStyle = "#4a3520"; ctx.lineWidth = 2.4;
  ctx.beginPath();
  if (mood === "grumpy" || mood === "suspicious") {
    ctx.moveTo(x - 10, y - 9); ctx.lineTo(x - 2, y - 6);
    ctx.moveTo(x + 10, y - 9); ctx.lineTo(x + 2, y - 6);
  } else if (mood === "worried") {
    ctx.moveTo(x - 10, y - 6); ctx.lineTo(x - 2, y - 10);
    ctx.moveTo(x + 10, y - 6); ctx.lineTo(x + 2, y - 10);
  } else {
    ctx.moveTo(x - 10, y - 8); ctx.lineTo(x - 2, y - 8);
    ctx.moveTo(x + 2, y - 8); ctx.lineTo(x + 10, y - 8);
  }
  ctx.stroke();
}

function coat(ctx, x, feetY, h, color, trim) {
  const top = feetY - h;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 26, feetY);
  ctx.quadraticCurveTo(x - 30, top + 46, x - 17, top + 34);
  ctx.lineTo(x + 17, top + 34);
  ctx.quadraticCurveTo(x + 30, top + 46, x + 26, feetY);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = trim;
  ctx.fillRect(x - 26, feetY - 10, 52, 7);
  ctx.fillRect(x - 2.5, top + 36, 5, h - 46);
  ctx.fillStyle = "#ffd98a";
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x, top + 52 + i * 26, 3, 0, Math.PI * 2); ctx.fill(); }
  // boots
  ctx.fillStyle = "#2b2118";
  ctx.fillRect(x - 22, feetY - 4, 17, 7);
  ctx.fillRect(x + 6, feetY - 4, 17, 7);
}

function arm(ctx, x, y, x2, y2, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 11; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.fillStyle = "#f2c79b";
  ctx.beginPath(); ctx.arc(x2, y2, 6, 0, Math.PI * 2); ctx.fill();
}

export function drawWren(ctx, x, feetY, t, walking, facing, mood = "determined") {
  const bob = walking ? Math.abs(Math.sin(t * 11)) * 5 : Math.sin(t * 2) * 1.6;
  const y = feetY - bob;
  shadow(ctx, x, feetY + 4, 34);
  coat(ctx, x, y, 128, "#b8452e", "#7e2c1c"); // rust-red keeper coat
  const swing = walking ? Math.sin(t * 11) * 16 : 4;
  arm(ctx, x - 20, y - 92, x - 34, y - 48 + swing, "#9c3a26");
  arm(ctx, x + 20, y - 92, x + 36, y - 52 - swing, "#9c3a26");
  // satchel
  ctx.fillStyle = "#6b4a26";
  ctx.fillRect(x + 18, y - 62, 30, 26);
  ctx.fillStyle = "#8a6234"; ctx.fillRect(x + 18, y - 62, 30, 8);
  ctx.fillStyle = "#ffd98a"; ctx.fillRect(x + 29, y - 52, 8, 7);
  // scarf + hair + face
  ctx.fillStyle = "#2e6f6a";
  ctx.beginPath(); ctx.ellipse(x, y - 104, 21, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(x + facing * 12 - 5, y - 104, 10, 34 + Math.sin(t * 3) * 3);
  face(ctx, x, y - 122, mood === "determined" ? "calm" : mood);
  ctx.fillStyle = "#3a2a1c";
  ctx.beginPath(); ctx.arc(x, y - 130, 18, Math.PI, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x - facing * 15, y - 138, 8, 0, Math.PI * 2); ctx.fill(); // bun
  // keeper's cap
  ctx.fillStyle = "#24304d";
  ctx.beginPath(); ctx.ellipse(x, y - 140, 20, 8, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillRect(x + facing * 8, y - 142, facing * 20, 4);
  ctx.fillStyle = "#ffcf6e";
  ctx.beginPath(); ctx.arc(x, y - 146, 4, 0, Math.PI * 2); ctx.fill();
}

const NPC_LOOKS = {
  tammas: { coat: "#3d5a80", trim: "#2b4066", hat: "flat", beard: "#d8d8d8", prop: "cane" },
  odile: { coat: "#6d2e5a", trim: "#4c1f3f", hat: "wide", prop: "ledger" },
  anselm: { coat: "#5a5148", trim: "#3f382f", hat: "hood", prop: "candle" },
  sella: { coat: "#1f6f5b", trim: "#14493c", hat: "tricorn", prop: "rope" },
  mira: { coat: "#8a6c2a", trim: "#5f4a1a", hat: "goggles", prop: "wrench" },
};

export function drawNPC(ctx, id, x, feetY, t, mood) {
  const look = NPC_LOOKS[id];
  if (!look) return;
  const bob = Math.sin(t * 1.7 + x) * 1.8;
  const y = feetY - bob;
  shadow(ctx, x, feetY + 4, 34);
  coat(ctx, x, y, id === "tammas" ? 118 : 130, look.coat, look.trim);
  arm(ctx, x - 20, y - 92, x - 36, y - 50, look.coat);
  arm(ctx, x + 20, y - 92, x + 34, y - 58, look.coat);
  face(ctx, x, y - 122, mood);
  if (look.beard) {
    ctx.fillStyle = look.beard;
    ctx.beginPath(); ctx.ellipse(x, y - 104, 14, 20, 0, 0, Math.PI); ctx.fill();
  }
  ctx.fillStyle = "#24304d";
  if (look.hat === "flat") {
    ctx.beginPath(); ctx.ellipse(x, y - 138, 21, 8, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillRect(x + 8, y - 140, 22, 4);
  } else if (look.hat === "wide") {
    ctx.fillStyle = "#4c1f3f";
    ctx.beginPath(); ctx.ellipse(x, y - 136, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, y - 142, 18, 12, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffcf6e"; ctx.beginPath(); ctx.arc(x + 24, y - 140, 5, 0, Math.PI * 2); ctx.fill();
  } else if (look.hat === "hood") {
    ctx.strokeStyle = "#3f382f"; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(x, y - 122, 22, Math.PI * 0.85, Math.PI * 2.15); ctx.stroke();
  } else if (look.hat === "tricorn") {
    ctx.fillStyle = "#17352c";
    ctx.beginPath();
    ctx.moveTo(x - 30, y - 134); ctx.quadraticCurveTo(x, y - 158, x + 30, y - 134);
    ctx.quadraticCurveTo(x, y - 126, x - 30, y - 134); ctx.fill();
    ctx.fillStyle = "#ffcf6e"; ctx.beginPath(); ctx.arc(x, y - 140, 4, 0, Math.PI * 2); ctx.fill();
  } else if (look.hat === "goggles") {
    ctx.fillStyle = "#3a2a1c";
    ctx.beginPath(); ctx.arc(x, y - 130, 18, Math.PI, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#c9a24d"; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(x - 8, y - 140, 7, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 8, y - 140, 7, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "rgba(160,210,235,0.75)";
    ctx.beginPath(); ctx.arc(x - 8, y - 140, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 8, y - 140, 5.5, 0, Math.PI * 2); ctx.fill();
  }
  // signature prop in the right hand
  const hx = x + 36, hy = y - 56;
  if (look.prop === "cane") {
    ctx.strokeStyle = "#6b4a26"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(hx, hy - 8); ctx.lineTo(hx + 8, feetY); ctx.stroke();
  } else if (look.prop === "ledger") {
    ctx.fillStyle = "#f3e9d2"; ctx.fillRect(hx - 4, hy - 16, 26, 32);
    ctx.fillStyle = "#6d2e5a"; ctx.fillRect(hx - 4, hy - 16, 6, 32);
  } else if (look.prop === "wrench") {
    ctx.strokeStyle = "#b9c4de"; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + 16, hy - 22); ctx.stroke();
    ctx.beginPath(); ctx.arc(hx + 19, hy - 26, 7, 0.6, Math.PI * 1.9); ctx.stroke();
  } else if (look.prop === "rope") {
    ctx.strokeStyle = "#c9a24d"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(hx + 8, hy + 8, 13, 17, 0, 0, Math.PI * 2); ctx.stroke();
  } else if (look.prop === "candle") {
    ctx.fillStyle = "#f3e9d2"; ctx.fillRect(hx - 4, hy - 22, 9, 24);
    const flick = Math.sin(t * 13 + x) * 2;
    ctx.fillStyle = "#ffcf6e";
    ctx.beginPath(); ctx.ellipse(hx + flick * 0.4, hy - 30, 5, 9, flick * 0.06, 0, Math.PI * 2); ctx.fill();
  }
}

export function drawBiscuit(ctx, x, y, t, mood) {
  const bob = Math.sin(t * 2.4) * 3;
  shadow(ctx, x, y + 34, 40);
  ctx.fillStyle = "#eef1f6";
  ctx.beginPath(); ctx.ellipse(x, y + bob, 46, 30, -0.12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#c3cbdb";
  ctx.beginPath(); ctx.ellipse(x - 6, y - 6 + bob, 36, 20, -0.35, 0, Math.PI * 2); ctx.fill();
  // tail
  ctx.fillStyle = "#aeb9cf";
  ctx.beginPath();
  ctx.moveTo(x - 42, y + bob); ctx.lineTo(x - 78, y - 16 + bob); ctx.lineTo(x - 70, y + 14 + bob);
  ctx.closePath(); ctx.fill();
  // head + beak
  ctx.fillStyle = "#f7f9fc";
  ctx.beginPath(); ctx.arc(x + 40, y - 26 + bob, 21, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f2a33c";
  ctx.beginPath();
  ctx.moveTo(x + 56, y - 30 + bob); ctx.lineTo(x + 92, y - 20 + bob); ctx.lineTo(x + 56, y - 14 + bob);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#c0392b";
  ctx.beginPath(); ctx.arc(x + 78, y - 19 + bob, 3.4, 0, Math.PI * 2); ctx.fill();
  // eye: readable gull mood
  ctx.fillStyle = "#182036";
  ctx.beginPath(); ctx.arc(x + 44, y - 30 + bob, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#182036"; ctx.lineWidth = 3; ctx.lineCap = "round";
  ctx.beginPath();
  if (mood === "suspicious" || mood === "grumpy") { ctx.moveTo(x + 34, y - 40 + bob); ctx.lineTo(x + 52, y - 34 + bob); }
  else if (mood === "happy") { ctx.moveTo(x + 34, y - 34 + bob); ctx.lineTo(x + 52, y - 40 + bob); }
  else { ctx.moveTo(x + 34, y - 38 + bob); ctx.lineTo(x + 52, y - 38 + bob); }
  ctx.stroke();
  // legs
  ctx.strokeStyle = "#f2a33c"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x - 8, y + 26 + bob); ctx.lineTo(x - 8, y + 44); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 14, y + 26 + bob); ctx.lineTo(x + 14, y + 44); ctx.stroke();
}

export function drawMiso(ctx, x, y, t) {
  const breathe = Math.sin(t * 2.2) * 1.6;
  shadow(ctx, x, y + 16, 42);
  ctx.fillStyle = "#3c3f4d";
  ctx.beginPath(); ctx.ellipse(x, y, 44, 22 + breathe * 0.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 38, y - 14, 17, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 26, y - 26); ctx.lineTo(x + 30, y - 42); ctx.lineTo(x + 38, y - 28);
  ctx.moveTo(x + 42, y - 28); ctx.lineTo(x + 50, y - 42); ctx.lineTo(x + 54, y - 24);
  ctx.fill();
  // tail curl
  ctx.strokeStyle = "#3c3f4d"; ctx.lineWidth = 9; ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 40, y + 6);
  ctx.quadraticCurveTo(x - 66, y - 6 + Math.sin(t * 1.8) * 5, x - 52, y - 26);
  ctx.stroke();
  // sleepy eyes + nose
  ctx.strokeStyle = "#ffd98a"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(x + 32, y - 16, 4, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 46, y - 16, 4, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  ctx.fillStyle = "#e58aa5";
  ctx.beginPath(); ctx.arc(x + 40, y - 8, 2.6, 0, Math.PI * 2); ctx.fill();
}
