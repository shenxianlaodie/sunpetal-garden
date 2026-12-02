// Sunpetal Garden — the game loop and the wiring between input, world and
// rendering. Click a bed to plant, water or harvest; the gardener walks over
// while the action lands at once.

import { createAudio } from './audio.js';
import { CROP_ORDER, CROPS, TOOLS, VIEW_HEIGHT, VIEW_WIDTH } from './config.js';
import { createInput } from './input.js';
import { render } from './render.js';
import { applyShot } from './shots.js';
import {
  END_DAY_BUTTON, POND, buySeed, createWorld, endDay, harvestAt,
  moveGardener, plantAt, plotAt, refillCan, updateWorld, walkGardenerTo, waterAt,
} from './world.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');
const input = createInput(canvas);
const audio = createAudio();

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') || '1') || 1;
const shot = params.get('shot');
const world = createWorld(seed);
window.__garden = world;

if (shot) {
  applyShot(world, shot);
  // Let one frame draw, then tell the screenshot tool the shot is ready.
  requestAnimationFrame(() => {
    setTimeout(() => { window.__shotReady = true; }, 350);
  });
}

function pointIn(rect, x, y) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

function seedSlotRect(index) {
  return { x: 500 + index * 118, y: 644, w: 108, h: 48 };
}

function toolSlotRect(index) {
  return { x: 36 + index * 150, y: 644, w: 136, h: 48 };
}

function handleClick(click) {
  if (!world.started) {
    world.started = true;
    world.message = 'Welcome! Click a bed to plant your first seed.';
    return;
  }
  if (world.paused) return;
  const { x, y } = click;
  // Pond refills the can.
  if (pointIn(POND, x, y)) {
    refillCan(world, audio);
    return;
  }
  // End Day button.
  if (pointIn(END_DAY_BUTTON, x, y)) {
    endDay(world, audio);
    return;
  }
  // Tool slots.
  for (let i = 0; i < 3; i++) {
    if (pointIn(toolSlotRect(i), x, y)) {
      world.tool = ['seed', 'water', 'harvest'][i];
      world.message = `Tool: ${TOOLS[world.tool].name}.`;
      return;
    }
  }
  // Seed shop: click a seed bag to buy one, and select that seed.
  for (let i = 0; i < CROP_ORDER.length; i++) {
    if (pointIn(seedSlotRect(i), x, y)) {
      const cropId = CROP_ORDER[i];
      world.selectedSeed = cropId;
      world.tool = 'seed';
      if (world.seeds[cropId] === 0 || input.isDown('Shift')) {
        buySeed(world, cropId, audio);
      } else {
        world.message = `${CROPS[cropId].name} selected — ${CROPS[cropId].blurb}. Click a bed to plant.`;
      }
      return;
    }
  }
  // A garden bed: act with the current tool.
  const plot = plotAt(world, x, y);
  if (plot) {
    walkGardenerTo(world, plot.x + plot.w / 2, plot.y + plot.h + 40, 0);
    if (world.tool === 'seed') plantAt(world, plot, audio);
    else if (world.tool === 'water') waterAt(world, plot, audio);
    else harvestAt(world, plot, audio);
  }
}

function handleKeys() {
  if (input.wasPressed('p') || input.wasPressed('P')) {
    world.paused = !world.paused;
  }
  if (input.wasPressed('m') || input.wasPressed('M')) {
    const muted = audio.toggleMute();
    world.message = muted ? 'Sound off.' : 'Sound on.';
  }
  if (world.paused || !world.started) return;
  if (input.wasPressed('1')) world.tool = 'seed';
  if (input.wasPressed('2')) world.tool = 'water';
  if (input.wasPressed('3')) world.tool = 'harvest';
  if (input.wasPressed('q') || input.wasPressed('Q')) {
    const index = CROP_ORDER.indexOf(world.selectedSeed);
    world.selectedSeed = CROP_ORDER[(index + 1) % CROP_ORDER.length];
    world.tool = 'seed';
    world.message = `${CROPS[world.selectedSeed].name} selected.`;
  }
  if (input.wasPressed('n') || input.wasPressed('N')) {
    endDay(world, audio);
  }
}

let lastTime = performance.now();
let statusTick = 0;

function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  handleKeys();
  const click = input.consumeClick();
  if (click) handleClick(click);

  if (world.started && !world.paused) {
    let dx = 0;
    let dy = 0;
    if (input.isDown('a') || input.isDown('ArrowLeft')) dx -= 1;
    if (input.isDown('d') || input.isDown('ArrowRight')) dx += 1;
    if (input.isDown('w') || input.isDown('ArrowUp')) dy -= 1;
    if (input.isDown('s') || input.isDown('ArrowDown')) dy += 1;
    if (dx !== 0 || dy !== 0) {
      const length = Math.hypot(dx, dy);
      moveGardener(world, dx / length, dy / length, dt);
    } else {
      walkGardenerTo(world, world.gardener.tx, world.gardener.ty, dt);
    }
    updateWorld(world, dt);
  }
  input.endFrame();

  render(ctx, world, now / 1000);

  statusTick++;
  if (statusTick % 30 === 0) {
    statusLine.textContent = world.message;
  }
  requestAnimationFrame(frame);
}

canvas.width = VIEW_WIDTH;
canvas.height = VIEW_HEIGHT;
requestAnimationFrame(frame);
