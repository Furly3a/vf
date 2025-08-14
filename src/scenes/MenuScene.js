class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
    this._blink = 0;
    this._scanlinesOn = false;
  }

  create() {
    const { width, height } = this.scale;

    // Background layers
    this.add.image(0, 0, 'bg-sky').setOrigin(0).setScrollFactor(0);
    this.palms = this.add.tileSprite(0, height - 64, width, 64, 'bg-palm').setOrigin(0, 0).setScrollFactor(0);
    this.sea = this.add.tileSprite(0, height - 32, width, 32, 'bg-sea').setOrigin(0, 0).setScrollFactor(0);

    this.title = this.add.text(width / 2, 50, 'Madame Soleil\nGalets of Nice', {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#1b2a41',
      align: 'center'
    }).setOrigin(0.5);

    this.subtitle = this.add.text(width / 2, 96, 'PDR — 16-bit Riviera Edition', {
      fontFamily: 'monospace', fontSize: '8px', color: '#0d2233'
    }).setOrigin(0.5);

    this.insertCoin = this.add.text(width / 2, 130, 'INSERT COIN', {
      fontFamily: 'monospace',
      fontSize: '12px',
      color: '#ff6b6b'
    }).setOrigin(0.5);

    this.controls = this.add.text(width / 2, 160, 'Arrows Move  Z Jump  X Throw  C Crouch  Enter Start  S Scanlines', {
      fontFamily: 'monospace', fontSize: '8px', color: '#1b2a41'
    }).setOrigin(0.5);

    this.time.addEvent({ delay: 500, loop: true, callback: () => {
      this._blink = 1 - this._blink;
      this.insertCoin.setAlpha(this._blink ? 1 : 0.3);
    }});

    this.input.keyboard.on('keydown-ENTER', () => this.startGame());
    this.input.keyboard.on('keydown-S', () => {
      this._scanlinesOn = !this._scanlinesOn;
      window.__toggleScanlines(this._scanlinesOn);
    });
  }

  update(time, delta) {
    this.palms.tilePositionX += 0.05 * delta;
    this.sea.tilePositionX += 0.08 * delta;
  }

  startGame() {
    this.scene.start('LevelScene', { levelIndex: 0, lives: 3, suns: 0, postcardsCollected: 0 });
  }
}