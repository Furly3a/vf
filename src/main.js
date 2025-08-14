(function() {
  const GAME_WIDTH = 320;
  const GAME_HEIGHT = 180;

  const config = {
    type: Phaser.AUTO,
    parent: 'game-root',
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    backgroundColor: '#70c1ff',
    pixelArt: true,
    roundPixels: true,
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      zoom: 4
    },
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { y: 650 },
        debug: false
      }
    },
    scene: [BootScene, MenuScene, LevelScene, UIScene, PauseScene]
  };

  const game = new Phaser.Game(config);

  // Expose for debug if needed
  window.__game = game;
})();