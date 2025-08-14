class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'player_idle');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);
    this.setSize(10, 12);
    this.setOffset(1, 2);

    this.moveSpeed = 90;
    this.jumpSpeed = -230;
    this.facing = 1;
    this.isCrouching = false;
    this.isInvincible = false;
    this.invincibleUntil = 0;

    this.shootCooldownMs = 250;
    this.nextShootTime = 0;

    this.power = {
      speedUntil: 0,
      soccaUntil: 0
    };
  }

  updateControls(cursors, keys) {
    const now = this.scene.time.now;
    const onGround = this.body.blocked.down || this.body.touching.down;

    let vx = 0;
    const wantsLeft = cursors.left.isDown;
    const wantsRight = cursors.right.isDown;
    const wantsDown = cursors.down.isDown || (keys.C && keys.C.isDown);

    this.isCrouching = wantsDown && onGround;

    const activeMoveSpeed = now < this.power.speedUntil ? this.moveSpeed * 1.3 : this.moveSpeed;

    if (!this.isCrouching) {
      if (wantsLeft) { vx = -activeMoveSpeed; this.facing = -1; }
      if (wantsRight) { vx = activeMoveSpeed; this.facing = 1; }
    }

    this.setVelocityX(vx);

    if ((Phaser.Input.Keyboard.JustDown(keys.Z) || Phaser.Input.Keyboard.JustDown(cursors.up)) && onGround && !this.isCrouching) {
      this.setVelocityY(this.jumpSpeed);
      window.snd && window.snd.play('jump');
    }

    // Animation
    if (!onGround) {
      this.anims.play('player-jump', true);
      this.setFlipX(this.facing < 0);
    } else if (this.isCrouching) {
      this.anims.play('player-crouch', true);
      this.setFlipX(this.facing < 0);
    } else if (vx !== 0) {
      this.anims.play('player-run', true);
      this.setFlipX(this.facing < 0);
    } else {
      this.anims.play('player-idle', true);
      this.setFlipX(this.facing < 0);
    }
  }

  canShoot(now) {
    return now >= this.nextShootTime;
  }

  markShotFired(now) {
    this.nextShootTime = now + this.shootCooldownMs;
    window.snd && window.snd.play('shoot');
  }

  isSoccaActive() {
    return this.scene.time.now < this.power.soccaUntil;
  }

  giveSpeedBoost(durationMs) {
    this.power.speedUntil = Math.max(this.power.speedUntil, this.scene.time.now + durationMs);
  }

  giveSocca(durationMs) {
    this.power.soccaUntil = Math.max(this.power.soccaUntil, this.scene.time.now + durationMs);
  }

  takeHit(knockbackX = 0, knockbackY = -120, invMs = 1000) {
    if (this.isInvincible) return false;
    const now = this.scene.time.now;
    this.isInvincible = true;
    this.invincibleUntil = now + invMs;
    if (knockbackX || knockbackY) this.setVelocity(knockbackX, knockbackY);
    this.setTint(0xff8888);
    this.scene.time.delayedCall(invMs, () => {
      this.clearTint();
      this.isInvincible = false;
    });
    return true;
  }
}