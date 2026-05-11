import Phaser from 'phaser';
import { C, TILE } from '../constants';

export class BootScene extends Phaser.Scene {
  constructor() { super({ key: 'BootScene' }); }

  create() {
    this.makeFloor();
    this.makeWall();
    this.makePlayer();
    this.makeDrones();
    this.makeLootBox();
    this.makeBullets();

    // Quick splash
    this.cameras.main.setBackgroundColor(C.BG);
    const title = this.add.text(GAME_CENTER_X(this), GAME_CENTER_Y(this), 'NULLZONE', {
      fontSize: '72px', fontFamily: 'monospace', color: '#00aaff',
    }).setOrigin(0.5).setAlpha(0);

    const sub = this.add.text(GAME_CENTER_X(this), GAME_CENTER_Y(this) + 60, 'INITIALIZING SYSTEMS...', {
      fontSize: '16px', fontFamily: 'monospace', color: '#334466',
    }).setOrigin(0.5).setAlpha(0);

    this.tweens.add({ targets: [title, sub], alpha: 1, duration: 500,
      onComplete: () => {
        this.time.delayedCall(900, () => {
          this.tweens.add({ targets: [title, sub], alpha: 0, duration: 400,
            onComplete: () => this.scene.start('BaseScene'),
          });
        });
      },
    });
  }

  private makeFloor() {
    const g = this.add.graphics();
    g.fillStyle(C.FLOOR);
    g.fillRect(0, 0, TILE, TILE);
    g.lineStyle(1, C.FLOOR_GRID, 0.4);
    g.strokeRect(0, 0, TILE, TILE);
    g.generateTexture('floor', TILE, TILE);
    g.destroy();
  }

  private makeWall() {
    const g = this.add.graphics();
    g.fillStyle(C.WALL);
    g.fillRect(0, 0, TILE, TILE);
    g.fillStyle(C.WALL_LIT);
    g.fillRect(0, 0, TILE, 3); // top edge highlight
    g.fillRect(0, 0, 2, TILE);
    g.fillStyle(0x0a0c14);
    g.fillRect(TILE - 2, 0, 2, TILE);
    g.fillRect(0, TILE - 2, TILE, 2);
    g.generateTexture('wall', TILE, TILE);
    g.destroy();
  }

  private makePlayer() {
    const g = this.add.graphics();
    // Body
    g.fillStyle(C.PLAYER_CORE);
    g.fillCircle(12, 12, 11);
    g.fillStyle(C.PLAYER);
    g.fillCircle(12, 12, 8);
    // Direction nub (up = forward, sprite rotates)
    g.fillStyle(0xffffff);
    g.fillCircle(12, 4, 3);
    g.generateTexture('player', 24, 24);
    g.destroy();
  }

  private makeDrones() {
    const states: Array<{ key: string; body: number; eye: number }> = [
      { key: 'drone_idle',  body: C.DRONE_IDLE,  eye: 0xff6600 },
      { key: 'drone_alert', body: C.DRONE_ALERT, eye: 0xffff00 },
      { key: 'drone_chase', body: C.DRONE_CHASE, eye: 0xffffff },
    ];
    for (const s of states) {
      const g = this.add.graphics();
      g.fillStyle(s.body);
      g.fillRect(2, 10, 20, 4);   // horizontal bar
      g.fillRect(10, 2, 4, 20);   // vertical bar
      g.fillRect(4, 4, 5, 5);     // top-left arm block
      g.fillRect(15, 4, 5, 5);    // top-right arm block
      g.fillRect(4, 15, 5, 5);    // bottom-left arm block
      g.fillRect(15, 15, 5, 5);   // bottom-right arm block
      g.fillStyle(s.eye);
      g.fillCircle(12, 12, 3);
      g.generateTexture(s.key, 24, 24);
      g.destroy();
    }
  }

  private makeLootBox() {
    const g = this.add.graphics();
    g.fillStyle(C.LOOT_BOX);
    g.fillRect(0, 0, 28, 22);
    g.lineStyle(2, C.LOOT_EDGE);
    g.strokeRect(1, 1, 26, 20);
    g.lineStyle(1, C.LOOT_EDGE, 0.5);
    g.lineBetween(1, 11, 27, 11);
    g.fillStyle(C.LOOT_EDGE, 0.3);
    g.fillRect(3, 3, 8, 5);  // panel decoration
    g.generateTexture('loot_box', 28, 22);
    g.destroy();

    const go = this.add.graphics();
    go.fillStyle(C.LOOT_OPEN);
    go.fillRect(0, 0, 28, 22);
    go.lineStyle(1, 0x1a2233);
    go.strokeRect(1, 1, 26, 20);
    go.generateTexture('loot_open', 28, 22);
    go.destroy();
  }

  private makeBullets() {
    // Player bullet
    const pb = this.add.graphics();
    pb.fillStyle(C.BULLET_P);
    pb.fillCircle(3, 3, 3);
    pb.generateTexture('bullet_p', 6, 6);
    pb.destroy();

    // Enemy bullet
    const eb = this.add.graphics();
    eb.fillStyle(C.BULLET_E);
    eb.fillCircle(3, 3, 3);
    eb.generateTexture('bullet_e', 6, 6);
    eb.destroy();
  }
}

function GAME_CENTER_X(scene: Phaser.Scene) {
  return scene.cameras.main.width / 2;
}
function GAME_CENTER_Y(scene: Phaser.Scene) {
  return scene.cameras.main.height / 2;
}
