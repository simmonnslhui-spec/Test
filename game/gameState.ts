import { Slot, Item } from './types';
import { INVENTORY_SLOTS, PLAYER_MAX_HP, PLAYER_MAX_AMMO } from './constants';

interface State {
  hp: number;
  maxHp: number;
  ammo: number;
  maxAmmo: number;
  inventory: Slot[];
  stash: Slot[];
  runsCompleted: number;
  totalExtracted: number;
}

function makeSlots(n: number): Slot[] {
  return Array.from({ length: n }, () => ({ item: null, qty: 0 }));
}

function fresh(): State {
  return {
    hp: PLAYER_MAX_HP,
    maxHp: PLAYER_MAX_HP,
    ammo: 24,
    maxAmmo: PLAYER_MAX_AMMO,
    inventory: makeSlots(INVENTORY_SLOTS),
    stash: makeSlots(40),
    runsCompleted: 0,
    totalExtracted: 0,
  };
}

class GameStateManager {
  private s: State = fresh();

  get() { return this.s; }

  damage(n: number) {
    this.s.hp = Math.max(0, this.s.hp - n);
  }

  heal(n: number) {
    this.s.hp = Math.min(this.s.maxHp, this.s.hp + n);
  }

  useAmmo(): boolean {
    if (this.s.ammo <= 0) return false;
    this.s.ammo--;
    return true;
  }

  restoreAmmo(n: number) {
    this.s.ammo = Math.min(this.s.maxAmmo, this.s.ammo + n);
  }

  addToInventory(item: Item, qty = 1): boolean {
    const inv = this.s.inventory;
    // Stack onto existing
    if (item.stackable) {
      for (const slot of inv) {
        if (slot.item?.id === item.id && slot.qty < item.maxStack) {
          const add = Math.min(qty, item.maxStack - slot.qty);
          slot.qty += add;
          qty -= add;
          if (qty <= 0) return true;
        }
      }
    }
    // Fill empty slots
    while (qty > 0) {
      const empty = inv.find(s => s.item === null);
      if (!empty) return false;
      const stack = Math.min(qty, item.maxStack);
      empty.item = item;
      empty.qty = stack;
      qty -= stack;
    }
    return true;
  }

  useItem(slotIdx: number): string | null {
    const slot = this.s.inventory[slotIdx];
    if (!slot?.item?.onUse) return null;
    const effect = slot.item.onUse;
    if (effect === 'heal50') this.heal(50);
    if (effect === 'ammo30') this.restoreAmmo(30);
    slot.qty--;
    if (slot.qty <= 0) { slot.item = null; slot.qty = 0; }
    return effect;
  }

  isFull(): boolean {
    return this.s.inventory.every(s => s.item !== null);
  }

  usedSlots(): number {
    return this.s.inventory.filter(s => s.item !== null).length;
  }

  clearInventory() {
    this.s.inventory = makeSlots(INVENTORY_SLOTS);
  }

  depositToStash() {
    const inv = this.s.inventory;
    const stash = this.s.stash;
    for (const slot of inv) {
      if (!slot.item) continue;
      let rem = slot.qty;
      for (const ss of stash) {
        if (!rem) break;
        if (ss.item?.id === slot.item.id && ss.qty < slot.item.maxStack) {
          const add = Math.min(rem, slot.item.maxStack - ss.qty);
          ss.qty += add;
          rem -= add;
        }
      }
      while (rem > 0) {
        const empty = stash.find(s => s.item === null);
        if (!empty) break;
        const stack = Math.min(rem, slot.item.maxStack);
        empty.item = slot.item;
        empty.qty = stack;
        rem -= stack;
      }
      slot.item = null;
      slot.qty = 0;
    }
  }

  onExtractSuccess() {
    this.depositToStash();
    this.s.runsCompleted++;
    this.s.totalExtracted++;
    this.s.hp = this.s.maxHp;
    this.s.ammo = 24;
  }

  onRunFailed() {
    this.clearInventory();
    this.s.runsCompleted++;
    this.s.hp = this.s.maxHp;
    this.s.ammo = 24;
  }
}

export const GameState = new GameStateManager();
