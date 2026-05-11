import Phaser from 'phaser';
import { C, GAME_W, GAME_H } from '../constants';
import { GameState } from '../gameState';

export class BaseScene extends Phaser.Scene {
  private showingStash = false;
  private stashContainer!: Phaser.GameObjects.Container;
  private statusTexts: Phaser.GameObjects.Text[] = [];

  constructor() { super({ key: 'BaseScene' }); }

  create() {
    this.showingStash = false;
    this.statusTexts = [];
    this.cameras.main.setBackgroundColor(C.BG);
    this.cameras.main.fadeIn(300);

    this.drawBackground();
    this.drawTitle();
    this.drawStatusPanel();
    this.drawStashButton();
    this.drawSectorPanel();
    this.buildStashOverlay();
  }

  private drawBackground() {
    const g = this.add.graphics();
    // Subtle floor grid
    g.lineStyle(1, 0x0f121a, 0.7);
    for (let x = 0; x < GAME_W; x += 40) g.lineBetween(x, 0, x, GAME_H);
    for (let y = 0; y < GAME_H; y += 40) g.lineBetween(0, y, GAME_W, y);
    // Side accent lines
    g.lineStyle(1, C.UI_BORDER, 0.6);
    g.lineBetween(0, 100, GAME_W, 100);
    g.lineBetween(0, GAME_H - 80, GAME_W, GAME_H - 80);
  }

  private drawTitle() {
    this.add.text(GAME_W / 2, 32, 'NULLZONE', {
      fontSize: '52px', fontFamily: 'monospace', color: '#00aaff',
    }).setOrigin(0.5);

    this.add.text(GAME_W / 2, 76, '[ SAFE ZONE — BASE CAMP ]', {
      fontSize: '13px', fontFamily: 'monospace', color: '#334466',
    }).setOrigin(0.5);
  }

  private drawStatusPanel() {
    const state = GameState.get();
    const x = 40, y = 130;
    const panelW = 280, panelH = 200;

    // Panel bg
    const g = this.add.graphics();
    g.fillStyle(C.UI_BG, 0.9);
    g.fillRect(x, y, panelW, panelH);
    g.lineStyle(1, C.UI_BORDER);
    g.strokeRect(x, y, panelW, panelH);

    this.add.text(x + 12, y + 12, '// SURVIVOR STATUS', {
      fontSize: '12px', fontFamily: 'monospace', color: '#00aaff',
    });

    const refresh = () => {
      const s = GameState.get();
      const hpColor = s.hp > 60 ? '#00cc44' : s.hp > 30 ? '#ffaa00' : '#ff3300';
      const lines = [
        `HP       : ${s.hp} / ${s.maxHp}`,
        `AMMO     : ${s.ammo} / ${s.maxAmmo}`,
        `RUNS     : ${s.runsCompleted}`,
        `EXTRACTED: ${s.totalExtracted}`,
        `INVENTORY: ${GameState.usedSlots()} / 12 SLOTS`,
      ];
      this.statusTexts.forEach(t => t.destroy());
      this.statusTexts = [];
      lines.forEach((line, i) => {
        const col = i === 0 ? hpColor : '#88ccff';
        this.statusTexts.push(
          this.add.text(x + 12, y + 40 + i * 28, line, {
            fontSize: '13px', fontFamily: 'monospace', color: col,
          })
        );
      });
    };
    refresh();
  }

  private drawStashButton() {
    const x = 40, y = 360;
    const btn = this.add.rectangle(x + 140, y + 25, 280, 50, C.UI_BG)
      .setStrokeStyle(1, C.UI_BORDER)
      .setInteractive({ useHandCursor: true });

    const label = this.add.text(x + 140, y + 25, '[ OPEN STASH ]', {
      fontSize: '16px', fontFamily: 'monospace', color: '#88ccff',
    }).setOrigin(0.5);

    btn.on('pointerover', () => {
      btn.setStrokeStyle(1, C.EXTRACT);
      label.setColor('#00ffff');
    });
    btn.on('pointerout', () => {
      btn.setStrokeStyle(1, C.UI_BORDER);
      label.setColor('#88ccff');
    });
    btn.on('pointerdown', () => this.toggleStash());
  }

  private drawSectorPanel() {
    const x = GAME_W - 400, y = 130;
    const panelW = 360, panelH = 440;

    const g = this.add.graphics();
    g.fillStyle(C.UI_BG, 0.9);
    g.fillRect(x, y, panelW, panelH);
    g.lineStyle(1, C.UI_BORDER);
    g.strokeRect(x, y, panelW, panelH);

    this.add.text(x + 12, y + 12, '// SECTOR SELECTION', {
      fontSize: '12px', fontFamily: 'monospace', color: '#00aaff',
    });

    // Sector card
    const cardX = x + 14, cardY = y + 42;
    const cg = this.add.graphics();
    cg.fillStyle(0x0a1420, 0.95);
    cg.fillRect(cardX, cardY, panelW - 28, 160);
    cg.lineStyle(1, 0x1a3a5a);
    cg.strokeRect(cardX, cardY, panelW - 28, 160);

    // Threat indicator dots
    for (let i = 0; i < 5; i++) {
      const dotG = this.add.graphics();
      const filled = i < 2;
      dotG.fillStyle(filled ? C.DRONE_IDLE : C.UI_BORDER);
      dotG.fillCircle(cardX + 190 + i * 16, cardY + 18, 5);
    }

    this.add.text(cardX + 12, cardY + 10, 'SECTOR-01: INDUSTRIAL YARD', {
      fontSize: '13px', fontFamily: 'monospace', color: '#88ccff',
    });
    this.add.text(cardX + 12, cardY + 32, 'THREAT LEVEL:', {
      fontSize: '11px', fontFamily: 'monospace', color: '#334466',
    });
    this.add.text(cardX + 12, cardY + 56, [
      'Abandoned industrial compound.',
      'AI patrol drones detected.',
      'Moderate loot concentration.',
      '',
      'LOOT: Scrap / Electronics / Meds',
      'ENEMY: Patrol Drones x4',
    ].join('\n'), {
      fontSize: '12px', fontFamily: 'monospace', color: '#557799',
      lineSpacing: 4,
    });

    // Enter sector button
    const btnY = cardY + 180;
    const btn = this.add.rectangle(x + panelW / 2, btnY + 20, panelW - 28, 52, 0x001122)
      .setStrokeStyle(1, C.EXTRACT)
      .setInteractive({ useHandCursor: true });

    const btnLabel = this.add.text(x + panelW / 2, btnY + 20, '> ENTER SECTOR <', {
      fontSize: '18px', fontFamily: 'monospace', color: '#00ffff',
    }).setOrigin(0.5);

    btn.on('pointerover', () => {
      btn.setFillStyle(0x002233);
      btnLabel.setStyle({ color: '#ffffff' });
    });
    btn.on('pointerout', () => {
      btn.setFillStyle(0x001122);
      btnLabel.setStyle({ color: '#00ffff' });
    });
    btn.on('pointerdown', () => this.enterSector());

    // Warning text
    this.add.text(x + panelW / 2, btnY + 60, 'WARNING: All inventory lost if you die.', {
      fontSize: '11px', fontFamily: 'monospace', color: '#553333',
    }).setOrigin(0.5);

    // Hotkey hints
    this.add.text(GAME_W / 2, GAME_H - 55, 'IN SECTOR: WASD Move  |  Mouse Aim  |  LMB Shoot  |  E Loot  |  F Extract  |  I Inventory', {
      fontSize: '11px', fontFamily: 'monospace', color: '#2a3a4a',
    }).setOrigin(0.5);
  }

  private buildStashOverlay() {
    this.stashContainer = this.add.container(0, 0).setVisible(false);

    const overlay = this.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, 0x000000, 0.82);
    const panel = this.add.rectangle(GAME_W / 2, GAME_H / 2, 760, 520, C.UI_BG)
      .setStrokeStyle(1, C.UI_BORDER);
    const title = this.add.text(GAME_W / 2, GAME_H / 2 - 240, '// STASH CONTENTS', {
      fontSize: '16px', fontFamily: 'monospace', color: '#00aaff',
    }).setOrigin(0.5);
    const hint = this.add.text(GAME_W / 2, GAME_H / 2 + 250, 'Click anywhere to close', {
      fontSize: '12px', fontFamily: 'monospace', color: '#334466',
    }).setOrigin(0.5);

    this.stashContainer.add([overlay, panel, title, hint]);

    overlay.setInteractive().on('pointerdown', () => this.toggleStash());
    panel.setInteractive();
  }

  private toggleStash() {
    this.showingStash = !this.showingStash;
    if (this.showingStash) {
      this.rebuildStashContents();
    }
    this.stashContainer.setVisible(this.showingStash);
  }

  private rebuildStashContents() {
    // Remove old content items (keep first 4: overlay, panel, title, hint)
    while (this.stashContainer.list.length > 4) {
      this.stashContainer.removeAt(4, true);
    }

    const stash = GameState.get().stash;
    const startX = GAME_W / 2 - 340;
    const startY = GAME_H / 2 - 200;
    const cols = 8;
    const slotSize = 76;

    const filled = stash.filter(s => s.item !== null);
    if (filled.length === 0) {
      this.stashContainer.add(
        this.add.text(GAME_W / 2, GAME_H / 2, 'STASH IS EMPTY\nComplete a run and extract loot to store it here.', {
          fontSize: '14px', fontFamily: 'monospace', color: '#334466',
          align: 'center', lineSpacing: 8,
        }).setOrigin(0.5)
      );
      return;
    }

    filled.forEach((slot, i) => {
      if (!slot.item) return;
      const col = i % cols;
      const row = Math.floor(i / cols);
      const sx = startX + col * slotSize;
      const sy = startY + row * slotSize;

      const bg = this.add.rectangle(sx + slotSize / 2, sy + slotSize / 2, slotSize - 4, slotSize - 4, 0x0a1620)
        .setStrokeStyle(1, slot.item.color);
      const label = this.add.text(sx + slotSize / 2, sy + slotSize / 2 - 8, slot.item.name, {
        fontSize: '9px', fontFamily: 'monospace', color: `#${slot.item.color.toString(16).padStart(6, '0')}`,
        wordWrap: { width: slotSize - 8 }, align: 'center',
      }).setOrigin(0.5);
      const qty = this.add.text(sx + slotSize / 2, sy + slotSize / 2 + 16, `x${slot.qty}`, {
        fontSize: '11px', fontFamily: 'monospace', color: '#88ccff',
      }).setOrigin(0.5);

      this.stashContainer.add([bg, label, qty]);
    });
  }

  private enterSector() {
    this.cameras.main.fadeOut(300, 0, 0, 0);
    this.time.delayedCall(320, () => {
      if (this.scene.isActive('UIScene')) this.scene.stop('UIScene');
      this.scene.start('SectorScene');
      this.scene.launch('UIScene');
    });
  }
}
