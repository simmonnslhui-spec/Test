import Phaser from 'phaser';
import {
  C, TILE,
  PLAYER_SPEED, BULLET_SPEED, BULLET_LIFETIME, BULLET_DAMAGE_PLAYER, BULLET_DAMAGE_ENEMY,
  ENEMY_SPEED, ENEMY_PATROL_SPEED, ENEMY_DETECT_RANGE, ENEMY_LOSE_RANGE,
  ENEMY_ATTACK_RANGE, ENEMY_ATTACK_CD, ENEMY_ALERT_MS, ENEMY_HP,
  LOOT_RANGE, EXTRACTION_HOLD_MS,
} from '../constants';
import { DroneData, LootData } from '../types';
import { GameState } from '../gameState';
import { rollLoot } from '../data/items';

const COLS = 55;
const ROWS = 12;

export class SectorScene extends Phaser.Scene {
  private mapData!: number[][];
  private walls!: Phaser.Physics.Arcade.StaticGroup;
  private playerBullets!: Phaser.Physics.Arcade.Group;
  private enemyBullets!: Phaser.Physics.Arcade.Group;
  private droneGroup!: Phaser.Physics.Arcade.Group;
  private player!: Phaser.Physics.Arcade.Sprite;
  private drones: DroneData[] = [];
  private droneMap = new Map<Phaser.Physics.Arcade.Sprite, DroneData>();
  private loots: LootData[] = [];
  private mapGfx!: Phaser.GameObjects.Graphics;
  private overlayGfx!: Phaser.GameObjects.Graphics;
  private wasd!: { up: Phaser.Input.Keyboard.Key; down: Phaser.Input.Keyboard.Key; left: Phaser.Input.Keyboard.Key; right: Phaser.Input.Keyboard.Key };
  private fKey!: Phaser.Input.Keyboard.Key;
  private eKey!: Phaser.Input.Keyboard.Key;
  private iKey!: Phaser.Input.Keyboard.Key;
  private nearLoot: LootData | null = null;
  private fireCooldown = 0;
  private dead = false;
  private invOpen = false;
  private isExtracting = false;
  private extractProgress = 0;
  private inExtractZone = false;
  private readonly EXTRACT = { x: 1536, y: 128, w: 160, h: 128 };

  constructor() { super({ key: 'SectorScene' }); }

  create() {
    this.dead = false;
    this.isExtracting = false;
    this.extractProgress = 0;
    this.invOpen = false;
    this.inExtractZone = false;
    this.drones = [];
    this.droneMap.clear();
    this.loots = [];
    this.fireCooldown = 0;
    this.nearLoot = null;

    this.buildMap();
    this.createMapGfx();
    this.createWalls();
    this.createPlayer();
    this.createDrones();
    this.createLoots();
    this.setupPhysics();
    this.setupInput();
    this.setupCamera();
    this.cameras.main.fadeIn(350);

    this.events.emit('hp-changed');
    this.events.emit('ammo-changed');
    this.events.emit('inventory-changed');
  }

  update(_time: number, delta: number) {
    if (this.dead) return;
    if (GameState.get().hp <= 0) { this.triggerDeath(); return; }

    this.fireCooldown = Math.max(0, this.fireCooldown - delta);
    this.handleMovement();
    this.handleAutoFire();
    this.updateDrones(delta);
    this.checkLootProximity();
    this.checkExtraction(delta);
    this.drawOverlay();
  }

  // ─── MAP ────────────────────────────────────────────────────────────────────

  private buildMap() {
    this.mapData = Array.from({ length: ROWS }, () => new Array(COLS).fill(1));
    const carve = (r1: number, c1: number, r2: number, c2: number) => {
      for (let r = r1; r <= r2; r++)
        for (let c = c1; c <= c2; c++)
          if (r >= 0 && r < ROWS && c >= 0 && c < COLS)
            this.mapData[r][c] = 0;
    };
    carve(2, 1, 9, 8);    // Room 0 — start
    carve(5, 9, 6, 12);   // Corridor 0→1
    carve(2, 13, 9, 24);  // Room 1
    carve(5, 25, 6, 28);  // Corridor 1→2
    carve(2, 29, 9, 42);  // Room 2
    carve(5, 43, 6, 46);  // Corridor 2→3
    carve(2, 47, 9, 53);  // Room 3 — extraction
  }

  private createMapGfx() {
    this.mapGfx = this.add.graphics().setDepth(0);
    this.overlayGfx = this.add.graphics().setDepth(10);

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const px = c * TILE, py = r * TILE;
        if (this.mapData[r][c] === 0) {
          this.mapGfx.fillStyle(C.FLOOR);
          this.mapGfx.fillRect(px, py, TILE, TILE);
          this.mapGfx.lineStyle(1, C.FLOOR_GRID, 0.35);
          this.mapGfx.strokeRect(px, py, TILE, TILE);
        } else {
          this.mapGfx.fillStyle(C.WALL);
          this.mapGfx.fillRect(px, py, TILE, TILE);
          // Check if a floor tile is below this wall (add a lit top edge)
          const below = r + 1 < ROWS && this.mapData[r + 1][c] === 0;
          if (below) {
            this.mapGfx.fillStyle(C.WALL_LIT);
            this.mapGfx.fillRect(px, py + TILE - 3, TILE, 3);
          }
          const above = r > 0 && this.mapData[r - 1][c] === 0;
          if (above) {
            this.mapGfx.fillStyle(C.WALL_LIT);
            this.mapGfx.fillRect(px, py, TILE, 3);
          }
        }
      }
    }
  }

  private createWalls() {
    this.walls = this.physics.add.staticGroup();
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (this.mapData[r][c] === 1) {
          const w = this.walls.create(
            c * TILE + TILE / 2, r * TILE + TILE / 2, 'wall'
          ) as Phaser.Physics.Arcade.Sprite;
          w.setImmovable(true).setAlpha(0); // graphics draw walls; physics bodies are invisible
        }
      }
    }
  }

  // ─── PLAYER ─────────────────────────────────────────────────────────────────

  private createPlayer() {
    const px = 4 * TILE + TILE / 2;
    const py = 5 * TILE + TILE / 2;
    this.player = this.physics.add.sprite(px, py, 'player').setDepth(5);
    (this.player.body as Phaser.Physics.Arcade.Body).setSize(18, 18);
  }

  private handleMovement() {
    let vx = 0, vy = 0;
    if (this.wasd.left.isDown)  vx -= PLAYER_SPEED;
    if (this.wasd.right.isDown) vx += PLAYER_SPEED;
    if (this.wasd.up.isDown)    vy -= PLAYER_SPEED;
    if (this.wasd.down.isDown)  vy += PLAYER_SPEED;
    if (vx !== 0 && vy !== 0) { vx *= 0.707; vy *= 0.707; }
    (this.player.body as Phaser.Physics.Arcade.Body).setVelocity(vx, vy);

    // Rotate toward mouse
    const ptr = this.input.activePointer;
    const angle = Phaser.Math.Angle.Between(this.player.x, this.player.y, ptr.worldX, ptr.worldY);
    this.player.setRotation(angle + Math.PI / 2);
  }

  // ─── SHOOTING ────────────────────────────────────────────────────────────────

  private handleAutoFire() {
    if (this.input.activePointer.isDown && !this.invOpen) this.tryShoot();
  }

  private tryShoot() {
    if (this.fireCooldown > 0 || this.invOpen) return;
    if (!GameState.useAmmo()) {
      this.events.emit('ammo-changed');
      this.events.emit('msg', '! OUT OF AMMO');
      return;
    }
    const ptr = this.input.activePointer;
    const angle = Phaser.Math.Angle.Between(this.player.x, this.player.y, ptr.worldX, ptr.worldY);
    const bullet = this.playerBullets.create(this.player.x, this.player.y, 'bullet_p') as Phaser.Physics.Arcade.Image;
    bullet.setDepth(6);
    (bullet.body as Phaser.Physics.Arcade.Body).setVelocity(
      Math.cos(angle) * BULLET_SPEED,
      Math.sin(angle) * BULLET_SPEED,
    );
    this.time.delayedCall(BULLET_LIFETIME, () => { if (bullet.active) bullet.destroy(); });
    this.fireCooldown = 185;
    this.events.emit('ammo-changed');
  }

  // ─── DRONES ──────────────────────────────────────────────────────────────────

  private createDrones() {
    this.droneGroup = this.physics.add.group();
    const spawns = [
      { col: 18, row: 5 },
      { col: 33, row: 4 },
      { col: 38, row: 7 },
      { col: 50, row: 3 },
    ];
    for (const sp of spawns) {
      const sx = sp.col * TILE + TILE / 2;
      const sy = sp.row * TILE + TILE / 2;
      const sprite = this.physics.add.sprite(sx, sy, 'drone_idle').setDepth(5) as Phaser.Physics.Arcade.Sprite;
      (sprite.body as Phaser.Physics.Arcade.Body).setSize(20, 20);
      this.droneGroup.add(sprite);

      const ox = (Math.random() - 0.5) * 160;
      const oy = (Math.random() - 0.5) * 100;
      const data: DroneData = {
        sprite,
        state: 'patrol',
        hp: ENEMY_HP,
        alertMs: 0,
        attackCd: ENEMY_ATTACK_CD * Math.random(), // stagger first attack
        patrolTarget: new Phaser.Math.Vector2(sx, sy),
        patrolAlt: new Phaser.Math.Vector2(sx + ox, sy + oy),
        onAlt: false,
      };
      this.drones.push(data);
      this.droneMap.set(sprite, data);
    }
  }

  private updateDrones(delta: number) {
    for (const d of this.drones) {
      if (!d.sprite.active) continue;
      this.stepDrone(d, delta);
    }
  }

  private stepDrone(d: DroneData, delta: number) {
    const body = d.sprite.body as Phaser.Physics.Arcade.Body;
    const dist = Phaser.Math.Distance.Between(d.sprite.x, d.sprite.y, this.player.x, this.player.y);

    switch (d.state) {
      case 'patrol': {
        const tgt = d.onAlt ? d.patrolAlt : d.patrolTarget;
        const tDist = Phaser.Math.Distance.Between(d.sprite.x, d.sprite.y, tgt.x, tgt.y);
        if (tDist < 10) d.onAlt = !d.onAlt;
        const a = Phaser.Math.Angle.Between(d.sprite.x, d.sprite.y, tgt.x, tgt.y);
        body.setVelocity(Math.cos(a) * ENEMY_PATROL_SPEED, Math.sin(a) * ENEMY_PATROL_SPEED);
        if (dist < ENEMY_DETECT_RANGE) {
          d.state = 'alert';
          d.alertMs = ENEMY_ALERT_MS;
          d.sprite.setTexture('drone_alert');
        }
        break;
      }
      case 'alert':
        body.setVelocity(0, 0);
        d.alertMs -= delta;
        if (d.alertMs <= 0) { d.state = 'chase'; d.sprite.setTexture('drone_chase'); }
        break;

      case 'chase':
        if (dist < ENEMY_ATTACK_RANGE) {
          d.state = 'attack';
          body.setVelocity(0, 0);
        } else if (dist > ENEMY_LOSE_RANGE) {
          d.state = 'patrol';
          d.sprite.setTexture('drone_idle');
        } else {
          const a = Phaser.Math.Angle.Between(d.sprite.x, d.sprite.y, this.player.x, this.player.y);
          body.setVelocity(Math.cos(a) * ENEMY_SPEED, Math.sin(a) * ENEMY_SPEED);
          d.sprite.setRotation(a + Math.PI / 2);
        }
        break;

      case 'attack':
        body.setVelocity(0, 0);
        d.attackCd -= delta;
        if (d.attackCd <= 0) {
          this.fireDroneBullet(d);
          d.attackCd = ENEMY_ATTACK_CD;
        }
        if (dist > ENEMY_ATTACK_RANGE * 1.4) d.state = 'chase';
        const fa = Phaser.Math.Angle.Between(d.sprite.x, d.sprite.y, this.player.x, this.player.y);
        d.sprite.setRotation(fa + Math.PI / 2);
        break;
    }
  }

  private fireDroneBullet(d: DroneData) {
    const baseAngle = Phaser.Math.Angle.Between(d.sprite.x, d.sprite.y, this.player.x, this.player.y);
    const angle = baseAngle + (Math.random() - 0.5) * 0.14;
    const bullet = this.enemyBullets.create(d.sprite.x, d.sprite.y, 'bullet_e') as Phaser.Physics.Arcade.Image;
    bullet.setDepth(6);
    (bullet.body as Phaser.Physics.Arcade.Body).setVelocity(
      Math.cos(angle) * BULLET_SPEED * 0.72,
      Math.sin(angle) * BULLET_SPEED * 0.72,
    );
    this.time.delayedCall(BULLET_LIFETIME, () => { if (bullet.active) bullet.destroy(); });
  }

  private damageDrone(data: DroneData, sprite: Phaser.Physics.Arcade.Sprite) {
    data.hp -= BULLET_DAMAGE_ENEMY;
    this.tweens.add({ targets: sprite, alpha: 0.15, duration: 55, yoyo: true });
    if (data.hp <= 0) {
      this.tweens.add({
        targets: sprite, alpha: 0, duration: 140,
        onComplete: () => {
          sprite.destroy();
          this.drones = this.drones.filter(d => d !== data);
          this.droneMap.delete(sprite);
        },
      });
    } else if (data.state === 'patrol') {
      data.state = 'alert';
      data.alertMs = ENEMY_ALERT_MS;
      sprite.setTexture('drone_alert');
    }
  }

  private damagePlayer(amount: number) {
    GameState.damage(amount);
    this.cameras.main.shake(90, 0.009);
    this.cameras.main.flash(120, 255, 0, 0, false);
    this.events.emit('hp-changed');
  }

  // ─── LOOT ────────────────────────────────────────────────────────────────────

  private createLoots() {
    const spawns = [
      { col: 6,  row: 8, rare: false },
      { col: 15, row: 3, rare: false },
      { col: 22, row: 8, rare: false },
      { col: 32, row: 3, rare: false },
      { col: 40, row: 8, rare: true  },
      { col: 51, row: 8, rare: true  },
    ];
    for (const sp of spawns) {
      const px = sp.col * TILE + TILE / 2;
      const py = sp.row * TILE + TILE / 2;
      const item = rollLoot(sp.rare);
      const sprite = this.add.sprite(px, py, 'loot_box').setDepth(4);
      const glow = this.add.graphics().setDepth(3);
      this.loots.push({ sprite, glow, item, qty: 1, rare: sp.rare, opened: false });
    }
  }

  private checkLootProximity() {
    let nearest: LootData | null = null;
    let nearestDist = LOOT_RANGE;
    for (const l of this.loots) {
      if (l.opened) continue;
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, l.sprite.x, l.sprite.y);
      if (d < nearestDist) { nearest = l; nearestDist = d; }
    }
    if (nearest !== this.nearLoot) {
      this.nearLoot = nearest;
      if (nearest) this.events.emit('near-loot', { name: nearest.item.name, rare: nearest.rare });
      else this.events.emit('leave-loot');
    }
  }

  private tryLoot() {
    if (!this.nearLoot || this.nearLoot.opened) return;
    const l = this.nearLoot;
    if (!GameState.addToInventory(l.item, l.qty)) {
      this.events.emit('msg', '! INVENTORY FULL');
      return;
    }
    l.opened = true;
    l.sprite.setTexture('loot_open');
    l.glow.clear();
    this.nearLoot = null;
    this.events.emit('inventory-changed');
    this.events.emit('looted', { name: l.item.name, color: l.item.color });
    this.events.emit('leave-loot');
  }

  // ─── EXTRACTION ──────────────────────────────────────────────────────────────

  private checkExtraction(delta: number) {
    const ez = this.EXTRACT;
    const inZone = (
      this.player.x >= ez.x && this.player.x <= ez.x + ez.w &&
      this.player.y >= ez.y && this.player.y <= ez.y + ez.h
    );

    if (!this.inExtractZone && inZone) {
      this.inExtractZone = true;
      this.events.emit('in-extract');
    } else if (this.inExtractZone && !inZone) {
      this.inExtractZone = false;
      this.isExtracting = false;
      this.extractProgress = 0;
      this.events.emit('leave-extract');
    }

    if (inZone && this.fKey.isDown) {
      this.extractProgress = Math.min(EXTRACTION_HOLD_MS, this.extractProgress + delta);
      this.events.emit('extract-progress', this.extractProgress / EXTRACTION_HOLD_MS);
      if (this.extractProgress >= EXTRACTION_HOLD_MS) this.extractSuccess();
    } else {
      this.extractProgress = Math.max(0, this.extractProgress - delta * 2.2);
      if (this.inExtractZone) {
        this.events.emit('extract-progress', this.extractProgress / EXTRACTION_HOLD_MS);
      }
    }
  }

  // ─── OVERLAY ─────────────────────────────────────────────────────────────────

  private drawOverlay() {
    this.overlayGfx.clear();
    const ez = this.EXTRACT;
    const t = this.time.now;

    // Extraction zone pulsing box
    const pulse = 0.3 + 0.25 * Math.sin(t * 0.003);
    this.overlayGfx.lineStyle(2, C.EXTRACT, pulse);
    this.overlayGfx.strokeRect(ez.x, ez.y, ez.w, ez.h);
    this.overlayGfx.fillStyle(C.EXTRACT, 0.04 + 0.04 * pulse);
    this.overlayGfx.fillRect(ez.x, ez.y, ez.w, ez.h);

    // EXTRACT label drawn in world space
    // (text in UIScene is easier; we draw a dot marker here)
    this.overlayGfx.fillStyle(C.EXTRACT, pulse);
    this.overlayGfx.fillRect(ez.x + ez.w / 2 - 2, ez.y + 4, 4, 4);

    // Loot glow
    const lglow = 0.25 + 0.2 * Math.sin(t * 0.004);
    for (const l of this.loots) {
      if (l.opened) continue;
      l.glow.clear();
      l.glow.lineStyle(1, l.item.color, lglow);
      l.glow.strokeRect(l.sprite.x - 18, l.sprite.y - 14, 36, 28);
    }

    // Drone HP bars (only when damaged)
    for (const d of this.drones) {
      if (!d.sprite.active || d.hp >= ENEMY_HP) continue;
      const hpPct = d.hp / ENEMY_HP;
      const bx = d.sprite.x - 14, by = d.sprite.y - 20;
      this.overlayGfx.fillStyle(0x220000);
      this.overlayGfx.fillRect(bx, by, 28, 4);
      this.overlayGfx.fillStyle(C.HP_LOW);
      this.overlayGfx.fillRect(bx, by, 28 * hpPct, 4);
    }
  }

  // ─── PHYSICS SETUP ───────────────────────────────────────────────────────────

  private setupPhysics() {
    this.playerBullets = this.physics.add.group();
    this.enemyBullets = this.physics.add.group();

    this.physics.add.collider(this.player, this.walls);
    this.physics.add.collider(this.droneGroup, this.walls);

    this.physics.add.overlap(this.playerBullets, this.walls, (b) => {
      (b as Phaser.GameObjects.GameObject).destroy();
    });
    this.physics.add.overlap(this.enemyBullets, this.walls, (b) => {
      (b as Phaser.GameObjects.GameObject).destroy();
    });
    this.physics.add.overlap(this.playerBullets, this.droneGroup, (bGO, dGO) => {
      (bGO as Phaser.GameObjects.GameObject).destroy();
      const drone = dGO as Phaser.Physics.Arcade.Sprite;
      const data = this.droneMap.get(drone);
      if (data) this.damageDrone(data, drone);
    });
    this.physics.add.overlap(this.enemyBullets, this.player, (_p, bGO) => {
      (bGO as Phaser.GameObjects.GameObject).destroy();
      this.damagePlayer(BULLET_DAMAGE_PLAYER);
    });
  }

  // ─── INPUT ───────────────────────────────────────────────────────────────────

  private setupInput() {
    const kb = this.input.keyboard!;
    this.wasd = kb.addKeys({ up: 'W', down: 'S', left: 'A', right: 'D' }) as typeof this.wasd;
    this.fKey = kb.addKey('F');
    this.eKey = kb.addKey('E');
    this.iKey = kb.addKey('I');

    this.eKey.on('down', () => this.tryLoot());
    this.iKey.on('down', () => {
      this.invOpen = !this.invOpen;
      this.events.emit('toggle-inventory', this.invOpen);
    });
  }

  // ─── CAMERA ──────────────────────────────────────────────────────────────────

  private setupCamera() {
    const mapW = COLS * TILE;
    const mapH = ROWS * TILE;
    this.physics.world.setBounds(0, 0, mapW, mapH);
    this.cameras.main.setBounds(0, 0, mapW, mapH);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
    this.cameras.main.setBackgroundColor(C.BG);
  }

  // ─── OUTCOMES ────────────────────────────────────────────────────────────────

  private extractSuccess() {
    if (this.dead) return;
    this.dead = true;
    this.cameras.main.flash(450, 0, 255, 255);
    this.cameras.main.fadeOut(800, 0, 12, 20);
    GameState.onExtractSuccess();
    this.time.delayedCall(950, () => {
      if (this.scene.isActive('UIScene')) this.scene.stop('UIScene');
      this.scene.start('BaseScene');
    });
  }

  private triggerDeath() {
    if (this.dead) return;
    this.dead = true;
    this.cameras.main.flash(280, 255, 0, 0);
    this.cameras.main.shake(500, 0.016);
    this.cameras.main.fadeOut(1000, 22, 0, 0);
    GameState.onRunFailed();
    this.time.delayedCall(1250, () => {
      if (this.scene.isActive('UIScene')) this.scene.stop('UIScene');
      this.scene.start('BaseScene');
    });
  }
}
