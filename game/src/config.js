// Sunpetal Garden — tuning, crops, seasons and palette.
// Every number the game balances on lives here so the other files stay small.

export const VIEW_WIDTH = 1280;
export const VIEW_HEIGHT = 720;

// One garden day lasts this long in real seconds before the player ends it
// (the day only rolls over when the player presses End Day, so this is the
// daylight bar, not a timer that punishes).
export const DAY_LENGTH_SECONDS = 90;

// Crops: daysToRipe is in garden days. bonusSeason pays double coins.
export const CROPS = {
  sunpetal: {
    id: 'sunpetal',
    name: 'Sunpetal',
    daysToRipe: 2,
    seedCost: 1,
    sellPrice: 4,
    bonusSeason: 'Summer',
    flower: '#ffb020',
    leaf: '#3f9e4d',
    stem: '#2e7d32',
    blurb: 'Fast and sunny',
  },
  dewberry: {
    id: 'dewberry',
    name: 'Dewberry',
    daysToRipe: 3,
    seedCost: 2,
    sellPrice: 8,
    bonusSeason: 'Spring',
    flower: '#7b5cff',
    leaf: '#2f7d5b',
    stem: '#1f6b4a',
    blurb: 'Sweet spring berries',
  },
  moonmelon: {
    id: 'moonmelon',
    name: 'Moonmelon',
    daysToRipe: 4,
    seedCost: 4,
    sellPrice: 16,
    bonusSeason: 'Autumn',
    flower: '#8fd14f',
    leaf: '#2e8b57',
    stem: '#1e6b3c',
    blurb: 'Slow, big, worth it',
  },
  snowroot: {
    id: 'snowroot',
    name: 'Snowroot',
    daysToRipe: 3,
    seedCost: 3,
    sellPrice: 10,
    bonusSeason: 'Winter',
    flower: '#eef6ff',
    leaf: '#5b8fa8',
    stem: '#3d6f8e',
    blurb: 'Hardy winter roots',
  },
};

export const CROP_ORDER = ['sunpetal', 'dewberry', 'moonmelon', 'snowroot'];

export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const DAYS_PER_SEASON = 5;
export const SEASON_COLORS = {
  Spring: { sky: '#bfe8c9', grass: '#7cc47f', accent: '#ff8fb3' },
  Summer: { sky: '#ffe9a8', grass: '#69b455', accent: '#ffb020' },
  Autumn: { sky: '#ffd9a0', grass: '#c98f4e', accent: '#e07840' },
  Winter: { sky: '#cfe4f5', grass: '#a8c8b8', accent: '#7fb8dd' },
};

export const WEATHERS = ['sunny', 'cloudy', 'rainy'];

export const TOOLS = {
  seed: { id: 'seed', name: 'Seed pouch', key: '1' },
  water: { id: 'water', name: 'Watering can', key: '2' },
  harvest: { id: 'harvest', name: 'Harvest basket', key: '3' },
};

export const CAN_CAPACITY = 6;
export const GOAL_COINS = 100;

export const START_STATE = {
  coins: 12,
  seeds: { sunpetal: 6, dewberry: 3, moonmelon: 2, snowroot: 2 },
  harvested: { sunpetal: 0, dewberry: 0, moonmelon: 0, snowroot: 0 },
  earned: 0,
};
