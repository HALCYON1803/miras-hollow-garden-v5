// Mira's Hollow V4 — settings.js: every number the garden runs on.
// One season is 21 days; each day is 75 real seconds. The market fair closes
// at the end of day 21, so everything unsold by then is worth nothing. V4
// splits the season into three real seasons — Spring days 1-7 grow at x1.5,
// Summer days 8-14 at x1.0, Autumn days 15-21 at x0.7 — and adds bed upgrades
// (level 0-2, +25% growth a level) and a watering can that upgrades from
// Lv1 (+45 moisture) to Lv2 (+70) to Lv3 (a whole 3-bed row at once).

export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 720;

export const SEASON_DAYS = 21;
export const DAY_SECONDS = 75;
export const MARKET_DAY = 21;
export const MARKET_BONUS = 1.5;

export const PLOT_COLS = 6;
export const PLOT_ROWS = 4;
export const PLOT_COUNT = PLOT_COLS * PLOT_ROWS;

// The beds are the hero; the panels frame them. A thin strip between the top
// bar and the beds carries the end-of-day receipt when one is fresh. V4 moves
// the beds right (x 208) and shrinks them a little, so Mira gets her own
// full-height column on the left — a chibi farmer needs room to be cute —
// and the strip under the beds (y 512-632) holds Pip and the message line.
// The six columns end at x 860, twelve clear pixels before the right panel.
export const GARDEN = { x: 208, y: 112, plotW: 102, plotH: 94, gapX: 8, gapY: 8 };
export const PANEL = { x: 872, y: 112, w: 384, h: 518 };
// Round 4 — vertical rhythm (measured on the round-3 market shot): the
// round-3 panel was even HORIZONTALLY but cramped VERTICALLY — the Day 21
// line touched the calendar grid (0px clear) and the HARVEST header plus
// SELL ALL touched the last seed row (0px / 1px). Every section break now
// keeps at least 6px of clear space. The panel grows to h 518 (bottom 630,
// 2px clear of the toolbar bar at 632); the extra room comes from 1px
// tighter gutters inside sections (seed pitch 23→22, harvest 17→16, ledger
// 16→14) — row heights and font sizes are unchanged.
// Right-panel grid (round 3, measured on the round-2 market shot): every
// element in the panel shares ONE inner column — left edge PANEL_INNER_X,
// right edge PANEL_RIGHT — so no section juts past another. Before this,
// the calendar was 368px wide (right edge 1254) while seed rows, Buy/Sell
// buttons and SELL ALL all ended at 1242, and the season note line ran
// 363px, 7px past the column. paint.js and layout() both build from these.
export const PANEL_PAD = 14;
export const PANEL_INNER_X = PANEL.x + PANEL_PAD;
export const PANEL_INNER_W = PANEL.w - PANEL_PAD * 2;
export const PANEL_RIGHT = PANEL.x + PANEL.w - PANEL_PAD;
// The calendar's 7 cells fit the inner column exactly: 7×48 + 6×3 = 354,
// centred with 1px to spare each side. Every Buy/Sell button is one fixed
// 60px slot, right-aligned on PANEL_RIGHT — a row with nothing to sell
// still draws its slot, greyed, so the column never has holes.
export const CAL_CELL_W = 48;
export const CAL_CELL_GAP = 3;
export const SELL_BTN_W = 60;
// Round 4 vertical offsets, all relative to PANEL.y — one chain, so no
// section can drift into the one above it. Text extents (12px sans: top
// baseline−9, bottom baseline+3; 14px bold: top baseline−10, bottom
// baseline+3): calendar grid ends +90, Day 21 text +97..+109, season
// +115..+127, seed header +133..+146, first seed row +155, last seed row
// ends +308, HARVEST header text +314..+327, SELL ALL +314..+334, first
// harvest row +340, last harvest row ends +451, ledger lines +457..+511.
// Every break between sections clears ≥6px; the panel bottom (+518)
// leaves 7px under the last ledger line.
export const PANEL_VGAP = 6;
export const CAL_HEAD_Y = 16;
export const CAL_GRID_Y = 24;
export const DAY21_Y = 106;
export const SEASON_Y = 124;
export const SEED_HEAD_Y = 143;
export const SEED_ROW_Y = 155;
export const SEED_ROW_PITCH = 22;
export const HARV_HEAD_Y = 324;
export const SELL_ALL_Y = 314;
export const HARV_ROW_Y = 340;
export const HARV_ROW_PITCH = 16;
export const LEDGER_Y = 466;
export const LEDGER_PITCH = 14;
export const TOPBAR = { h: 80 };
export const RECEIPT = { y: 82, h: 26 };
export const TOOLBAR = { y: 632, h: 72 };

// Mira's stage: her own column on the left of the beds.
export const MIRA = { x: 104, base: 612 };

export const START_COINS = 150;
export const START_SEEDS = { pea: 6, carrot: 4, sunpetal: 2, pepper: 0, melon: 0, berry: 0, squash: 0 };

// Moisture model: a bed dries a little every day; watering refills it.
export const WATER_ADD = 45;
export const WATER_ADD_LV2 = 70;
export const WATER_MAX = 100;
export const GROWTH_MOISTURE_MIN = 30;
export const WILT_MOISTURE = 15;
export const WILT_DAYS = 2;

// Lucky wheel modal: it opens over the garden's right-centre in the market
// shot, where the beds are empty or pea (the fair's wheel, at the fair).
// x 536..864 clears the right panel (starts 872) and the ripe beds on the
// left (Ember Pepper #7, Hollow Carrot #15 and #19 all end by x 530); y
// 206..516 starts exactly on row 0's bottom edge, so the row-0 beds
// (Moonmelon #4, Sprout Pea #5, the ripe bed #6) stay fully visible, and
// the bottom clears the message line (y 530), Rex's name (y 548) and the
// toolbar (y 632). The pea seedlings it covers (#10/#12/#17/#22) still
// show at bed #5 and in the cover and harvest shots, so all seven
// seedlings stay visible somewhere.
export const WHEEL_MODAL = { x: 536, y: 206, w: 328, h: 310 };
export const WHEEL_CENTER = { x: 700, y: 340 };
export const WHEEL_RADIUS = 72;
export const BED_UPGRADE_COSTS = [40, 80];
export const BED_LEVEL_GROWTH = [1, 1.25, 1.5];

// Watering-can upgrades: Lv1 -> Lv2 costs 60c (+70 moisture a pour),
// Lv2 -> Lv3 costs 120c (waters a whole 3-bed row at +70 each). Lv3 pours
// at the Lv2 rate — the upgrade buys the row, not a stronger pour.
export const CAN_UPGRADE_COSTS = [60, 120];
export const CAN_LEVELS = [1, 2, 3];

// Tools Mira can hold. The watering can is always in her hand; the spray
// bottle answers the pests Pip spots.
export const TOOL_PLANT = 'plant';
export const TOOL_WATER = 'water';
export const TOOL_HARVEST = 'harvest';
export const TOOL_CLEAR = 'clear';
export const TOOL_SPRAY = 'spray';

export const SPRAY_COST = 5;

// Cashing out: the Hollow Bank's stall window turns garden coin into real
// money at a fixed rate — 100c buys exactly $1.00 (1c = 1¢), so the dollars
// are counted in whole cents and never drift. A press of D (or the CASH OUT
// button) converts one 100c chunk at a time; the ledger counts every cent.
export const CASHOUT_CHUNK = 100;
export const CASHOUT_USD_CENTS = 100;

// Daily check-in: a 7-day ladder that repeats every week of the season.
// The rewards are small on purpose — a check-in is a hello, not a harvest:
// the whole ladder pays 100c a cycle, so three weeks of faithful mornings
// are worth 300c, about one good basket, never the season itself. Day N of
// the season claims ladder[(N-1) % 7]; the streak counts consecutive days
// claimed, and a missed day (never, in a staged run) restarts it at 1.
export const CHECKIN_LADDER = [5, 8, 10, 12, 15, 20, 30];
export const CHECKIN_CYCLE = 7;

// Lucky wheel: eight segments on a wheel at the fair. One free spin a day —
// the rule is printed on the wheel itself, so nobody has to guess. Seven
// segments pay coin, one pays a free seed (the day's crop by rotation);
// the jackpot +50c is the only big number on the wheel, and the mean spin
// is worth about 18c, so the wheel is a treat, not a second economy. The
// day's winning segment is fixed by a hash of the run's seed and the day,
// never by chance at runtime, so the same seed always spins the same prize.
export const WHEEL_SEGMENTS = [
  { label: '+5c', coins: 5 },
  { label: '+10c', coins: 10 },
  { label: '+15c', coins: 15 },
  { label: 'SEED', coins: 0, seed: true },
  { label: '+20c', coins: 20 },
  { label: '+25c', coins: 25 },
  { label: '+10c', coins: 10 },
  { label: '+50c', coins: 50 },
];
export const WHEEL_FREE_SPINS_PER_DAY = 1;

export const WEATHER = {
  sunny: { label: 'Sunny', dry: 34, growth: 1.0, color: '#f2b705' },
  cloudy: { label: 'Cloudy', dry: 20, growth: 0.85, color: '#8fa3b8' },
  rain: { label: 'Rain', dry: -60, growth: 0.7, color: '#4a90d9' },
  wind: { label: 'Windy', dry: 28, growth: 0.9, color: '#7fb069' },
};
export const WEATHER_ORDER = ['sunny', 'cloudy', 'rain', 'wind'];
