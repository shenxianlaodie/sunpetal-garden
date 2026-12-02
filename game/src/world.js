// Sunpetal Garden — the garden itself: plots, crops, days, seasons, weather
// and the coins. Rendering never changes this state; it only reads it.

import {
  CAN_CAPACITY, CROP_ORDER, CROPS, DAYS_PER_SEASON, GOAL_COINS,
  SEASONS, START_STATE,
} from './config.js';
import { makeRandom, rollWeather } from './random.js';

// Garden grid: 3 beds of 4 plots, on the left of the screen.
export const GRID = { x: 70, y: 150, plotW: 170, plotH: 105, gapX: 18, gapY: 18, cols: 4, rows: 3 };
// Right-hand panel: the pond, the weather and the goal tracker.
export const POND = { x: 860, y: 150, w: 320, h: 130 };
export const END_DAY_BUTTON = { x: 860, y: 300, w: 320, h: 56 };

export function plotRect(row, col) {
  return {
    x: GRID.x + col * (GRID.plotW + GRID.gapX),
    y: GRID.y + row * (GRID.plotH + GRID.gapY),
    w: GRID.plotW,
    h: GRID.plotH,
  };
}

export function createWorld(seed = 1) {
  const random = makeRandom(seed);
  const plots = [];
  for (let row = 0; row < GRID.rows; row++) {
    for (let col = 0; col < GRID.cols; col++) {
      plots.push({ row, col, crop: null, growth: 0, moisture: 0, ...plotRect(row, col) });
    }
  }
  return {
    seed,
    random,
    plots,
    day: 1,
    dayInSeason: 1,
    seasonIndex: 0,
    weather: 'sunny',
    dayTime: 0.25,
    coins: START_STATE.coins,
    seeds: { ...START_STATE.seeds },
    harvested: { ...START_STATE.harvested },
    earned: 0,
    water: CAN_CAPACITY,
    tool: 'seed',
    selectedSeed: 'sunpetal',
    gardener: { x: 440, y: 560, tx: 440, ty: 560, facing: 1 },
    toasts: [],
    floaters: [],
    paused: false,
    started: false,
    goalReached: false,
    message: 'Click a plot to plant. Water it, then harvest when ripe!',
  };
}

export function seasonOf(world) {
  return SEASONS[world.seasonIndex];
}

export function cropStage(plot) {
  if (!plot.crop) return -1;
  const crop = CROPS[plot.crop];
  const fraction = plot.growth / crop.daysToRipe;
  if (fraction < 0.25) return 0; // just planted
  if (fraction < 0.55) return 1; // sprout
  if (fraction < 1) return 2; // growing / budding
  return 3; // ripe
}

export function isRipe(plot) {
  return plot.crop !== null && plot.growth >= CROPS[plot.crop].daysToRipe;
}

export function sellPrice(world, cropId) {
  const crop = CROPS[cropId];
  return crop.sellPrice * (crop.bonusSeason === seasonOf(world) ? 2 : 1);
}

export function toast(world, text) {
  world.toasts.push({ text, life: 3 });
  if (world.toasts.length > 3) world.toasts.shift();
}

export function floater(world, x, y, text, color) {
  world.floaters.push({ x, y, text, color, life: 1.4 });
}

export function plotAt(world, x, y) {
  return world.plots.find((p) => x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h) || null;
}

export function plantAt(world, plot, audio) {
  if (!plot || plot.crop) return false;
  const cropId = world.selectedSeed;
  if (world.seeds[cropId] <= 0) {
    world.message = `Out of ${CROPS[cropId].name} seeds — click its seed bag to buy more.`;
    toast(world, `No ${CROPS[cropId].name} seeds left`);
    audio.error();
    return false;
  }
  world.seeds[cropId]--;
  plot.crop = cropId;
  plot.growth = 0;
  world.message = `${CROPS[cropId].name} planted. Keep its soil wet and it will grow.`;
  audio.plant();
  return true;
}

export function waterAt(world, plot, audio) {
  if (!plot) return false;
  if (world.water <= 0) {
    world.message = 'The can is empty — click the pond to refill it.';
    toast(world, 'Can is empty — refill at the pond');
    audio.error();
    return false;
  }
  if (plot.moisture >= 2) {
    world.message = 'This soil is already soaked.';
    return false;
  }
  world.water--;
  plot.moisture = 2;
  floater(world, plot.x + plot.w / 2, plot.y - 2, '💧 +wet', '#4db2ff');
  world.message = 'Watered! Wet soil grows crops at the end of the day.';
  audio.water();
  return true;
}

export function harvestAt(world, plot, audio) {
  if (!plot || !plot.crop) return false;
  if (!isRipe(plot)) {
    const left = CROPS[plot.crop].daysToRipe - plot.growth;
    world.message = `${CROPS[plot.crop].name} needs ${left.toFixed(1)} more day${left > 1 ? 's' : ''} — water it and end the day.`;
    audio.error();
    return false;
  }
  const cropId = plot.crop;
  const price = sellPrice(world, cropId);
  const bonus = CROPS[cropId].bonusSeason === seasonOf(world);
  world.coins += price;
  world.earned += price;
  world.harvested[cropId]++;
  floater(world, plot.x + plot.w / 2, plot.y - 2, `+${price} coins${bonus ? ' ★ season bonus!' : ''}`, '#ffc93c');
  world.message = `Harvested ${CROPS[cropId].name} for ${price} coins${bonus ? ' — season bonus!' : ''}.`;
  plot.crop = null;
  plot.growth = 0;
  plot.moisture = 1;
  audio.harvest();
  audio.coin();
  if (!world.goalReached && world.earned >= GOAL_COINS) {
    world.goalReached = true;
    toast(world, '🌻 Garden Master! You earned 100 coins!');
  }
  return true;
}

export function refillCan(world, audio) {
  if (world.water >= CAN_CAPACITY) {
    world.message = 'The can is already full.';
    return false;
  }
  world.water = CAN_CAPACITY;
  world.message = 'Can refilled at the pond.';
  audio.water();
  return true;
}

export function buySeed(world, cropId, audio) {
  const crop = CROPS[cropId];
  if (world.coins < crop.seedCost) {
    world.message = `Not enough coins for ${crop.name} seeds (cost ${crop.seedCost}).`;
    audio.error();
    return false;
  }
  world.coins -= crop.seedCost;
  world.seeds[cropId]++;
  world.message = `Bought 1 ${crop.name} seed for ${crop.seedCost} coin${crop.seedCost > 1 ? 's' : ''}.`;
  audio.buy();
  return true;
}

export function endDay(world, audio) {
  // Growth: a crop grows one day when its soil is wet; winter halves growth.
  // Water in the soil carries over: it dries by one level a day.
  for (const plot of world.plots) {
    if (plot.crop) {
      if (plot.moisture > 0) plot.growth += seasonOf(world) === 'Winter' ? 0.5 : 1;
      plot.moisture = Math.max(0, plot.moisture - 1);
    }
  }
  world.day++;
  world.dayInSeason++;
  if (world.dayInSeason > DAYS_PER_SEASON) {
    world.dayInSeason = 1;
    world.seasonIndex = (world.seasonIndex + 1) % SEASONS.length;
    toast(world, `🍂 A new season: ${seasonOf(world)}!`);
  }
  world.weather = rollWeather(world.random);
  if (world.weather === 'rainy') {
    for (const plot of world.plots) plot.moisture = Math.min(2, plot.moisture + 1);
    toast(world, '🌧 Rain watered every bed!');
  }
  world.dayTime = 0.1;
  world.message = `Day ${world.day} — ${seasonOf(world)}, ${world.weather}. Water thirsty crops!`;
  audio.dayEnd();
}

export function moveGardener(world, dx, dy, dt) {
  const speed = 280;
  const g = world.gardener;
  g.x = Math.max(60, Math.min(820, g.x + dx * speed * dt));
  g.y = Math.max(140, Math.min(600, g.y + dy * speed * dt));
  if (dx !== 0) g.facing = dx > 0 ? 1 : -1;
  g.tx = g.x;
  g.ty = g.y;
}

export function walkGardenerTo(world, x, y, dt) {
  const g = world.gardener;
  g.tx = Math.max(60, Math.min(820, x));
  g.ty = Math.max(140, Math.min(600, y));
  const dx = g.tx - g.x;
  const dy = g.ty - g.y;
  const distance = Math.hypot(dx, dy);
  if (distance < 4) return;
  const speed = 300 * dt;
  const step = Math.min(speed, distance);
  g.x += (dx / distance) * step;
  g.y += (dy / distance) * step;
  g.facing = dx >= 0 ? 1 : -1;
}

export function updateWorld(world, dt) {
  world.dayTime = Math.min(1, world.dayTime + dt / 90);
  for (const t of world.toasts) t.life -= dt;
  world.toasts = world.toasts.filter((t) => t.life > 0);
  for (const f of world.floaters) { f.life -= dt; f.y -= 24 * dt; }
  world.floaters = world.floaters.filter((f) => f.life > 0);
}

export function cropList() {
  return CROP_ORDER.map((id) => CROPS[id]);
}
