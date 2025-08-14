class LevelScene extends Phaser.Scene {
  constructor() {
    super('LevelScene');
    this.state = { levelIndex: 0, lives: 3, suns: 0, postcardsCollected: 0 };
  }

  init(data) {
    this.state.levelIndex = data?.levelIndex ?? this.state.levelIndex;
    this.state.lives = data?.lives ?? this.state.lives;
    this.state.suns = data?.suns ?? 0;
    this.state.postcardsCollected = data?.postcardsCollected ?? 0;
  }

  getPersistentState() {
    return { ...this.state };
  }

  create() {
    this.level = window.LEVELS[this.state.levelIndex];
    this.physics.world.setBounds(0, 0, this.level.worldWidth, 180);

    this.createWorld();
    this.createPlayer();
    this.createUI();
    this.createEntities();
    this.createHazards();
    this.createGoal();
    this.createInput();
    this.createCollisions();

    this.levelEndX = Math.max(this.level.worldWidth - 32, 100);

    this.events.emit('ui-lives', this.state.lives);
    this.events.emit('ui-suns', this.state.suns);

    this.levelTimeLeft = this.level.timeSeconds;
    this.events.emit('ui-time', this.levelTimeLeft);
    this.time.addEvent({ delay: 1000, loop: true, callback: () => {
      this.levelTimeLeft = Math.max(0, this.levelTimeLeft - 1);
      this.events.emit('ui-time', this.levelTimeLeft);
      if (this.levelTimeLeft === 0) {
        this.failLevel('Time Up!');
      }
    }});

    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cameras.main.setBounds(0, 0, this.level.worldWidth, 180);

    this.scene.launch('UIScene');
  }

  createWorld() {
    const { worldWidth } = this.level;

    // Background
    this.add.image(0, 0, 'bg-sky').setOrigin(0).setScrollFactor(0);
    this.bgPalms = this.add.tileSprite(0, 116, 320, 64, 'bg-palm').setOrigin(0).setScrollFactor(0.1);
    this.bgSea = this.add.tileSprite(0, 148, 320, 32, 'bg-sea').setOrigin(0).setScrollFactor(0.2);

    // Ground
    this.ground = this.physics.add.staticGroup();
    for (let x = 0; x < worldWidth; x += 32) {
      const groundTile = this.add.image(x, this.level.groundY, 'tile-ground').setOrigin(0, 0);
      this.physics.add.existing(groundTile, true);
      this.ground.add(groundTile);
    }

    // Platforms
    this.platforms = this.physics.add.staticGroup();
    for (const p of this.level.platforms) {
      const tile = this.add.image(p.x, p.y, 'tile-platform').setOrigin(0, 0);
      tile.displayWidth = p.w;
      tile.displayHeight = p.h;
      this.physics.add.existing(tile, true);
      this.platforms.add(tile);
    }
  }

  createPlayer() {
    this.player = new Player(this, 16, this.level.groundY - 16);
    this.player.body.setCollideWorldBounds(true);
  }

  createEntities() {
    // Enemies
    this.enemies = this.add.group();
    for (const e of this.level.enemies) {
      this.enemies.add(new Enemy(this, e.x, e.y, e.type));
    }

    // Collectibles
    this.collectibles = this.add.group();
    for (const s of this.level.suns) {
      this.collectibles.add(new Collectible(this, s.x, s.y, 'sun'));
    }
    for (const p of this.level.postcards) {
      this.collectibles.add(new Collectible(this, p.x, p.y, 'postcard'));
    }

    // PowerUps
    this.powerUps = this.add.group();
    for (const pu of this.level.powerUps) {
      this.powerUps.add(new PowerUp(this, pu.x, pu.y, pu.type));
    }

    // Projectiles
    this.projectiles = this.add.group();
  }

  createHazards() {
    this.hazards = this.physics.add.staticGroup();
    const o = this.level.obstacles || {};
    const add = (arr, key, ox = 0, oy = 0) => {
      if (!arr) return;
      for (const it of arr) {
        const img = this.add.image((it.x ?? it) + ox, (it.y ?? this.level.groundY - 4) + oy, key).setOrigin(0, 1);
        this.physics.add.existing(img, true);
        this.hazards.add(img);
      }
    };
    add(o.parasols, 'haz-parasol', 0, 0);
    add(o.chairs, 'haz-chair', 0, 0);
    add(o.scooters, 'haz-scooter', 0, 0);
    add(o.crates, 'haz-crate', 0, 0);

    // Waterfalls: vertical hazards
    if (o.waterfalls) {
      for (const w of o.waterfalls) {
        const img = this.add.image(w.x, w.y, 'haz-waterfall').setOrigin(0, 1);
        img.displayHeight = w.h;
        this.physics.add.existing(img, true);
        this.hazards.add(img);
      }
    }

    // Beach balls: moving bounce hazards
    this.beachBalls = this.physics.add.group();
    if (o.beachBalls) {
      for (const b of o.beachBalls) {
        const ball = this.physics.add.image(b.x, b.y, 'white-pixel').setScale(2);
        ball.setTint(0xffb703);
        ball.setCircle(1, 0, 0);
        ball.setBounce(1, 1);
        ball.setCollideWorldBounds(true);
        ball.body.onWorldBounds = true;
        ball.setVelocity(60 * (b.dir || 1), 80);
        this.beachBalls.add(ball);
      }
      this.physics.add.collider(this.beachBalls, this.ground);
      this.physics.add.collider(this.beachBalls, this.platforms);
    }
  }

  createGoal() {
    this.goal = this.physics.add.staticImage(this.level.worldWidth - 20, this.level.groundY, 'goal').setOrigin(1, 1);
  }

  createUI() {
    // UIScene is launched separately; here we just hold state
  }

  createInput() {
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys({ Z: 'Z', X: 'X', C: 'C', P: 'P', ESC: 'ESC', ENTER: 'ENTER' });

    this.input.keyboard.on('keydown-P', () => this.pauseGame());
    this.input.keyboard.on('keydown-ESC', () => this.pauseGame());
  }

  createCollisions() {
    this.physics.add.collider(this.player, this.ground);
    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.collider(this.enemies, this.ground);
    this.physics.add.collider(this.enemies, this.platforms);

    if (this.beachBalls) {
      this.physics.add.collider(this.player, this.beachBalls, () => this.onHazardHit());
    }

    // Player vs hazards
    this.physics.add.overlap(this.player, this.hazards, () => this.onHazardHit());

    // Player vs goal
    this.physics.add.overlap(this.player, this.goal, () => this.winLevel());

    // Player vs enemy (stomp)
    this.physics.add.overlap(this.player, this.enemies, (player, enemy) => {
      const e = enemy;
      if (!e.canBeStomped()) {
        this.onPlayerHitEnemy(e);
        return;
      }
      const vy = player.body.velocity.y;
      if (vy > 50 && player.y < e.y - 2) {
        // stomp
        e.destroy();
        player.setVelocityY(-140);
        this.onEnemyDefeated(e);
      } else {
        this.onPlayerHitEnemy(e);
      }
    });

    // Projectile vs enemy
    this.physics.add.overlap(this.projectiles, this.enemies, (proj, enemy) => {
      const e = enemy;
      if (e.canBeHitByProjectile()) {
        e.destroy();
        proj.destroy();
        this.onEnemyDefeated(e);
      }
    });

    // Player vs collectibles
    this.physics.add.overlap(this.player, this.collectibles, (player, col) => {
      const c = col;
      if (c.kind === 'sun') {
        c.destroy();
        this.state.suns += 1;
        this.events.emit('ui-suns', this.state.suns);
      } else if (c.kind === 'postcard') {
        c.destroy();
        this.state.postcardsCollected += 1;
      }
    });

    // Player vs powerUps
    this.physics.add.overlap(this.player, this.powerUps, (player, pu) => {
      const p = pu;
      p.applyTo(this);
      p.destroy();
      window.snd && window.snd.play('power');
    });
  }

  update(time, delta) {
    // Scroll parallax
    const cam = this.cameras.main;
    this.bgPalms.tilePositionX = cam.scrollX * 0.5;
    this.bgSea.tilePositionX = cam.scrollX * 0.8;

    // Player controls
    this.player.updateControls(this.cursors, this.keys);

    // Enemies AI + seagull stealing
    this.enemies.children.iterate((child) => {
      if (child && child.updateBehavior) child.updateBehavior(this.player, delta);
      if (child && child.enemyType === 'seagull') {
        // Chance to steal a sun nearby
        const nearSun = this.physics.overlapRect(child.x - 8, child.y - 8, 16, 16).find(b => b.gameObject && b.gameObject instanceof Collectible && b.gameObject.kind === 'sun');
        if (nearSun) {
          nearSun.gameObject.destroy();
          window.snd && window.snd.play('steal');
        }
      }
    });

    // Shooting
    if (Phaser.Input.Keyboard.JustDown(this.keys.X) && this.player.canShoot(time)) {
      this.spawnProjectile();
      this.player.markShotFired(time);
    }

    // Fail if out of world
    if (this.player.y > 240) {
      this.onPlayerFell();
    }
  }

  spawnProjectile() {
    const dir = this.player.facing;
    const isPowered = this.player.isSoccaActive();
    const px = this.player.x + dir * 8;
    const py = this.player.y - 4;
    const p = new Projectile(this, px, py, dir, isPowered);
    this.projectiles.add(p);
  }

  pauseGame() {
    this.scene.launch('PauseScene', { levelName: this.level.name });
    this.scene.pause();
  }

  onHazardHit() {
    if (this.player.takeHit(0, -100)) this.loseLife();
  }

  onPlayerHitEnemy(e) {
    if (this.player.takeHit(-Math.sign(e.x - this.player.x) * 120)) {
      this.loseLife();
    }
  }

  onPlayerFell() {
    if (this.player.takeHit(0, 0, 200)) {
      this.loseLife();
    }
  }

  loseLife() {
    this.state.lives -= 1;
    this.events.emit('ui-lives', this.state.lives);
    if (this.state.lives <= 0) {
      this.failLevel('Out of Lives');
    } else {
      // Respawn
      this.player.setPosition(16, this.level.groundY - 16);
      this.player.setVelocity(0, 0);
    }
  }

  onEnemyDefeated(e) {
    window.snd && window.snd.play('defeat');
  }

  applySpeedPowerUp() {
    this.player.giveSpeedBoost(8000);
    this.events.emit('ui-power', 'speed');
    this.time.delayedCall(8000, () => this.events.emit('ui-power', null));
  }

  applyLifePowerUp() {
    this.state.lives += 1;
    this.events.emit('ui-lives', this.state.lives);
    this.events.emit('ui-power', 'life');
    this.time.delayedCall(1000, () => this.events.emit('ui-power', null));
  }

  applySoccaPowerUp() {
    this.player.giveSocca(12000);
    this.events.emit('ui-power', 'socca');
    this.time.delayedCall(12000, () => this.events.emit('ui-power', null));
  }

  failLevel(reason) {
    window.snd && window.snd.play('fail');
    this.scene.stop('UIScene');
    this.scene.start('MenuScene');
  }

  winLevel() {
    window.snd && window.snd.play('win');
    this.scene.stop('UIScene');
    // Increase level index or loop back
    let nextIndex = this.state.levelIndex + 1;
    if (nextIndex >= window.LEVELS.length) nextIndex = 0;
    this.scene.start('LevelScene', { levelIndex: nextIndex, lives: this.state.lives, suns: this.state.suns, postcardsCollected: this.state.postcardsCollected });
  }
}