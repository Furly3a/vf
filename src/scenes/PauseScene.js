class PauseScene extends Phaser.Scene {
  constructor() { super('PauseScene'); }

  create(data) {
    const { width, height } = this.scale;

    this.cameras.main.setBackgroundColor('rgba(0,0,0,0.5)');
    this.add.rectangle(width/2, height/2, width-20, height-20, 0x000000, 0.7).setStrokeStyle(2, 0xffffff);

    this.add.text(width/2, 40, 'Paused', { fontFamily: 'monospace', fontSize: '16px', color: '#ffffff' }).setOrigin(0.5);

    // Pixelated postcard replacement (use level name if provided)
    const level = data && data.levelName ? data.levelName : 'Nice';
    this.add.image(40, height - 40, 'postcard').setOrigin(0,1).setScale(2);
    this.add.text(80, height - 50, level, { fontFamily: 'monospace', fontSize: '10px', color: '#ffd166' }).setOrigin(0,1);

    this.add.text(width/2, height/2 - 10, 'Resume: Enter', { fontFamily: 'monospace', fontSize: '10px', color: '#ffffff' }).setOrigin(0.5);
    this.add.text(width/2, height/2 + 6, 'Restart Level: R', { fontFamily: 'monospace', fontSize: '10px', color: '#ffffff' }).setOrigin(0.5);
    this.add.text(width/2, height/2 + 22, 'Exit to Menu: Esc', { fontFamily: 'monospace', fontSize: '10px', color: '#ffffff' }).setOrigin(0.5);

    this.input.keyboard.on('keydown-ENTER', () => this.resumeGame());
    this.input.keyboard.on('keydown-R', () => this.restartLevel());
    this.input.keyboard.on('keydown-ESC', () => this.exitToMenu());
  }

  resumeGame() {
    this.scene.resume('LevelScene');
    this.scene.stop();
  }

  restartLevel() {
    const levelScene = this.scene.get('LevelScene');
    const state = levelScene.getPersistentState();
    this.scene.stop('LevelScene');
    this.scene.launch('LevelScene', { levelIndex: state.levelIndex, lives: state.lives, suns: state.suns, postcardsCollected: state.postcardsCollected, restart: true });
    this.scene.stop();
  }

  exitToMenu() {
    this.scene.stop('LevelScene');
    this.scene.start('MenuScene');
  }
}