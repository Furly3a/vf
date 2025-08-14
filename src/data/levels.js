(function(){
  const meters = (tiles) => tiles * 16;

  window.LEVELS = [
    {
      id: 1,
      name: 'Promenade des Anglais',
      goalLandmark: 'Hotel Negresco',
      theme: 'promenade',
      timeSeconds: 120,
      worldWidth: meters(220),
      groundY: 150,
      platforms: [
        { x: meters(10), y: 140, w: meters(12), h: 8 },
        { x: meters(28), y: 125, w: meters(10), h: 8 },
        { x: meters(48), y: 135, w: meters(12), h: 8 },
        { x: meters(72), y: 120, w: meters(8), h: 8 },
        { x: meters(96), y: 130, w: meters(12), h: 8 },
        { x: meters(122), y: 115, w: meters(14), h: 8 },
        { x: meters(160), y: 135, w: meters(10), h: 8 }
      ],
      obstacles: {
        parasols: [ { x: meters(18), y: 148 }, { x: meters(90), y: 148 } ],
        chairs: [ { x: meters(40), y: 148 }, { x: meters(110), y: 148 } ],
        scooters: [ { x: meters(60), y: 148 } ],
        beachBalls: [ { x: meters(30), y: 20, dir: 1 }, { x: meters(70), y: 20, dir: -1 } ]
      },
      enemies: [
        { type: 'pigeon', x: meters(26), y: 100 },
        { type: 'pigeon', x: meters(55), y: 90 },
        { type: 'seagull', x: meters(85), y: 40 },
        { type: 'tourist', x: meters(100), y: 148 },
        { type: 'pigeon', x: meters(140), y: 95 }
      ],
      suns: [
        { x: meters(12), y: 120 }, { x: meters(14), y: 110 }, { x: meters(16), y: 100 },
        { x: meters(32), y: 108 }, { x: meters(52), y: 100 }, { x: meters(74), y: 95 },
        { x: meters(100), y: 90 }, { x: meters(130), y: 105 }, { x: meters(150), y: 92 }
      ],
      postcards: [
        { x: meters(36), y: 85 }, { x: meters(88), y: 78 }, { x: meters(165), y: 82 }
      ],
      powerUps: [
        { type: 'speed', x: meters(50), y: 110 },
        { type: 'life', x: meters(118), y: 105 },
        { type: 'socca', x: meters(155), y: 100 }
      ]
    },
    {
      id: 2,
      name: 'Port of Nice',
      goalLandmark: 'Lighthouse',
      theme: 'port',
      timeSeconds: 120,
      worldWidth: meters(240),
      groundY: 150,
      platforms: [
        { x: meters(14), y: 130, w: meters(10), h: 8 },
        { x: meters(36), y: 120, w: meters(12), h: 8 },
        { x: meters(58), y: 110, w: meters(10), h: 8 },
        { x: meters(82), y: 100, w: meters(14), h: 8 },
        { x: meters(120), y: 115, w: meters(10), h: 8 },
        { x: meters(160), y: 125, w: meters(12), h: 8 }
      ],
      obstacles: {
        crates: [ { x: meters(30), y: 148 }, { x: meters(68), y: 148 } ],
        beachBalls: [ { x: meters(45), y: 15, dir: 1 } ]
      },
      enemies: [
        { type: 'seagull', x: meters(28), y: 40 },
        { type: 'seagull', x: meters(60), y: 50 },
        { type: 'pigeon', x: meters(90), y: 90 },
        { type: 'tourist', x: meters(110), y: 148 }
      ],
      suns: [
        { x: meters(20), y: 115 }, { x: meters(42), y: 105 }, { x: meters(64), y: 95 },
        { x: meters(86), y: 88 }, { x: meters(120), y: 95 }, { x: meters(150), y: 110 }
      ],
      postcards: [
        { x: meters(52), y: 92 }, { x: meters(102), y: 82 }, { x: meters(170), y: 98 }
      ],
      powerUps: [
        { type: 'speed', x: meters(40), y: 110 },
        { type: 'socca', x: meters(100), y: 100 }
      ]
    },
    {
      id: 3,
      name: 'Colline du Château',
      goalLandmark: 'Castle Ruins',
      theme: 'castle',
      timeSeconds: 130,
      worldWidth: meters(260),
      groundY: 150,
      platforms: [
        { x: meters(18), y: 135, w: meters(12), h: 8 },
        { x: meters(40), y: 125, w: meters(12), h: 8 },
        { x: meters(62), y: 115, w: meters(12), h: 8 },
        { x: meters(84), y: 105, w: meters(12), h: 8 },
        { x: meters(106), y: 95, w: meters(12), h: 8 },
        { x: meters(128), y: 85, w: meters(12), h: 8 },
        { x: meters(160), y: 100, w: meters(12), h: 8 }
      ],
      obstacles: {
        waterfalls: [ { x: meters(70), y: 150, h: 60 } ]
      },
      enemies: [
        { type: 'tourist', x: meters(50), y: 148 },
        { type: 'pigeon', x: meters(90), y: 90 },
        { type: 'pigeon', x: meters(120), y: 80 }
      ],
      suns: [
        { x: meters(22), y: 120 }, { x: meters(44), y: 110 }, { x: meters(66), y: 100 },
        { x: meters(88), y: 90 }, { x: meters(110), y: 80 }, { x: meters(132), y: 70 }
      ],
      postcards: [
        { x: meters(60), y: 98 }, { x: meters(118), y: 76 }, { x: meters(180), y: 85 }
      ],
      powerUps: [
        { type: 'life', x: meters(140), y: 92 },
        { type: 'socca', x: meters(170), y: 90 }
      ]
    },
    {
      id: 101,
      name: 'Cours Saleya Market (Bonus)',
      goalLandmark: 'Flower Stall',
      theme: 'market',
      timeSeconds: 45,
      worldWidth: meters(140),
      groundY: 150,
      platforms: [],
      obstacles: {},
      enemies: [ { type: 'seagull', x: meters(30), y: 40 }, { type: 'seagull', x: meters(70), y: 35 } ],
      suns: [ { x: meters(20), y: 120 }, { x: meters(40), y: 110 }, { x: meters(60), y: 100 } ],
      postcards: [ { x: meters(50), y: 90 }, { x: meters(90), y: 85 }, { x: meters(120), y: 80 } ],
      powerUps: [ { type: 'speed', x: meters(80), y: 105 } ]
    },
    {
      id: 102,
      name: 'Place Masséna (Bonus)',
      goalLandmark: 'Fountain',
      theme: 'massenna',
      timeSeconds: 50,
      worldWidth: meters(160),
      groundY: 150,
      platforms: [ { x: meters(30), y: 125, w: meters(10), h: 8 }, { x: meters(60), y: 115, w: meters(10), h: 8 } ],
      obstacles: { },
      enemies: [ { type: 'pigeon', x: meters(40), y: 100 }, { type: 'tourist', x: meters(70), y: 148 } ],
      suns: [ { x: meters(34), y: 110 }, { x: meters(66), y: 100 }, { x: meters(90), y: 105 } ],
      postcards: [ { x: meters(44), y: 98 }, { x: meters(80), y: 92 }, { x: meters(120), y: 88 } ],
      powerUps: [ { type: 'socca', x: meters(100), y: 100 } ]
    }
  ];
})();