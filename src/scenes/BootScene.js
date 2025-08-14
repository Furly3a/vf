class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    // No external assets; generate textures procedurally.
  }

  create() {
    this.generateTextures();
    this.createAnimations();
    this.scene.start('MenuScene');
  }

  generateTextures() {
    const g = this.add.graphics();

    const makeRect = (key, w, h, fill) => {
      g.clear();
      g.fillStyle(fill, 1);
      g.fillRect(0, 0, w, h);
      g.generateTexture(key, w, h);
    };

    const makeCircle = (key, r, fill) => {
      g.clear();
      g.fillStyle(fill, 1);
      g.fillCircle(r, r, r);
      g.generateTexture(key, r * 2, r * 2);
    };

    // Single white pixel fallback (first so we can use it later)
    g.clear();
    g.fillStyle(0xffffff, 1);
    g.fillRect(0, 0, 1, 1);
    g.generateTexture('white-pixel', 1, 1);

    // Background layers
    // Sky gradient
    {
      const w = 320, h = 180;
      const rt = this.make.renderTexture({ width: w, height: h, add: false });
      for (let y = 0; y < h; y++) {
        const t = y / h;
        const r = Phaser.Math.Linear(250, 110, t);
        const gcol = Phaser.Math.Linear(210, 200, t);
        const b = Phaser.Math.Linear(140, 255, t);
        rt.fill(Phaser.Display.Color.GetColor(r, gcol, b), 1, 0, y, w, 1);
      }
      rt.saveTexture('bg-sky');
      rt.destroy();
    }

    // Sea stripe tile (to be tiled)
    {
      const w = 64, h = 16;
      g.clear();
      g.fillStyle(0x2d9cdb, 1); g.fillRect(0, 0, w, h);
      g.fillStyle(0x56ccf2, 1); g.fillRect(0, 4, w, 2);
      g.fillStyle(0x1d6fa5, 1); g.fillRect(0, 8, w, 2);
      g.fillStyle(0x8ad9ff, 1); g.fillRect(0, 12, w, 1);
      g.generateTexture('bg-sea', w, h);
    }

    // Palm silhouette tile
    {
      const w = 64, h = 64;
      g.clear();
      g.fillStyle(0x0d2233, 1);
      g.fillRect(0, 0, w, h);
      g.fillStyle(0x0b1c2a, 1);
      // crude palm
      g.fillRect(10, 20, 4, 30);
      g.fillTriangle(12, 20, 0, 30, 24, 30);
      g.fillTriangle(12, 16, 0, 20, 24, 20);
      g.fillTriangle(12, 12, 0, 14, 24, 14);
      g.generateTexture('bg-palm', w, h);
    }

    // Ground tile
    {
      const w = 32, h = 16;
      g.clear();
      g.fillStyle(0x916539, 1);
      g.fillRect(0, 0, w, h);
      g.fillStyle(0xb27d47, 1);
      for (let x = 0; x < w; x += 4) {
        g.fillRect(x, 12, 2, 2);
      }
      g.generateTexture('tile-ground', w, h);
    }

    // Platform tile
    makeRect('tile-platform', 32, 8, 0x355c7d);

    // Hazard textures
    makeRect('haz-parasol', 12, 4, 0xff7f50);
    makeRect('haz-chair', 10, 6, 0x4a4a4a);
    makeRect('haz-scooter', 14, 8, 0x2b8a3e);
    makeRect('haz-crate', 12, 12, 0x8b5a2b);
    // Waterfall tile (thin, tall with stripes)
    {
      const w = 8, h = 48;
      g.clear();
      g.fillStyle(0x56ccf2, 1);
      g.fillRect(0, 0, w, h);
      g.fillStyle(0x8ad9ff, 1);
      for (let y = 0; y < h; y += 6) {
        g.fillRect(0, y, w, 2);
      }
      g.generateTexture('haz-waterfall', w, h);
    }

    // Simple goal landmark (arch)
    {
      const w = 16, h = 24;
      g.clear();
      g.fillStyle(0xd7263d, 1);
      g.fillRect(0, 0, w, h);
      g.fillStyle(0xffffff, 1);
      g.fillRect(2, 2, w - 4, h - 4);
      g.fillStyle(0x3772ff, 1);
      g.fillRect(3, 3, w - 6, h - 6);
      g.generateTexture('goal', w, h);
    }

    // Player frames (simple 12x14 body)
    for (let i = 0; i < 6; i++) {
      g.clear();
      g.fillStyle(0x5b3a21, 1); // body
      g.fillRect(2, 2, 8, 10);
      g.fillStyle(0xfad7a0, 1); // head (tanned)
      g.fillRect(4, 0, 6, 4);
      // move a leg pixel for animation
      g.fillStyle(0x332116, 1);
      g.fillRect(2 + (i % 2), 12, 3, 2);
      g.fillRect(7 - (i % 2), 12, 3, 2);
      g.generateTexture(`player_run_${i}`, 12, 14);
    }
    // Idle
    g.clear();
    g.fillStyle(0x5b3a21, 1); g.fillRect(2, 2, 8, 10);
    g.fillStyle(0xfad7a0, 1); g.fillRect(4, 0, 6, 4);
    g.fillStyle(0x332116, 1); g.fillRect(3, 12, 3, 2); g.fillRect(7, 12, 3, 2);
    g.generateTexture('player_idle', 12, 14);

    // Crouch
    g.clear();
    g.fillStyle(0x5b3a21, 1); g.fillRect(2, 6, 10, 6);
    g.fillStyle(0xfad7a0, 1); g.fillRect(4, 4, 6, 3);
    g.generateTexture('player_crouch', 12, 12);

    // Jump
    g.clear();
    g.fillStyle(0x5b3a21, 1); g.fillRect(2, 2, 8, 10);
    g.fillStyle(0xfad7a0, 1); g.fillRect(4, 0, 6, 4);
    g.fillStyle(0x332116, 1); g.fillRect(4, 12, 6, 2);
    g.generateTexture('player_jump', 12, 14);

    // Galet projectile
    g.clear();
    g.fillStyle(0x888888, 1);
    g.fillCircle(3, 3, 3);
    g.generateTexture('proj-galet', 6, 6);

    // Enemy frames
    for (let i = 0; i < 4; i++) {
      // pigeon
      g.clear();
      g.fillStyle(0x8b9bb4, 1); g.fillRect(0, 3, 10, 6);
      g.fillStyle(0xdfe6f0, 1); g.fillRect(2, 0, 6, 3);
      // wing flap
      g.fillStyle(0x73859e, 1); g.fillRect(0, i % 2 === 0 ? 2 : 1, 4, 2);
      g.generateTexture(`pigeon_${i}`, 10, 10);

      // seagull
      g.clear();
      g.fillStyle(0xffffff, 1); g.fillRect(0, 3, 12, 6);
      g.fillStyle(0xffd166, 1); g.fillRect(10, 4, 2, 2);
      g.fillStyle(0xcccccc, 1); g.fillRect(0, i % 2 === 0 ? 2 : 1, 4, 2);
      g.generateTexture(`seagull_${i}`, 12, 10);

      // tourist
      g.clear();
      g.fillStyle(0xf1c27d, 1); g.fillRect(3, 0, 6, 4);
      g.fillStyle(0x3772ff, 1); g.fillRect(2, 4, 8, 8);
      g.fillStyle(0x222222, 1); g.fillRect(2 + (i % 2), 12, 3, 2); g.fillRect(7 - (i % 2), 12, 3, 2);
      g.generateTexture(`tourist_${i}`, 12, 14);
    }

    // Suns (collectible)
    for (let i = 0; i < 4; i++) {
      const r = 5;
      const texW = r * 2 + 6, texH = r * 2 + 6;
      const rt = this.make.renderTexture({ width: texW, height: texH, add: false });
      const cx = r + 3, cy = r + 3;
      rt.draw('white-pixel', cx, cy);
      const gr = this.add.graphics();
      gr.clear();
      gr.fillStyle(0xffdd00, 1);
      gr.fillCircle(cx, cy, r);
      gr.generateTexture(`sun_${i}`, texW, texH);
      gr.destroy();
      rt.destroy();
    }

    // Postcard collectible
    g.clear();
    g.fillStyle(0xffffff, 1); g.fillRect(0, 0, 12, 8);
    g.fillStyle(0xff6b6b, 1); g.fillRect(1, 1, 10, 3);
    g.fillStyle(0x1dd3b0, 1); g.fillRect(1, 5, 10, 2);
    g.generateTexture('postcard', 12, 8);

    // UI icons
    g.clear(); g.fillStyle(0xfad7a0, 1); g.fillRect(2, 1, 8, 6); g.fillStyle(0x5b3a21,1); g.fillRect(3, 7, 6, 6);
    g.generateTexture('icon-life', 12, 12);

    makeRect('icon-speed', 10, 10, 0xff7f50);
    makeRect('icon-lifeup', 10, 10, 0x7cff7c);
    makeRect('icon-socca', 10, 10, 0xffe066);
  }

  createAnimations() {
    const anim = this.anims;

    anim.create({ key: 'player-run', frames: [0,1,2,3,4,5].map(i => ({ key: `player_run_${i}` })), frameRate: 10, repeat: -1 });
    anim.create({ key: 'player-idle', frames: [{ key: 'player_idle' }], frameRate: 1, repeat: -1 });
    anim.create({ key: 'player-jump', frames: [{ key: 'player_jump' }], frameRate: 1, repeat: -1 });
    anim.create({ key: 'player-crouch', frames: [{ key: 'player_crouch' }], frameRate: 1, repeat: -1 });

    anim.create({ key: 'pigeon-fly', frames: [0,1,2,3].map(i => ({ key: `pigeon_${i}` })), frameRate: 8, repeat: -1 });
    anim.create({ key: 'seagull-fly', frames: [0,1,2,3].map(i => ({ key: `seagull_${i}` })), frameRate: 8, repeat: -1 });
    anim.create({ key: 'tourist-walk', frames: [0,1,2,3].map(i => ({ key: `tourist_${i}` })), frameRate: 6, repeat: -1 });

    anim.create({ key: 'sun-spin', frames: [0,1,2,3].map(i => ({ key: `sun_${i}` })), frameRate: 6, repeat: -1 });
  }
}