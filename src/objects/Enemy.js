class Enemy extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, type = 'pigeon') {
    const key = type === 'seagull' ? 'seagull_0' : type === 'tourist' ? 'tourist_0' : 'pigeon_0';
    super(scene, x, y, key);
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.enemyType = type;
    this.spawnY = y;
    this.baseX = x;
    this.t = 0;

    if (type === 'tourist') {
      this.setImmovable(true);
      this.body.allowGravity = false;
      this.setSize(10, 14);
      this.setOffset(1, 0);
      this.anims.play('tourist-walk');
      this.direction = Math.random() < 0.5 ? -1 : 1;
      this.speed = 20;
    } else if (type === 'seagull') {
      this.body.allowGravity = false;
      this.setSize(12, 10);
      this.setOffset(0, 0);
      this.anims.play('seagull-fly');
      this.speed = 35;
    } else {
      this.body.allowGravity = false;
      this.setSize(10, 10);
      this.setOffset(0, 0);
      this.anims.play('pigeon-fly');
      this.speed = 30;
    }
  }

  updateBehavior(player, delta) {
    const dt = delta / 1000;
    this.t += dt;

    if (this.enemyType === 'tourist') {
      this.setVelocityX(this.direction * this.speed);
      this.setFlipX(this.direction < 0);
      if (Math.abs(this.x - this.baseX) > 24) {
        this.direction *= -1;
      }
      return;
    }

    if (this.enemyType === 'pigeon') {
      const amp = 6;
      const freq = 2;
      this.y = this.spawnY + Math.sin(this.t * freq) * amp;
      this.x += this.speed * (dt * 0.6);
      this.setFlipX(false);
    }

    if (this.enemyType === 'seagull') {
      const dx = player.x - this.x;
      const dy = player.y - this.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 120) {
        const vx = (dx / dist) * (this.speed * 2.2);
        const vy = (dy / dist) * (this.speed * 1.4);
        this.setVelocity(vx, vy);
      } else {
        this.setVelocity(this.speed, Math.sin(this.t * 2) * 10);
      }
      this.setFlipX(this.body.velocity.x < 0);
    }
  }

  canBeStomped() {
    return this.enemyType !== 'tourist';
  }

  canBeHitByProjectile() {
    return this.enemyType !== 'tourist';
  }
}