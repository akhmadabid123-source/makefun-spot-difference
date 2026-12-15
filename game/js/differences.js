// Pasar Malam Twins — level table. Every difference is an explicit named
// mutation with a hit centre and radius in 600x440 scene space: fair by
// design, never a random pixel diff. Normal levels use the first seven,
// Hard levels all ten.
'use strict';

function diff(id, x, y, r, labelText) { return { id, x, y, r, label: labelText }; }

const SCENES = [
  {
    key: 'market', name: 'Night Market', icon: '🏮', color: '#8a2be2',
    differences: [
      diff('big-lantern', 92, 158, 42, 'The big lantern changed colour'),
      diff('price-board', 503, 315, 48, 'The candy price went up'),
      diff('candy-jar', 254, 336, 34, 'A candy jar vanished'),
      diff('counter-cat', 398, 332, 38, 'The counter cat slipped away'),
      diff('awning-stripe', 304, 214, 58, 'The awning stripes changed'),
      diff('extra-balloon', 560, 158, 34, 'An extra balloon appeared'),
      diff('string-lantern', 210, 74, 34, 'A string lantern is missing'),
      diff('fruit-crate', 146, 368, 52, 'Oranges became green apples'),
      diff('moon-phase', 538, 52, 38, 'The moon turned crescent'),
      diff('vendor-hat', 348, 286, 38, 'The vendor swapped hats'),
    ],
  },
  {
    key: 'harbor', name: 'Harbor Dawn', icon: '⛵', color: '#12808a',
    differences: [
      diff('lighthouse-stripe', 524, 286, 52, 'Lighthouse stripes changed colour'),
      diff('boat-sail', 244, 252, 62, 'The big sail turned violet'),
      diff('seagull', 382, 96, 34, 'A seagull flew off'),
      diff('dock-barrel', 470, 316, 36, 'A dock barrel vanished'),
      diff('harbor-flag', 538, 71, 32, 'The harbor flag flipped'),
      diff('crate-label', 390, 361, 44, 'The crate label changed'),
      diff('buoy-color', 300, 404, 32, 'The buoy turned green'),
      diff('sun-size', 108, 92, 52, 'The sun shrank'),
      diff('lighthouse-lamp', 524, 134, 30, 'The lighthouse lamp went dark'),
      diff('dock-cat', 150, 296, 36, 'The dock cat woke and left'),
    ],
  },
  {
    key: 'station', name: 'Senja Station', icon: '🚂', color: '#c96f3b',
    differences: [
      diff('station-clock', 310, 196, 42, 'The platform clock jumped'),
      diff('schedule-board', 554, 194, 44, 'The departure time changed'),
      diff('suitcase-color', 266, 406, 42, 'The suitcase changed colour'),
      diff('pigeon', 196, 424, 32, 'A pigeon wandered off'),
      diff('platform-lamp', 84, 226, 36, 'The platform lamp went dark'),
      diff('train-passenger', 281, 298, 34, 'A passenger left the train'),
      diff('sign-arrow', 172, 135, 40, 'The platform sign flipped'),
      diff('bench-book', 433, 390, 32, 'The bench book vanished'),
      diff('station-flowers', 452, 140, 40, 'The hanging blooms turned blue'),
      diff('train-stripe', 150, 337, 46, 'The train stripe turned pink'),
    ],
  },
  {
    key: 'greenhouse', name: 'Greenhouse', icon: '🌿', color: '#2f8f46',
    differences: [
      diff('butterfly-color', 392, 196, 40, 'The big butterfly turned blue'),
      diff('bench-flower', 306, 300, 36, 'A bench flower lost its head'),
      diff('sunflower-color', 492, 218, 56, 'Sunflower petals turned pink'),
      diff('hanging-pot', 300, 140, 52, 'A hanging pot dropped lower'),
      diff('watering-can', 272, 410, 44, 'The watering can turned red'),
      diff('garden-sign', 62, 252, 48, 'The garden sign changed'),
      diff('small-butterfly', 150, 210, 34, 'The small butterfly vanished'),
      diff('garden-snail', 452, 420, 38, 'A snail arrived on the path'),
      diff('greenhouse-cat', 356, 414, 36, 'The greenhouse cat left'),
      diff('monstera-pot', 108, 408, 44, 'The monstera pot changed colour'),
    ],
  },
  {
    key: 'bakery', name: 'Roti Senja Bakery', icon: '🥐', color: '#c1272d',
    differences: [
      diff('cake-cherry', 162, 240, 40, 'A cake lost its cherry'),
      diff('menu-price', 63, 324, 40, 'The croissant price changed'),
      diff('loaf-count', 322, 336, 42, 'A loaf vanished from the shelf'),
      diff('bakery-awning', 300, 168, 64, 'The awning stripes changed'),
      diff('frosting-color', 240, 252, 44, 'Frosting changed colour'),
      diff('wreath-bow', 440, 294, 38, 'The wreath bow changed colour'),
      diff('bakery-cat', 336, 340, 36, 'The window cat slipped away'),
      diff('cupcake-top', 548, 278, 38, 'The top cupcake changed colour'),
      diff('bakery-bunting', 300, 84, 44, 'A bunting flag turned violet'),
      diff('bike-flowers', 108, 352, 36, 'The bicycle basket lost its flowers'),
    ],
  },
  {
    key: 'observatory', name: 'Observatory', icon: '🔭', color: '#3d4a7a',
    differences: [
      diff('planet-ring', 508, 176, 54, 'A planet lost its ring'),
      diff('comet', 470, 66, 48, 'The comet vanished'),
      diff('telescope-angle', 356, 150, 56, 'The telescope tilted'),
      diff('chart-star', 104, 362, 42, 'A new star joined the chart'),
      diff('dome-window', 348, 368, 40, 'A dome window went dark'),
      diff('globe-color', 492, 368, 44, 'The globe turned pink'),
      diff('observatory-moon', 84, 76, 46, 'The moon turned crescent'),
      diff('planet-color', 96, 196, 42, 'A hanging planet changed colour'),
      diff('book-stack', 562, 386, 42, 'A book left the stack'),
      diff('observatory-cat', 168, 408, 36, 'The astronomer cat left'),
    ],
  },
];

// Twelve campaign levels: six scenes on Normal, then the same twins on Hard.
const LEVELS = [];
SCENES.forEach((scene, i) => {
  LEVELS.push({
    index: i, scene: scene.key, name: scene.name, icon: scene.icon, color: scene.color,
    hard: false, seconds: 180, differences: scene.differences.slice(0, 7),
  });
});
SCENES.forEach((scene, i) => {
  LEVELS.push({
    index: 6 + i, scene: scene.key, name: scene.name + ' Hard', icon: scene.icon, color: scene.color,
    hard: true, seconds: 150, differences: scene.differences.slice(0, 10),
  });
});

function levelDifferences(level) { return level.differences; }

function applyDifference(mutationSet, difference) { mutationSet.add(difference.id); return mutationSet; }

function hitTestDifference(level, foundIds, x, y) {
  let best = null, bestDist = Infinity;
  for (const d of level.differences) {
    if (foundIds.has(d.id + '@' + d.x)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = d; bestDist = dist; }
  }
  return best;
}

function differenceKey(d) { return d.id + '@' + d.x; }
