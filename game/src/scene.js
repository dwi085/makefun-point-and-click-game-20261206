// scene.js — paints the whole scene on the canvas, all drawn in code:
// a dusk sky, the sea with three ships, the lighthouse, Mira the keeper,
// Biscuit the cat, the chest, the telescope, the dialogue bar and the
// inventory strip. No images are loaded; every pixel is drawn here.

export const VIEW = { w: 1280, h: 720 };

// Hotspots in canvas coordinates: where the player can click.
export const HOTSPOTS = [
  { id: 'lantern', label: 'The Lamp', x: 218, y: 96, r: 52 },
  { id: 'chest', label: 'Old Chest', x: 1010, y: 470, r: 58 },
  { id: 'telescope', label: 'Telescope', x: 830, y: 330, r: 48 },
  { id: 'cat', label: 'Biscuit', x: 640, y: 520, r: 34 },
  { id: 'mira', label: 'Mira', x: 480, y: 400, r: 56 },
];

// Inventory slots (bottom strip), in canvas coordinates.
export const INV_SLOTS = [
  { id: 'oil', x: 1040, y: 664 },
  { id: 'key', x: 1120, y: 664 },
];

function sky(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  g.addColorStop(0, '#1b1740');
  g.addColorStop(0.55, '#5b2a63');
  g.addColorStop(0.85, '#c65f3c');
  g.addColorStop(1, '#e89a4e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 420);
  // Stars, twinkling.
  ctx.fillStyle = '#fff8e0';
  for (let i = 0; i < 70; i++) {
    const x = (i * 173) % 1280;
    const y = (i * 97) % 260;
    const a = 0.35 + 0.45 * Math.abs(Math.sin(t / 900 + i));
    ctx.globalAlpha = a;
    ctx.fillRect(x, y, 2.4, 2.4);
  }
  ctx.globalAlpha = 1;
  // Moon.
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath();
  ctx.arc(1120, 90, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8d5a8';
  ctx.beginPath();
  ctx.arc(1108, 82, 7, 0, Math.PI * 2);
  ctx.arc(1132, 100, 5, 0, Math.PI * 2);
  ctx.fill();
}

function sea(ctx, t) {
  const g = ctx.createLinearGradient(0, 400, 0, 560);
  g.addColorStop(0, '#e89a4e');
  g.addColorStop(0.25, '#7a4a6e');
  g.addColorStop(1, '#1d2b52');
  ctx.fillStyle = g;
  ctx.fillRect(0, 400, 1280, 160);
  // Waves.
  ctx.strokeStyle = 'rgba(255,220,170,0.35)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    ctx.beginPath();
    for (let x = 0; x <= 1280; x += 16) {
      const y = 420 + row * 34 + Math.sin(x / 90 + t / 700 + row * 2) * 5;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // Three ships with lanterns, bobbing on the horizon.
  for (let s = 0; s < 3; s++) {
    const x = 700 + s * 170;
    const y = 428 + Math.sin(t / 900 + s * 2.1) * 3;
    ctx.fillStyle = '#241d33';
    ctx.beginPath();
    ctx.moveTo(x - 34, y);
    ctx.lineTo(x + 34, y);
    ctx.lineTo(x + 22, y + 14);
    ctx.lineTo(x - 22, y + 14);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#241d33';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 34);
    ctx.stroke();
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(x, y - 38, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function lighthouse(ctx, story, t) {
  // Tower.
  ctx.fillStyle = '#f3e6cf';
  ctx.beginPath();
  ctx.moveTo(150, 470);
  ctx.lineTo(176, 130);
  ctx.lineTo(262, 130);
  ctx.lineTo(288, 470);
  ctx.closePath();
  ctx.fill();
  // Red bands.
  ctx.fillStyle = '#b3402f';
  ctx.fillRect(168, 250, 102, 34);
  ctx.fillRect(160, 380, 118, 34);
  // Lamp room.
  ctx.fillStyle = '#2c2438';
  ctx.fillRect(168, 84, 102, 52);
  ctx.fillStyle = story.lampLit ? '#ffe9a8' : '#4a3f55';
  ctx.fillRect(176, 92, 86, 36);
  ctx.fillStyle = '#2c2438';
  ctx.beginPath();
  ctx.moveTo(164, 84);
  ctx.lineTo(219, 52);
  ctx.lineTo(274, 84);
  ctx.closePath();
  ctx.fill();
  // The beam, once the lamp is lit.
  if (story.lampLit) {
    const sweep = Math.sin(t / 2400) * 0.5;
    ctx.save();
    ctx.translate(219, 110);
    ctx.rotate(0.35 + sweep * 0.35);
    const beam = ctx.createLinearGradient(0, 0, 900, 0);
    beam.addColorStop(0, 'rgba(255,233,168,0.55)');
    beam.addColorStop(1, 'rgba(255,233,168,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(900, -90);
    ctx.lineTo(900, 90);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // Glow around the lamp room.
    const glow = ctx.createRadialGradient(219, 110, 8, 219, 110, 130);
    glow.addColorStop(0, 'rgba(255,233,168,0.5)');
    glow.addColorStop(1, 'rgba(255,233,168,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(219, 110, 130, 0, Math.PI * 2);
    ctx.fill();
  }
}

function cottageAndGround(ctx) {
  // Cliff ground.
  ctx.fillStyle = '#3a2b3f';
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.lineTo(1280, 470);
  ctx.lineTo(1280, 560);
  ctx.lineTo(0, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a3a4d';
  ctx.beginPath();
  ctx.moveTo(0, 520);
  ctx.lineTo(1280, 520);
  ctx.lineTo(1280, 560);
  ctx.lineTo(0, 560);
  ctx.closePath();
  ctx.fill();
  // Little cottage with a lit window.
  ctx.fillStyle = '#6e4a35';
  ctx.fillRect(940, 380, 190, 90);
  ctx.fillStyle = '#8a2f26';
  ctx.beginPath();
  ctx.moveTo(920, 384);
  ctx.lineTo(1035, 320);
  ctx.lineTo(1150, 384);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(968, 404, 34, 40);
  ctx.fillRect(1064, 404, 34, 40);
  ctx.strokeStyle = '#3a2b3f';
  ctx.lineWidth = 3;
  ctx.strokeRect(968, 404, 34, 40);
  ctx.strokeRect(1064, 404, 34, 40);
}

function chest(ctx, story) {
  const x = 1010;
  const y = 470;
  ctx.fillStyle = '#5d3a1e';
  ctx.beginPath();
  ctx.roundRect(x - 52, y - 6, 104, 52, 6);
  ctx.fill();
  ctx.fillStyle = story.chestOpen ? '#7a4f2a' : '#6e4526';
  ctx.beginPath();
  ctx.roundRect(x - 52, y - 34, 104, 34, [14, 14, 0, 0]);
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(x - 52, y - 8, 104, 6);
  ctx.fillRect(x - 8, y - 20, 16, 14);
  if (story.chestOpen) {
    // The spare lens gleams inside the open chest.
    ctx.fillStyle = '#bfe8ff';
    ctx.beginPath();
    ctx.arc(x, y - 40, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x - 5, y - 45, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function telescope(ctx) {
  ctx.strokeStyle = '#2c2438';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(830, 400);
  ctx.lineTo(806, 470);
  ctx.moveTo(830, 400);
  ctx.lineTo(854, 470);
  ctx.moveTo(830, 400);
  ctx.lineTo(830, 470);
  ctx.stroke();
  ctx.save();
  ctx.translate(830, 360);
  ctx.rotate(-0.5);
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(-14, -46, 90, 18);
  ctx.fillStyle = '#2c2438';
  ctx.fillRect(70, -48, 14, 22);
  ctx.restore();
}

function mira(ctx, t) {
  const bob = Math.sin(t / 600) * 2;
  const x = 480;
  const y = 400 + bob;
  // Coat.
  ctx.fillStyle = '#a83226';
  ctx.beginPath();
  ctx.moveTo(x - 26, y + 110);
  ctx.lineTo(x - 16, y + 10);
  ctx.lineTo(x + 16, y + 10);
  ctx.lineTo(x + 26, y + 110);
  ctx.closePath();
  ctx.fill();
  // Head + hair.
  ctx.fillStyle = '#f2c89b';
  ctx.beginPath();
  ctx.arc(x, y - 8, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2b22';
  ctx.beginPath();
  ctx.arc(x, y - 14, 21, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 21, y - 14, 8, 26);
  ctx.fillRect(x + 13, y - 14, 8, 26);
  // Scarf, fluttering.
  ctx.fillStyle = '#e8a13c';
  ctx.beginPath();
  ctx.moveTo(x - 12, y + 8);
  ctx.quadraticCurveTo(x - 44, y + 2 + bob, x - 58, y + 14);
  ctx.lineTo(x - 52, y + 24);
  ctx.quadraticCurveTo(x - 30, y + 18, x - 8, y + 16);
  ctx.closePath();
  ctx.fill();
  // Boots.
  ctx.fillStyle = '#2c2438';
  ctx.fillRect(x - 22, y + 106, 16, 10);
  ctx.fillRect(x + 6, y + 106, 16, 10);
}

function cat(ctx, t) {
  const x = 640;
  const y = 520;
  const tail = Math.sin(t / 500) * 6;
  ctx.strokeStyle = '#1f1a26';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x + 18, y - 6);
  ctx.quadraticCurveTo(x + 44, y - 22, x + 40 + tail, y - 40);
  ctx.stroke();
  ctx.fillStyle = '#1f1a26';
  ctx.beginPath();
  ctx.ellipse(x, y - 12, 22, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x - 16, y - 30, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 40);
  ctx.lineTo(x - 22, y - 52);
  ctx.lineTo(x - 18, y - 40);
  ctx.moveTo(x - 10, y - 42);
  ctx.lineTo(x - 6, y - 54);
  ctx.lineTo(x - 2, y - 42);
  ctx.fill();
  // Green eyes.
  ctx.fillStyle = '#9fe870';
  ctx.beginPath();
  ctx.arc(x - 20, y - 32, 2.4, 0, Math.PI * 2);
  ctx.arc(x - 11, y - 32, 2.4, 0, Math.PI * 2);
  ctx.fill();
}

function hotspotsOverlay(ctx, story, hoverId, t) {
  ctx.textAlign = 'center';
  ctx.font = 'bold 15px system-ui, sans-serif';
  for (const h of HOTSPOTS) {
    const pulse = 1 + 0.08 * Math.sin(t / 400);
    const isHover = hoverId === h.id;
    ctx.save();
    ctx.strokeStyle = isHover ? '#ffe9a8' : 'rgba(255,233,168,0.85)';
    ctx.lineWidth = isHover ? 3.5 : 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    // Label pill above the hotspot.
    const labelY = h.y - h.r - 16;
    const w = ctx.measureText(h.label).width + 18;
    ctx.fillStyle = 'rgba(20,16,32,0.82)';
    ctx.beginPath();
    ctx.roundRect(h.x - w / 2, labelY - 12, w, 22, 11);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.fillText(h.label, h.x, labelY + 4);
  }
  if (story.selected) {
    ctx.font = 'bold 14px system-ui, sans-serif';
    ctx.fillStyle = '#ffe9a8';
    ctx.textAlign = 'left';
    ctx.fillText(`Holding: ${story.selected === 'oil' ? 'Oil Can' : 'Brass Key'} — click a hotspot to use it`, 24, 556);
  }
}

function dialogueBar(ctx, story) {
  ctx.fillStyle = 'rgba(16,12,28,0.88)';
  ctx.beginPath();
  ctx.roundRect(16, 566, 1248, 66, 10);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '17px system-ui, sans-serif';
  ctx.textAlign = 'left';
  wrapText(ctx, story.line, 36, 592, 1208, 22);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, yy);
}

function inventoryStrip(ctx, story, hoverSlot) {
  ctx.fillStyle = 'rgba(16,12,28,0.88)';
  ctx.beginPath();
  ctx.roundRect(16, 640, 1248, 64, 10);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 32, 678);
  for (const slot of INV_SLOTS) {
    const item = story.inventory.find((i) => i.id === slot.id);
    const selected = story.selected === slot.id;
    ctx.fillStyle = selected ? '#5b4a1e' : '#2c2438';
    ctx.beginPath();
    ctx.roundRect(slot.x - 28, slot.y - 24, 56, 48, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffe9a8' : '#8a7a55';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.stroke();
    if (item) {
      drawItemIcon(ctx, item.id, slot.x, slot.y);
      ctx.fillStyle = '#ffe9a8';
      ctx.font = '13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(item.name, slot.x, slot.y + 28);
    } else {
      ctx.fillStyle = '#6a5f7a';
      ctx.font = '13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('(used)', slot.x, slot.y + 4);
    }
  }
  ctx.fillStyle = '#b9aec9';
  ctx.font = '13px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Click an item to hold it, then click a hotspot to use it.', 240, 678);
  void hoverSlot;
}

function drawItemIcon(ctx, id, x, y) {
  if (id === 'oil') {
    ctx.fillStyle = '#c9a227';
    ctx.beginPath();
    ctx.roundRect(x - 12, y - 12, 24, 24, 4);
    ctx.fill();
    ctx.fillStyle = '#2c2438';
    ctx.fillRect(x - 4, y - 20, 8, 8);
    ctx.beginPath();
    ctx.moveTo(x + 10, y - 12);
    ctx.lineTo(x + 18, y - 18);
    ctx.lineTo(x + 18, y - 4);
    ctx.lineTo(x + 10, y - 4);
    ctx.closePath();
    ctx.fill();
  } else if (id === 'key') {
    ctx.strokeStyle = '#ffd98a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x - 6, y - 6, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 14, y + 10);
    ctx.moveTo(x + 9, y + 5);
    ctx.lineTo(x + 13, y + 1);
    ctx.moveTo(x + 13, y + 9);
    ctx.lineTo(x + 17, y + 5);
    ctx.stroke();
  }
}

// Paint one frame. `t` is milliseconds since boot.
export function drawScene(ctx, story, hover, t) {
  ctx.clearRect(0, 0, VIEW.w, VIEW.h);
  sky(ctx, t);
  sea(ctx, t);
  lighthouse(ctx, story, t);
  cottageAndGround(ctx);
  chest(ctx, story);
  telescope(ctx);
  mira(ctx, t);
  cat(ctx, t);
  hotspotsOverlay(ctx, story, hover ? hover.id : null, t);
  dialogueBar(ctx, story);
  inventoryStrip(ctx, story, hover ? hover.slot : null);
}
