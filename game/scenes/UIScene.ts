import Phaser from 'phaser';
import { C, GAME_W, GAME_H, INVENTORY_SLOTS } from '../constants';
import { GameState } from '../gameState';

export class UIScene extends Phaser.Scene {
  private hpBar!: Phaser.GameObjects.Rectangle;
  private hpText!: Phaser.GameObjects.Text;
  private ammoText!: Phaser.GameObjects.Text;
  private hintText!: Phaser.GameObjects.Text;
  private lootNameText!: Phaser.GameObjects.Text;
  private msgText!: Phaser.GameObjects.Text;
  private msgTimer = 0;

  private extractBg!: Phaser.GameObjects.Rectangle;
  private extractFill!: Phaser.GameObjects.Rectangle;
  private extractLabel!: Phaser.GameObjects.Text;

  private previewSlots: Phaser.GameObjects.Rectangle[] = [];
  private previewNames: Phaser.GameObjects.Text[] = [];
  private previewQtys: Phaser.GameObjects.Text[] = [];

  private invOverlay!: Phaser.GameObjects.Container;
  private invOpen = false;

  private lootFeedTexts: Phaser.GameObjects.Text[] = [];
  private lootFeedY = 0;

  constructor() { super({ key: 'UIScene' }); }

  create() {
    this.cameras.main.setBackgroundColor(0x00000000);
    this.msgTimer = 0;
    this.invOpen = false;
    this.lootFeedTexts = [];

    this.buildTopHUD();
    this.buildExtractBar();
    this.buildInventoryPreview();
    this.buildInventoryOverlay();
    this.buildHints();
    this.wireEvents();
    this.refreshHP();
    this.refreshAmmo();
    this.refreshPreview();

    this.lootFeedY = GAME_H - 200;
  }

  update(_t: number, delta: number) {
    if (this.msgTimer > 0) {
      this.msgTimer -= delta;
      if (this.msgTimer <= 0) this.msgText.setVisible(false);
    }
  }

  // ─── TOP HUD ─────────────────────────────────────────────────────────────────

  private buildTopHUD() {
    const g = this.add.graphics();
    g.fillStyle(C.UI_BG, 0.88);
    g.fillRect(0, 0, 270, 72);
    g.lineStyle(1, C.UI_BORDER);
    g.strokeRect(0, 0, 270, 72);

    // HP
    this.add.text(12, 10, 'HP', { fontSize: '10px', fontFamily: 'monospace', color: '#334466' });
    this.add.rectangle(16 + 100, 22, 200, 10, 0x110a0a).setOrigin(0, 0.5);
    this.hpBar = this.add.rectangle(16, 22, 200, 10, C.HP_HIGH).setOrigin(0, 0.5);
    this.hpText = this.add.text(225, 16, '100/100', { fontSize: '10px', fontFamily: 'monospace', color: '#88ccff' });

    // Ammo
    this.add.text(12, 38, 'AMMO', { fontSize: '10px', fontFamily: 'monospace', color: '#334466' });
    this.ammoText = this.add.text(58, 36, '-- / --', { fontSize: '13px', fontFamily: 'monospace', color: '#88ccff' });

    // Sector label
    this.add.text(GAME_W - 10, 10, 'SECTOR-01  INDUSTRIAL YARD', {
      fontSize: '10px', fontFamily: 'monospace', color: '#1a2f4a',
    }).setOrigin(1, 0);
  }

  // ─── EXTRACTION BAR ──────────────────────────────────────────────────────────

  private buildExtractBar() {
    const cx = GAME_W / 2, cy = GAME_H / 2 - 70;
    this.extractLabel = this.add.text(cx, cy - 26, '[ HOLD F  —  EXTRACTING ]', {
      fontSize: '13px', fontFamily: 'monospace', color: '#00ffff',
    }).setOrigin(0.5).setVisible(false);
    this.extractBg = this.add.rectangle(cx, cy, 300, 22, 0x001111, 0.9)
      .setStrokeStyle(1, C.EXTRACT).setVisible(false);
    this.extractFill = this.add.rectangle(cx - 148, cy, 0, 16, C.EXTRACT)
      .setOrigin(0, 0.5).setVisible(false);
  }

  // ─── INVENTORY PREVIEW (bottom) ───────────────────────────────────────────────

  private buildInventoryPreview() {
    const PREVIEW_COLS = 6;
    const slotW = 58, slotH = 54;
    const startX = GAME_W / 2 - (PREVIEW_COLS * slotW) / 2;
    const startY = GAME_H - slotH - 8;

    const bg = this.add.graphics();
    bg.fillStyle(C.UI_BG, 0.88);
    bg.fillRect(startX - 8, startY - 6, PREVIEW_COLS * slotW + 16, slotH + 12);
    bg.lineStyle(1, C.UI_BORDER);
    bg.strokeRect(startX - 8, startY - 6, PREVIEW_COLS * slotW + 16, slotH + 12);

    this.add.text(GAME_W / 2, startY - 18, 'INVENTORY  [I]', {
      fontSize: '9px', fontFamily: 'monospace', color: '#1a2a3a',
    }).setOrigin(0.5);

    for (let i = 0; i < PREVIEW_COLS; i++) {
      const sx = startX + i * slotW;
      const slot = this.add.rectangle(sx + slotW / 2, startY + slotH / 2, slotW - 4, slotH - 4, 0x080d14)
        .setStrokeStyle(1, C.UI_BORDER);
      const name = this.add.text(sx + slotW / 2, startY + slotH / 2 - 6, '', {
        fontSize: '8px', fontFamily: 'monospace', color: '#ccddee',
        wordWrap: { width: slotW - 6 }, align: 'center',
      }).setOrigin(0.5);
      const qty = this.add.text(sx + slotW - 4, startY + slotH - 8, '', {
        fontSize: '10px', fontFamily: 'monospace', color: '#88ccff',
      }).setOrigin(1, 1);
      this.previewSlots.push(slot);
      this.previewNames.push(name);
      this.previewQtys.push(qty);
    }
  }

  // ─── FULL INVENTORY OVERLAY ──────────────────────────────────────────────────

  private buildInventoryOverlay() {
    this.invOverlay = this.add.container(0, 0).setVisible(false).setDepth(100);
    const overlay = this.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, 0x000000, 0.78);
    const panel = this.add.rectangle(GAME_W / 2, GAME_H / 2, 740, 480, C.UI_BG, 0.96).setStrokeStyle(1, C.UI_BORDER);
    const title = this.add.text(GAME_W / 2, GAME_H / 2 - 220, '// FIELD INVENTORY', {
      fontSize: '14px', fontFamily: 'monospace', color: '#00aaff',
    }).setOrigin(0.5);
    const close = this.add.text(GAME_W / 2, GAME_H / 2 + 225, '[I] Close  |  Click usable items to consume them', {
      fontSize: '11px', fontFamily: 'monospace', color: '#334466',
    }).setOrigin(0.5);
    this.invOverlay.add([overlay, panel, title, close]);
    overlay.setInteractive(); // block click-through
  }

  // ─── HINTS ───────────────────────────────────────────────────────────────────

  private buildHints() {
    this.hintText = this.add.text(GAME_W / 2, GAME_H - 140, '', {
      fontSize: '13px', fontFamily: 'monospace', color: '#00ffff',
    }).setOrigin(0.5).setAlpha(0.9);

    this.lootNameText = this.add.text(GAME_W / 2, GAME_H - 156, '', {
      fontSize: '11px', fontFamily: 'monospace', color: '#88aacc',
    }).setOrigin(0.5).setAlpha(0.7);

    this.msgText = this.add.text(GAME_W / 2, GAME_H / 2 + 130, '', {
      fontSize: '15px', fontFamily: 'monospace', color: '#ff3300',
    }).setOrigin(0.5).setDepth(50).setVisible(false);

    this.add.text(10, GAME_H - 18, 'WASD: Move  |  Mouse: Aim  |  LMB: Shoot  |  E: Loot  |  F: Extract  |  I: Inventory', {
      fontSize: '9px', fontFamily: 'monospace', color: '#101e2e',
    });
  }

  // ─── EVENT WIRING ────────────────────────────────────────────────────────────

  private wireEvents() {
    const sector = this.scene.get('SectorScene');

    sector.events.on('hp-changed', () => this.refreshHP());
    sector.events.on('ammo-changed', () => this.refreshAmmo());
    sector.events.on('inventory-changed', () => {
      this.refreshPreview();
      if (this.invOpen) this.rebuildInvOverlay();
    });

    sector.events.on('near-loot', ({ name, rare }: { name: string; rare: boolean }) => {
      this.hintText.setText('[ E ]  LOOT CONTAINER');
      this.lootNameText.setText(name).setColor(rare ? '#aa44ff' : '#88ccff');
    });
    sector.events.on('leave-loot', () => {
      this.hintText.setText('');
      this.lootNameText.setText('');
    });

    sector.events.on('in-extract', () => {
      this.hintText.setText('[ HOLD F ]  EXTRACT');
      this.extractLabel.setVisible(true);
    });
    sector.events.on('leave-extract', () => {
      this.hintText.setText('');
      this.extractLabel.setVisible(false);
      this.extractBg.setVisible(false);
      this.extractFill.setVisible(false);
      this.extractFill.setSize(0, 16);
    });
    sector.events.on('extract-progress', (pct: number) => {
      this.extractBg.setVisible(true);
      this.extractFill.setVisible(true);
      this.extractFill.setSize(Math.max(0, pct) * 296, 16);
    });

    sector.events.on('looted', ({ name, color }: { name: string; color: number }) => {
      this.spawnLootFeed(name, color);
    });

    sector.events.on('msg', (text: string) => {
      this.showMsg(text, '#ff3300');
    });

    sector.events.on('toggle-inventory', (open: boolean) => {
      this.invOpen = open;
      if (open) this.rebuildInvOverlay();
      this.invOverlay.setVisible(open);
    });
  }

  // ─── REFRESH ─────────────────────────────────────────────────────────────────

  private refreshHP() {
    const s = GameState.get();
    const pct = s.hp / s.maxHp;
    this.hpBar.setSize(pct * 200, 10);
    const col = pct > 0.6 ? C.HP_HIGH : pct > 0.3 ? C.HP_MED : C.HP_LOW;
    this.hpBar.setFillStyle(col);
    this.hpText.setText(`${s.hp}/${s.maxHp}`);
  }

  private refreshAmmo() {
    const s = GameState.get();
    const col = s.ammo > 12 ? '#88ccff' : s.ammo > 0 ? '#ffaa00' : '#ff3300';
    this.ammoText.setText(`${s.ammo} / ${s.maxAmmo}`).setColor(col);
  }

  private refreshPreview() {
    const inv = GameState.get().inventory;
    for (let i = 0; i < 6; i++) {
      const slot = inv[i];
      if (slot?.item) {
        const hex = '#' + slot.item.color.toString(16).padStart(6, '0');
        this.previewSlots[i].setStrokeStyle(1, slot.item.color);
        this.previewNames[i].setText(slot.item.name).setColor(hex);
        this.previewQtys[i].setText(`x${slot.qty}`);
      } else {
        this.previewSlots[i].setStrokeStyle(1, C.UI_BORDER);
        this.previewNames[i].setText('');
        this.previewQtys[i].setText('');
      }
    }
  }

  private rebuildInvOverlay() {
    // Remove all elements added beyond the first 4 (overlay, panel, title, hint)
    while (this.invOverlay.list.length > 4) {
      const last = this.invOverlay.list[this.invOverlay.list.length - 1] as Phaser.GameObjects.GameObject;
      this.invOverlay.remove(last, true);
    }

    const inv = GameState.get().inventory;
    const COLS = 6, slotW = 104, slotH = 82;
    const sx0 = GAME_W / 2 - (COLS * slotW) / 2 + slotW / 2;
    const sy0 = GAME_H / 2 - 140;

    for (let i = 0; i < INVENTORY_SLOTS; i++) {
      const col = i % COLS;
      const row = Math.floor(i / COLS);
      const sx = sx0 + col * slotW;
      const sy = sy0 + row * (slotH + 6);
      const slot = inv[i];

      const border = slot.item ? slot.item.color : C.UI_BORDER;
      const bg = this.add.rectangle(sx, sy, slotW - 4, slotH - 4, 0x070c12)
        .setStrokeStyle(1, border)
        .setInteractive(slot.item?.onUse ? { useHandCursor: true } : {});

      if (slot.item) {
        const hex = '#' + slot.item.color.toString(16).padStart(6, '0');
        const nm = this.add.text(sx, sy - 14, slot.item.name, {
          fontSize: '9px', fontFamily: 'monospace', color: hex,
          wordWrap: { width: slotW - 10 }, align: 'center',
        }).setOrigin(0.5);
        const qt = this.add.text(sx, sy + 12, `x${slot.qty}`, {
          fontSize: '11px', fontFamily: 'monospace', color: '#88ccff',
        }).setOrigin(0.5);

        this.invOverlay.add([bg, nm, qt]);

        if (slot.item.onUse) {
          const useLbl = this.add.text(sx, sy + 28, '[USE]', {
            fontSize: '8px', fontFamily: 'monospace', color: '#445566',
          }).setOrigin(0.5);
          this.invOverlay.add(useLbl);
          const idx = i;
          bg.on('pointerover', () => bg.setFillStyle(0x0a1a28));
          bg.on('pointerout', () => bg.setFillStyle(0x070c12));
          bg.on('pointerdown', () => {
            GameState.useItem(idx);
            this.refreshHP();
            this.refreshAmmo();
            this.refreshPreview();
            this.rebuildInvOverlay();
          });
        }
      } else {
        this.invOverlay.add(bg);
      }
    }

    const used = GameState.get().inventory.filter(s => s.item !== null).length;
    const usedTxt = this.add.text(GAME_W / 2, GAME_H / 2 + 130, `${used} / ${INVENTORY_SLOTS} SLOTS USED`, {
      fontSize: '11px', fontFamily: 'monospace', color: '#334466',
    }).setOrigin(0.5);
    this.invOverlay.add(usedTxt);
  }

  // ─── LOOT FEED ───────────────────────────────────────────────────────────────

  private spawnLootFeed(name: string, color: number) {
    const hex = '#' + color.toString(16).padStart(6, '0');
    const txt = this.add.text(GAME_W - 20, this.lootFeedY, `+ ${name}`, {
      fontSize: '12px', fontFamily: 'monospace', color: hex,
    }).setOrigin(1, 1).setDepth(60);

    this.lootFeedY -= 22;
    if (this.lootFeedY < GAME_H / 2) this.lootFeedY = GAME_H - 200;

    this.tweens.add({
      targets: txt, y: txt.y - 20, alpha: 0, duration: 2000, delay: 600,
      onComplete: () => txt.destroy(),
    });
  }

  private showMsg(text: string, color: string) {
    this.msgText.setText(text).setColor(color).setVisible(true);
    this.msgTimer = 1800;
  }
}
