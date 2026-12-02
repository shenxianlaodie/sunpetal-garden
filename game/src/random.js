// A tiny seeded random generator (mulberry32) so screenshot presets and
// weather rolls are reproducible from one seed number.

export function makeRandom(seed) {
  let state = seed >>> 0;
  return function random() {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick(random, list) {
  return list[Math.floor(random() * list.length)];
}

export function rollWeather(random) {
  const roll = random();
  if (roll < 0.6) return 'sunny';
  if (roll < 0.85) return 'cloudy';
  return 'rainy';
}
