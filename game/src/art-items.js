// art-items.js — hand-drawn inventory icons, one small painting per object.

export function drawItemIcon(ctx, id) {
  ctx.save();
  ctx.translate(22, 22);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  const gold = "#e8b64c", brass = "#c9a24d", ink = "#26304d";
  switch (id) {
    case "brass-key": {
      ctx.strokeStyle = gold; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(-9, -8, 8, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-3, -2); ctx.lineTo(13, 14); ctx.stroke();
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(8, 9); ctx.lineTo(15, 5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(12, 13); ctx.lineTo(18, 10); ctx.stroke();
      break;
    }
    case "rope-coil": case "mended-sail": {
      if (id === "mended-sail") {
        ctx.fillStyle = "#e8dcc0";
        ctx.beginPath(); ctx.moveTo(-14, 14); ctx.lineTo(-10, -16); ctx.lineTo(15, 8); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#b8452e";
        ctx.beginPath(); ctx.arc(0, -2, 4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = "#c9a24d"; ctx.lineWidth = 4.5;
      for (const r of [13, 9, 5]) { ctx.beginPath(); ctx.ellipse(0, id === "mended-sail" ? 10 : 2, r, r * 0.62, 0, 0, Math.PI * 2); ctx.stroke(); }
      break;
    }
    case "oil-can": {
      ctx.fillStyle = "#7a4a22";
      ctx.beginPath(); ctx.moveTo(-11, 15); ctx.lineTo(-8, -4); ctx.lineTo(8, -4); ctx.lineTo(11, 15); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = brass; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(6, -4); ctx.lineTo(16, -15); ctx.stroke();
      ctx.beginPath(); ctx.arc(-11, 4, 6, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
      ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(0, 6, 4.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case "phosphor-matches": {
      ctx.fillStyle = "#8a3b2e"; ctx.fillRect(-14, -8, 28, 20);
      ctx.fillStyle = "#f3e9d2"; ctx.fillRect(-14, -8, 28, 6);
      ctx.strokeStyle = "#e8dcc0"; ctx.lineWidth = 3;
      for (const dx of [-7, 0, 7]) { ctx.beginPath(); ctx.moveTo(dx, -8); ctx.lineTo(dx + 3, -17); ctx.stroke(); }
      ctx.fillStyle = "#7ee08a";
      for (const dx of [-4, 3, 10]) { ctx.beginPath(); ctx.arc(dx, -18, 3, 0, Math.PI * 2); ctx.fill(); }
      break;
    }
    case "tide-chart": case "marked-chart": {
      ctx.fillStyle = "#efe3c2"; ctx.fillRect(-15, -13, 30, 26);
      ctx.strokeStyle = "#3d6f8e"; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let x = -13; x <= 13; x += 2) {
        const y = Math.sin(x * 0.55) * 4 + 2;
        if (x === -13) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.strokeStyle = "#8a6234";
      ctx.beginPath(); ctx.moveTo(-13, -9); ctx.quadraticCurveTo(0, -14, 13, -8); ctx.stroke();
      if (id === "marked-chart") {
        ctx.fillStyle = "#b8452e";
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 3 : 7;
          const px = 8 + Math.cos(a) * r, py = -6 + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.fill();
      }
      break;
    }
    case "sailcloth": {
      ctx.fillStyle = "#e8dcc0";
      ctx.beginPath(); ctx.moveTo(-15, 14); ctx.lineTo(-12, -15); ctx.lineTo(16, 10); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#b8a67e"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-12, -15); ctx.lineTo(2, 13); ctx.stroke();
      ctx.fillStyle = "#b8452e"; ctx.beginPath(); ctx.arc(-1, -3, 4.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case "dried-sardines": {
      for (const [dx, dy, rot] of [[-6, -4, -0.5], [5, 3, 0.4], [-3, 9, -0.1]]) {
        ctx.save(); ctx.translate(dx, dy); ctx.rotate(rot);
        ctx.fillStyle = "#9fb6cc";
        ctx.beginPath(); ctx.ellipse(0, 0, 13, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-18, -6); ctx.lineTo(-18, 6); ctx.closePath(); ctx.fill();
        ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(8, -1, 1.8, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      break;
    }
    case "silver-thimble": {
      ctx.fillStyle = "#cfd8e6";
      ctx.beginPath(); ctx.moveTo(-10, 14); ctx.lineTo(-8, -8); ctx.quadraticCurveTo(0, -16, 8, -8); ctx.lineTo(10, 14); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#8fa3c8";
      for (const [dx, dy] of [[-4, -4], [3, -6], [0, 2], [-5, 6], [5, 7]]) {
        ctx.beginPath(); ctx.arc(dx, dy, 1.9, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#e8eef8"; ctx.fillRect(-10, 11, 20, 4);
      break;
    }
    case "glass-lens": {
      ctx.strokeStyle = brass; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(-3, -4, 12, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "rgba(170,220,240,0.5)";
      ctx.beginPath(); ctx.arc(-3, -4, 10, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#6b4a26"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(6, 5); ctx.lineTo(15, 15); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-9, -10); ctx.lineTo(-3, -14); ctx.stroke();
      break;
    }
    case "moonpetal": {
      ctx.strokeStyle = "#3f7a4d"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(0, 16); ctx.quadraticCurveTo(-2, 4, 0, -4); ctx.stroke();
      ctx.fillStyle = "#3f7a4d";
      ctx.beginPath(); ctx.ellipse(-7, 9, 7, 3.4, -0.6, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3;
        ctx.fillStyle = i % 2 ? "#cfc4f2" : "#e6e0fb";
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * 8, -9 + Math.sin(a) * 8, 7, 4.4, a, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#ffcf6e"; ctx.beginPath(); ctx.arc(0, -9, 4.4, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case "salt-crystals": {
      ctx.fillStyle = "#eef3fa";
      for (const [dx, dy, s] of [[-8, 6, 9], [4, 2, 13], [11, 10, 7], [-2, 12, 8]]) {
        ctx.beginPath();
        ctx.moveTo(dx - s * 0.6, dy + s * 0.7); ctx.lineTo(dx, dy - s); ctx.lineTo(dx + s * 0.6, dy + s * 0.7);
        ctx.closePath(); ctx.fill();
      }
      ctx.strokeStyle = "#b9c4de"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(4, -11); ctx.lineTo(4, 11); ctx.stroke();
      break;
    }
    case "beeswax-candle": case "lit-candle": {
      ctx.fillStyle = "#f0dfae"; ctx.fillRect(-7, -4, 14, 20);
      ctx.fillStyle = "#e2c98a"; ctx.fillRect(-7, -4, 14, 5);
      ctx.strokeStyle = ink; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(0, -9); ctx.stroke();
      if (id === "lit-candle") {
        const glow = ctx.createRadialGradient(0, -14, 1, 0, -14, 17);
        glow.addColorStop(0, "rgba(255,207,110,0.9)");
        glow.addColorStop(1, "rgba(255,207,110,0)");
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, -14, 17, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ff9d3c";
        ctx.beginPath(); ctx.ellipse(0, -14, 4.6, 8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ffe6ae";
        ctx.beginPath(); ctx.ellipse(0, -12, 2.2, 4.4, 0, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case "copper-gear": {
      ctx.fillStyle = "#c97b4a";
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5;
        ctx.save(); ctx.rotate(a); ctx.fillRect(-3.4, -17, 6.8, 8); ctx.restore();
      }
      ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#33436e"; ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e8a06a";
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 2 / 5;
        ctx.beginPath(); ctx.arc(Math.cos(a) * 9, Math.sin(a) * 9, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case "crank-handle": {
      ctx.strokeStyle = "#8fa3c8"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(-13, 12); ctx.lineTo(-13, -6); ctx.lineTo(6, -6); ctx.stroke();
      ctx.fillStyle = "#6b4a26"; ctx.fillRect(4, -11, 13, 10);
      ctx.fillStyle = brass; ctx.beginPath(); ctx.arc(-13, 13, 5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case "wick-trimmer": {
      ctx.strokeStyle = "#cfd8e6"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-12, 12); ctx.lineTo(10, -12); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(12, 12); ctx.lineTo(-10, -12); ctx.stroke();
      ctx.beginPath(); ctx.arc(-13, 14, 5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(13, 14, 5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
      break;
    }
    default: {
      ctx.fillStyle = gold;
      ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}
