class UIScene extends Phaser.Scene {
  constructor() {
    super('UIScene');
    this.lives = 3;
    this.suns = 0;
    this.timeLeft = 0;
    this.powerUp = null;
  }

  create() {
    const { width } = this.scale;

    this.lifeGroup = this.add.group();
    this.sunsText = this.add.text(width / 2, 4, 'SUNS: 0', { fontFamily: 'monospace', fontSize: '8px', color: '#1b2a41' }).setOrigin(0.5, 0);
    this.timerText = this.add.text(width - 4, 4, 'TIME: 0', { fontFamily: 'monospace', fontSize: '8px', color: '#1b2a41' }).setOrigin(1, 0);
    this.powerUpIcon = this.add.image(6, 174, 'icon-speed').setOrigin(0, 1).setVisible(false);

    const level = this.scene.get('LevelScene');
    level.events.on('ui-lives', (n) => this.setLives(n));
    level.events.on('ui-suns', (n) => this.setSuns(n));
    level.events.on('ui-time', (n) => this.setTime(n));
    level.events.on('ui-power', (name) => this.setPower(name));
  }

  setLives(n) {
    this.lives = n;
    this.lifeGroup.clear(true, true);
    for (let i = 0; i < n; i++) {
      this.lifeGroup.add(this.add.image(4 + i * 14, 4, 'icon-life').setOrigin(0, 0));
    }
  }

  setSuns(n) {
    this.suns = n;
    this.sunsText.setText(`SUNS: ${n}`);
  }

  setTime(n) {
    this.timeLeft = n;
    this.timerText.setText(`TIME: ${n}`);
  }

  setPower(name) {
    this.powerUp = name;
    if (!name) {
      this.powerUpIcon.setVisible(false);
      return;
    }
    const key = name === 'speed' ? 'icon-speed' : name === 'life' ? 'icon-lifeup' : 'icon-socca';
    this.powerUpIcon.setTexture(key).setVisible(true);
  }
}