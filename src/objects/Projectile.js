class Projectile extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, dir = 1, isPowered = false) {
    super(scene, x, y, 'proj-galet');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCircle(3);
    this.setOffset(0, 0);
    this.setCollideWorldBounds(false);

    const baseSpeed = 220;
    const speed = isPowered ? baseSpeed * 1.4 : baseSpeed;
    this.setVelocityX(speed * dir);
    this.setVelocityY(0);

    if (isPowered) {
      this.setScale(1.4);
    }

    this.birthTime = scene.time.now;
    this.lifeMs = 1200;
  }

  preUpdate(time, delta) {
    super.preUpdate(time, delta);
    if (time - this.birthTime > this.lifeMs) {
      this.destroy();
    }
  }
}