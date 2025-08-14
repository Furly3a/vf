class Collectible extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, kind = 'sun') {
    const key = kind === 'postcard' ? 'postcard' : 'sun_0';
    super(scene, x, y, key);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.body.setAllowGravity(false);

    this.kind = kind;
    if (kind === 'sun') {
      this.anims.play('sun-spin');
    }
  }
}