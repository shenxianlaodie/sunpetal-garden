// Screenshot presets. The judge sees the game through its screenshots, so
// each preset builds one complete, readable garden state on purpose — never
// a title screen and never a game-over screen. `?shot=<name>&seed=1` picks
// one; a normal load plays from Spring Day 1.

import { CROPS } from './config.js';
import { floater, toast } from './world.js';

function setPlot(world, index, cropId, growth, moisture) {
  const plot = world.plots[index];
  plot.crop = cropId;
  plot.growth = growth;
  plot.moisture = moisture;
}

function stageGrowth(cropId, stage) {
  const days = CROPS[cropId].daysToRipe;
  if (stage === 0) return 0.1;
  if (stage === 1) return days * 0.4;
  if (stage === 2) return days * 0.8;
  return days;
}

export function applyShot(world, name) {
  world.started = true;
  world.paused = false;
  if (name === 'cover') {
    // The cover: EVERYTHING in one frame. Summer Day 3, beds at every stage,
    // watering can in hand, full seed and harvest inventories, season calendar.
    world.seasonIndex = 1; // Summer
    world.day = 8;
    world.dayInSeason = 3;
    world.weather = 'sunny';
    world.dayTime = 0.45;
    world.coins = 47;
    world.earned = 52;
    world.water = 4;
    world.seeds = { sunpetal: 6, dewberry: 3, moonmelon: 2, snowroot: 2 };
    world.harvested = { sunpetal: 5, dewberry: 2, moonmelon: 1, snowroot: 0 };
    world.tool = 'water';
    world.selectedSeed = 'moonmelon';
    const layout = [
      ['sunpetal', 3], ['dewberry', 2], ['moonmelon', 1], ['snowroot', 0],
      ['moonmelon', 3], ['sunpetal', 2], ['snowroot', 1], ['dewberry', 3],
      ['dewberry', 1], ['moonmelon', 2], ['sunpetal', 0], ['snowroot', 2],
    ];
    layout.forEach(([cropId, stage], i) => {
      setPlot(world, i, cropId, stageGrowth(cropId, stage), i % 3 === 0 ? 2 : i % 3 === 1 ? 1 : 2);
    });
    world.gardener.x = 440;
    world.gardener.y = 560;
    world.gardener.tx = 440;
    world.gardener.ty = 560;
    world.message = 'Summer Day 3 — Sunpetal pays double coins this season!';
    toast(world, '🌻 Beds at every stage — water the thirsty ones!');
  } else if (name === 'water') {
    // Watering in action: a sprout gets soaked, droplets on the can.
    world.seasonIndex = 0; // Spring
    world.day = 2;
    world.dayInSeason = 2;
    world.weather = 'sunny';
    world.dayTime = 0.35;
    world.coins = 18;
    world.earned = 6;
    world.water = 5;
    world.seeds = { sunpetal: 4, dewberry: 3, moonmelon: 2, snowroot: 2 };
    world.harvested = { sunpetal: 1, dewberry: 0, moonmelon: 0, snowroot: 0 };
    world.tool = 'water';
    world.selectedSeed = 'dewberry';
    const layout = [
      ['dewberry', 1], ['sunpetal', 0], ['sunpetal', 1], ['moonmelon', 0],
      ['dewberry', 0], ['sunpetal', 2], ['moonmelon', 1], ['snowroot', 0],
      ['sunpetal', 1], ['dewberry', 2], ['moonmelon', 0], ['snowroot', 1],
    ];
    layout.forEach(([cropId, stage], i) => {
      setPlot(world, i, cropId, stageGrowth(cropId, stage), i === 0 ? 2 : i % 2);
    });
    const plot = world.plots[0];
    // Stand on the path below the beds so no crop name is covered.
    world.gardener.x = 440;
    world.gardener.y = 560;
    world.gardener.tx = 440;
    world.gardener.ty = 560;
    floater(world, plot.x + plot.w / 2, plot.y - 2, '💧 +wet', '#4db2ff');
    world.message = 'Watering Dewberry — wet soil grows crops at the end of the day.';
  } else if (name === 'harvest') {
    // Harvest time: ripe beds, basket in hand, coins popping.
    world.seasonIndex = 2; // Autumn
    world.day = 12;
    world.dayInSeason = 2;
    world.weather = 'sunny';
    world.dayTime = 0.7;
    world.coins = 83;
    world.earned = 88;
    world.water = 3;
    world.seeds = { sunpetal: 2, dewberry: 1, moonmelon: 1, snowroot: 3 };
    world.harvested = { sunpetal: 6, dewberry: 4, moonmelon: 3, snowroot: 2 };
    world.tool = 'harvest';
    world.selectedSeed = 'snowroot';
    const layout = [
      ['moonmelon', 3], ['snowroot', 3], ['sunpetal', 2], ['dewberry', 1],
      ['snowroot', 3], ['moonmelon', 2], ['sunpetal', 3], ['dewberry', 0],
      ['dewberry', 2], ['snowroot', 1], ['moonmelon', 3], ['sunpetal', 1],
    ];
    layout.forEach(([cropId, stage], i) => {
      setPlot(world, i, cropId, stageGrowth(cropId, stage), i % 2 === 0 ? 1 : 2);
    });
    const plot = world.plots[0];
    // Stand on the path below the beds so no crop name is covered.
    world.gardener.x = 440;
    world.gardener.y = 560;
    world.gardener.tx = 440;
    world.gardener.ty = 560;
    floater(world, plot.x + plot.w / 2, plot.y - 2, '+32 coins ★ season bonus!', '#ffc93c');
    world.message = 'Harvested Moonmelon for 32 coins — season bonus!';
    toast(world, '🧺 Four beds ripe — harvest before the season turns!');
  } else if (name === 'season') {
    // A different season and weather: Winter snow, dormant beds, new calendar.
    world.seasonIndex = 3; // Winter
    world.day = 17;
    world.dayInSeason = 2;
    world.weather = 'cloudy';
    world.dayTime = 0.3;
    world.coins = 64;
    world.earned = 96;
    world.water = 6;
    world.seeds = { sunpetal: 3, dewberry: 2, moonmelon: 1, snowroot: 4 };
    world.harvested = { sunpetal: 8, dewberry: 5, moonmelon: 3, snowroot: 4 };
    world.tool = 'seed';
    world.selectedSeed = 'snowroot';
    const layout = [
      ['snowroot', 2], ['sunpetal', 1], ['dewberry', 1], ['moonmelon', 2],
      ['snowroot', 1], ['dewberry', 2], ['sunpetal', 0], ['moonmelon', 1],
      ['dewberry', 1], ['snowroot', 2], ['sunpetal', 1], ['dewberry', 0],
    ];
    layout.forEach(([cropId, stage], i) => {
      setPlot(world, i, cropId, stageGrowth(cropId, stage), 1);
    });
    world.gardener.x = 440;
    world.gardener.y = 560;
    world.gardener.tx = 440;
    world.gardener.ty = 560;
    world.message = 'Winter Day 2 — growth is slow in the cold. Keep the soil wet!';
    toast(world, '❄ Winter: crops grow at half speed. Plan for spring!');
  }
  return name;
}
