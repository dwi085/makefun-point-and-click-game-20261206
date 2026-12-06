// main.js — boots the game: canvas setup, mouse + keyboard input,
// the render loop, and the click routing between hotspots and the
// inventory strip. It ties story.js, scene.js and audio.js together.

import { createStory, clickHotspot, clickInventory } from './story.js';
import { drawScene, HOTSPOTS, INV_SLOTS, VIEW } from './scene.js';
import { playClick, playPickup, playUnlock, playLampLit, playPurr, playWin } from './audio.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const story = createStory();
let hover = null;
let startedAt = performance.now();

// Exposed for automated play-testing and screenshots.
window.__lanternGame = { story, HOTSPOTS, INV_SLOTS };

// Convert a mouse event to canvas coordinates (the canvas is scaled
// to fill the window, so scale the event position back).
function toCanvas(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.w,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.h,
  };
}

function hitHotspot(p) {
  return HOTSPOTS.find((h) => Math.hypot(p.x - h.x, p.y - h.y) <= h.r) ?? null;
}

function hitSlot(p) {
  return INV_SLOTS.find((s) => Math.abs(p.x - s.x) <= 30 && Math.abs(p.y - s.y) <= 26) ?? null;
}

function playSoundFor(hotspotId) {
  if (hotspotId === 'lantern' && story.lampLit) playLampLit();
  else if (hotspotId === 'chest' && story.chestOpen) playUnlock();
  else if (hotspotId === 'cat') playPurr();
  else playClick();
  if (story.won) playWin();
}

canvas.addEventListener('click', (event) => {
  const p = toCanvas(event);
  const slot = hitSlot(p);
  if (slot) {
    const item = story.inventory.find((i) => i.id === slot.id);
    if (item) {
      clickInventory(story, slot.id);
      playPickup();
    }
    return;
  }
  const hotspot = hitHotspot(p);
  if (hotspot) {
    clickHotspot(story, hotspot.id);
    playSoundFor(hotspot.id);
  }
});

canvas.addEventListener('mousemove', (event) => {
  const p = toCanvas(event);
  const hotspot = hitHotspot(p);
  const slot = hotspot ? null : hitSlot(p);
  hover = hotspot ? { id: hotspot.id } : slot ? { slot: slot.id } : null;
  canvas.style.cursor = hotspot || slot ? 'pointer' : 'default';
});

// Keyboard play: 1/2 select inventory, L/C/T/B/M click a hotspot.
document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const itemKeys = { 1: 'oil', 2: 'key' };
  if (itemKeys[key]) {
    const item = story.inventory.find((i) => i.id === itemKeys[key]);
    if (item) {
      clickInventory(story, item.id);
      playPickup();
    }
    return;
  }
  const hotspotKeys = { l: 'lantern', c: 'chest', t: 'telescope', b: 'cat', m: 'mira' };
  const hotspotId = hotspotKeys[key];
  if (hotspotId) {
    clickHotspot(story, hotspotId);
    playSoundFor(hotspotId);
  }
});

function frame(now) {
  drawScene(ctx, story, hover, now - startedAt);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
