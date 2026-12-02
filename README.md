# MIRA'S HOLLOW V5 — 21-day season, 24 beds, 7 crops, 3 seasons, day + night, bed + can upgrades, Mochi the cat, Rex the guard dog, cash out to dollars, chibi characters, lifelike plants, 4 staged shots

[![make.fun](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/HALCYON1803/miras-hollow-garden-v5/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/HALCYON1803/miras-hollow-garden-v5/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)

Mira keeps the last garden in Hollow Vale. One season is 21 days, each day
about 75 real seconds, and the market fair closes at the end of day 21 — sell
before it does, or the frost takes everything. V4 counts everything out loud:
the clock in big type, the moisture as a number on every bed, the pests by
name with their answer, the whole season on one ledger page — and now the
Hollow Bank, where spare coins earn 4% a day — and where coin turns
into dollars: the bank buys coin back at a fixed 100c = $1.00, so a
season's work ends in cash in hand as well as coins. Mira and Pip are drawn as
chibi watercolor characters this time — big heads, huge glossy eyes, strong
blush, soft brown hair — Mira 250px tall in her own column with her basket
and watering can, Pip waving beside the beds with his flower hat and his
crow, and Rex the guard dog on patrol between them, tail wagging. And the crops are LIVING
PLANTS now, not flat icons: layered veined leaves in several greens, shaded
fruit with highlights, five visibly different growth stages, each crop named
at a glance — carrot tops with orange shoulders, glossy red peppers, purple
berry clusters, big green melons, a yellow sunflower, pea pods on a vine, a
ribbed orange pumpkin — and the seedlings are big and lifelike too, one
distinct drawing per crop, while ripe fruit smells: scent wisps rise from
every ripe bed, marked with a gold ✦.

## What changed in V5 (vs V4)

- **Fix, the two flaws V4 shipped with**: the Seedling stage was one flat
  glyph shared by every crop, and the moisture was one global number
  stamped on all 24 beds (66% on cover/ledger/market, 80% on harvest).
  V5 draws the seedling seven ways, one per crop — pea twin tendrils +
  round leaves, carrot feathery tops, sunpetal round seed leaves on a pale
  stem, pepper dark stem with red-tipped leaves, moonmelon curling vine,
  frostberry blue-tinged leaves, squash big lobed leaves — with a small
  per-bed lean/size jitter, so no two crops share a drawing. Moisture is
  now genuinely per-bed: each bed has its own thirst threshold (45–94%),
  the autopilot waters beds on different days, and the soil tracks days
  since watering — the numbers differ across beds in every shot, and each
  number agrees with its bar. Stage 2 is renamed "Sprout" → "Seedling",
  so "Sprout Pea · Sprout" reads "Sprout Pea · Seedling". Nothing else
  changes: same 4 staged shots, same seed, same layout, Mira, seasons,
  bank, ledger and scores.

- **Polish (same repo, 02/12 — five asks from the user after seeing the V5
  shots)**: (1) seedlings redrawn BIGGER and more lifelike — 38–48px tall
  on a 94px bed, soil shadow and mound under each, layered veined leaves,
  distinct silhouette and colour per crop; Sprout Pea gets twin spiralling
  tendrils + three round leaves. (2) **Cash out**: the Hollow Bank buys
  coin back at a fixed **100c = $1.00** (1c = 1¢) — the gold CASH OUT
  button in the bank box, or the D key, converts one 100c chunk at a time;
  the dollars print in the top bar, the bank box, the harvest panel and
  the Season Ledger, and the staged scenes convert 50c / 100c / 100c /
  500c so every shot shows real dollars in hand. (3) **Ripe fruit
  smells**: two curling scent wisps + sparkles on every RIPE bed, a gold
  ✦ on its label, and a "✦" note in the ledger. (4) **Pip
  redrawn** to Mira's chibi standard — bigger head, huge glossy eyes with
  lashes, strong blush, visible patch stitching, a five-petal flower hat
  and his crow. (5) **Rex the guard dog** joins the garden: he barks at
  every pest Pip spots and chases the ones Mochi sleeps through, counted
  in the ledger — the second guard, beside Pip.

- **Polish round 2 (same repo, 02/12 — three more asks after the user saw
  the round-1 shots)**: (1) **every seedling shows**: the rotation never
  planted the late crops at the right age, so only 3 of the 7 seedling
  drawings appeared in the four frames — the scenes now showcase-plant
  pepper + melon + berry on day 14 (Seedlings on the night harvest
  frame), melon again day 18 and squash day 19 (Seedlings on the market
  frame), all through the real planting rule, so all seven drawings
  appear somewhere. (A first cut planted pepper on day 12 for the ledger
  frame — the state was right but the ledger is a full-screen modal, so
  the bed was never visible; showcase targets must be frames where the
  beds are on screen.) (2) **Day and night**: night is
  the last quarter of the day dial (clock.js: dayTime ≥ 0.75 × 75s) — the
  harvest shot is night (0.88), with a dark-blue sky, moon and craters
  behind Mira, stars, fireflies over the beds, a lamp post and Pip's
  glowing lantern; the HUD says ☾ NIGHT beside the seconds-to-dawn and
  the day dial fills moonlight-blue; the other three shots stay day.
  (3) **Pip and Rex redrawn again, from scratch** — the user called both
  "painfully ugly" after round 1: Pip's face was one flat straw-yellow
  disc, so it is CREAM now, a quarter bigger, with eyes a third bigger,
  big blush, a wider hat, bigger patches and a real bird for a crow;
  Rex's ears hang long and clearly floppy (dark outside, lighter inside),
  his eyes are huge, his muzzle is bigger with a shiny nose and a pink
  tongue out, and his tail is thick with a white tip.

- **Polish round 3 (same repo, 02/12 — the user cropped the market shot's
  right panel and called out the unevenness, rightly: the parent had
  approved the shots without zooming into the panel)**: the panel now has
  ONE measured inner column — left edge 886, right edge 1242 — shared by
  the calendar, the seed rows, the Buy/Sell buttons and SELL ALL, built
  from constants in settings.js, not eyeballed per section. Measured on
  the round-2 shot: the calendar was 368px wide and jutted 12px past
  everything below it (now 7×48 + 6×3 = 354, centred); the season note
  line ran 363px, 7px past the column (now "SPRING ×1.5 1–7 · SUMMER ×1.0
  8–14 · AUTUMN ×0.7 15–21", 343px); the harvest rows with x0 stock drew
  no Sell button, leaving two holes in the right column (now every row
  draws its slot, greyed when empty — clicking it is a no-op, sellOne
  returns 0 at x0); and SELL ALL painted over the last seed row's bottom
  3px (round 4 moved it to PANEL.y + 314, 6px clear of the row that ends
  at +308 — see the round-4 note below). All numbers are unchanged — same coins, USD, grades, ledger.

- **Polish round 4 (same repo, 02/12 — the user looked at the round-3
  market shot and called out the VERTICAL spacing: the HARVEST header and
  the Day 21 line still stuck to the content above them)**: round 3 fixed
  the panel horizontally but left it cramped vertically — the Day 21 line
  touched the calendar grid (0px clear) and the HARVEST header plus SELL
  ALL touched the last seed row (0px / 1px). Every section break in the
  panel now clears at least 6px, measured from the rendered pixels, not
  the code: calendar grid → Day 21 line 9px, Day 21 → season line 10px,
  season → SEED POUCH header 10px, last seed row → HARVEST header 8px
  (6px to SELL ALL), SELL ALL → first harvest row 6px, last harvest row
  → ledger 8px. The panel grows to h 518 (bottom 630, 2px clear of the
  toolbar bar at 632); the room comes from 1px tighter gutters inside
  sections (seed pitch 23→22, harvest 17→16, ledger 16→14) — row heights
  and font sizes are unchanged, and all numbers are byte-identical to
  round 3 (coins 49/173/251/925, USD $0.50/$1.00/$1.00/$5.00, grade S).

- **Polish round 5 (same repo, 02/12 — the user asked for a daily
  check-in reward and a lucky spin wheel)**: (1) **Daily check-in** — a
  7-day ladder, 5c/8c/10c/12c/15c/20c/30c (100c a cycle), one claim a day
  (G, or click the strip), a streak counter, and a claimed state for
  today. The strip lives inside the Season Ledger: seven boxes, gold when
  claimed, today outlined in gold, the label naming the cycle day, the
  streak, today's reward and the season's check-in total — and the wheel's
  season so far beside it. (2) **Lucky wheel** — eight segments (+5c,
  +10c, +15c, SEED, +20c, +25c, +10c, +50c jackpot), one free spin a day
  (F, or the SPIN button), the day's prize fixed by a hash of the run's
  seed and the day so the same seed always spins the same prize. The wheel
  opens as a modal over the garden in the market shot, its winning segment
  ringed in gold under the pointer, the result line naming the win, the
  sub-line stating the rule and the season's wheel total. Both are real
  rules in garden.js (claimCheckin/spinWheel), counted in the ledger, and
  their coins count toward the day's earnings — so the purses, the USD
  cash-outs and the grades all still reconcile. The panel is untouched:
  the strip fits in the ledger by tightening its page from a 28px row
  pitch to 26px (eleven rows, same as V4 — no row is lost), and the wheel
  modal sits over the garden's right-centre where only empty beds and pea
  seedlings stand (pea still shows at bed #5, and in the cover and
  harvest shots), so all seven seedlings stay visible and every round-4
  spacing gap stays ≥6px. Post-judging fixes (same session): the wheel
  modal carries a second sub-line with the check-in total, so the market
  shot is self-contained (the wheel is r 72 now, so the result line, both
  sub-lines and the SPIN button all fit); the winning wedge is outlined in
  gold on all three sides, not just its rim, so with two +10c segments the
  pointer + outline + result line leave no doubt which one won.

## What changed in V4 (vs V3)

- **Fix, blind-compare round (02/12)**: all three judges picked V4 but
  flagged two regressions, both fixed here — bed labels read "CropName ·
  Stage" again (V3's format, measured to fit the 102px bed, season
  multiplier moved small to the top line), and the market finale is a fair
  rush, not a failed run: day-20 grade S, 497c in the basket (V3: 466c),
  SOIL 3/5, four beds ripe (two Ember Squash, two carrots), Mochi awake by
  Mira's feet. Coins land at 1481c (V3: 1745c) — Autumn ×0.7 caps the
  season's total wealth about one pea short of what S + 466c + 1745c jointly
  need, so the coin target is reported as a miss, not staged around.
  SELL ALL now appears in all four shots (the ledger carries its own button
  in its footer), and the seed pouch reads "sells 9c", not a bare "9c".
- **Characters**: Mira and Pip redrawn as chibi watercolor — big heads, huge
  glossy eyes, strong blush, soft brown hair. Mira stands 250px tall in her
  own column left of the beds; her face reads at a glance.
- **Plants**: crops are living plants now, not flat icons — layered veined
  leaves, shaded fruit, five growth stages, each crop named at a glance.
- **Seasons**: Spring ×1.5 / Summer ×1.0 / Autumn ×0.7, shown in the top bar,
  the calendar, every bed, and the ledger.
- **Progression**: explicit unlocks (pepper day 7, melon + berry day 14),
  a 7th crop (Ember Squash, autumn-only), bed upgrades (stars on the beds),
  a watering can that levels up to a whole-row pour.
- **Mochi the garden cat**: sleeps on an empty bed, chases one pest on her
  awake mornings, counted in the ledger and the receipt.
- **Light animations**: watering splashes, growth-pop stars, harvest
  sparkles — all deterministic from the world seed, so shots reproduce.

## How to play

- **Plant** (1–7): pick a seed from the pouch, click an empty bed. Seven
  crops, from 2-day Sprout Peas to 7-day Moonmelons: fast and cheap pays this
  week, slow and dear pays at the fair. Unlocks are explicit: Ember Pepper
  opens day 7, Moonmelon and Frostberry day 14, Ember Squash only in Autumn
  (days 15–21).
- **Water** (W): Mira's watering can is always in her hand. Soil moisture
  carries between days — a soaked bed still grows tomorrow. Every bed prints
  its moisture as a number (💧62%), not just a colour. Dry beds stall, then
  wilt. Splashes fly where the can pours.
- **Spray** (V): Pip the scarecrow spots aphids, slugs and mildew 2 days
  before they land. The bed itself says the pest, the days left, and the
  answer — "🐛 APHIDS IN 2d — SPRAY: NEEM". A pest left alone 2 days eats
  half the crop and wilts the bed. Spray costs 5 coins.
- **Harvest** (H): pick ripe crops into the basket. Ripe beds wear a gold
  frame, and every harvest bursts into sparkles.
- **Sell**: at the seed stall and the basket in the right panel. The fair on
  day 21 pays 1.5x — hold your best harvest for it. SELL ALL sells the whole
  basket at once, and the Season Ledger carries its own SELL ALL button in
  its footer (the panel's button hides while the ledger covers it).
- **Seasons**: Spring (days 1–7) grows at ×1.5, Summer (8–14) at ×1.0,
  Autumn (15–21) at ×0.7. The top bar names the season and its pace, the
  calendar wears season bands, every bed prints its × tag, and the ledger
  carries a SEASON line. Plant fast in Spring, plant squash in Autumn.
- **Upgrades**: **U** upgrades the last bed clicked — 40c to Lv1 (+25%
  growth, one gold star), 80c to Lv2 (+50%, two stars). **Y** upgrades the
  watering can — 60c to Lv2 (+70 moisture a pour), 120c to Lv3 (a whole
  3-bed row at once). The toolbar shows the can's level and the next bed
  cost; the ledger counts every upgrade.
- **Mochi the garden cat**: she sleeps curled on an empty bed — and on the
  mornings she wakes, she chases ONE pest clean off the garden. The receipt
  says so ("MOCHI CHASED 1 SLUG") and the ledger counts her chases.
- **Ledger** (L): the Season Ledger — one page with every crop planted, its
  ripe day, its fair value, its status (growing / in basket / sold), the pest
  watch, the day grades, the season, the upgrades, Mochi, and the expected
  fair value. Nothing to remember.
- **Hollow Bank** (B / X): the bank in the top bar. **B** banks 100c at a
  time, up to 500c staked; every dawn pays 4% on the stake, compounded, and
  the day's receipt says how much ("DAY 8 DONE · GRADE B · BANK +12c"). **X**
  withdraws the whole stake — but forfeits the interest still pending since
  the last dawn, and the bank pays no more. Pulling out early, before the
  day-21 fair, costs real money: the pending interest plus every dawn of
  interest up to day 21. The ledger's BANK row counts it all: staked,
  +/day, total interest, and what withdrawing now would lose.
- **Cash out** (D): the bank's gold CASH OUT button, or the D key, turns
  coin into real dollars at a fixed **100c = $1.00** (1c = 1¢) — one 100c
  chunk, $1.00, per press. The dollars print in the top bar, the bank box,
  the harvest panel and the Season Ledger, and the ledger counts every coin
  converted and every cent earned. A season's work ends in cash in hand as
  well as coins.
- **N**: end the day early. Every dawn ends with a receipt in big type:
  "DAY 8 DONE · GRADE B · NEXT: HARVEST ROW 3". Rain waters every bed free.
  A crop that jumps a growth stage overnight pops a gold star on its bed.
- **Pip the scarecrow — GUARD**: stands the beds beside Mira. Crows fear him,
  and his two-day pest warning is the reason no pest is ever a surprise.
- **Rex the guard dog — GUARD**: patrols the strip under the beds, between
  the message line and Pip, tail wagging. He barks at every pest Pip spots
  — one bark per warning — and when Mochi sleeps through a morning, Rex
  takes her chase: he runs down the spotted pest before it lands. The
  ledger counts his chases beside Mochi's, and his barks beside the pest
  watch.

The season calendar, seed pouch, harvest basket and ledger are always on
screen, and every day dawns with new weather.

## Play it

```sh
node serve.ts   # then open http://localhost:8080
```

No build step, no network, no library: plain static files under `game/`
(`index.html` + ES modules in `game/src/`).

## Layout

- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with the vendored make.fun library.
- `game/src/settings.js` — every number the garden runs on (21 days, 24 beds,
  3 seasons, upgrade costs, can levels).
- `game/src/plants.js` — the 7 crops, their schedules, unlock days, and the
  5 growth stages.
- `game/src/soil.js` — soil moisture that carries between days, scored 0–5;
  growth answers to weather × season × bed level.
- `game/src/clock.js` — the 21-day ticking clock, weather, the fair countdown,
  and the three seasons.
- `game/src/pests.js` — the 3 pests, their calendar, and the spray.
- `game/src/ledger.js` — the seed stall, selling, the plant log, day grades,
  bank summary, upgrades and Mochi counts.
- `game/src/garden.js` — the garden's state and its rules, including the
  Hollow Bank, bed + can upgrades, Mochi the cat, and the particles.
- `game/src/paint.js` — every pixel on the 1280×720 canvas: chibi Mira, Pip
  and Mochi, lifelike plants in five stages, seasons, upgrades, particles.
  The art is all original vector drawing in canvas code — no stock images,
  no tracing, no watermarks.
- `game/src/controls.js` — mouse and keyboard (U upgrades a bed, Y the can).
- `game/src/scenes.js` — the 4 screenshot scenes (`?shot=cover|ledger|harvest|market`).
- `game/src/boot.js` — the page's entry point and game loop.
- `screenshots/` — four real renders of the game's own code.

Entry for the make.fun bounty
[best-gardening-game-20261201-2200](https://make.fun/bounty/best-gardening-game-20261201-2200)
("Make the best gardening game", $100). MIT licensed.
