class PowerUp extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, type) {
    const key = type === 'speed' ? 'icon-speed' : type === 'life' ? 'icon-lifeup' : 'icon-socca';
    super(scene, x, y, key);
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.body.setAllowGravity(false);
    this.type = type;
    this.setScale(1);
    this._blink = scene.tweens.add({ targets: this, alpha: 0.5, duration: 400, yoyo: true, repeat: -1 });
  }

  applyTo(levelScene) {
    if (this.type === 'speed') {
      levelScene.applySpeedPowerUp();
    } else if (this.type === 'life') {
      levelScene.applyLifePowerUp();
    } else if (this.type === 'socca') {
      levelScene.applySoccaPowerUp();
    }
  }
}