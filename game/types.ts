export type Rarity = 'common' | 'uncommon' | 'rare' | 'prototype' | 'forbidden';
export type DroneState = 'patrol' | 'alert' | 'chase' | 'attack';

export interface Item {
  id: string;
  name: string;
  desc: string;
  rarity: Rarity;
  stackable: boolean;
  maxStack: number;
  value: number;
  color: number;
  onUse?: 'heal50' | 'ammo30';
}

export interface Slot {
  item: Item | null;
  qty: number;
}

export interface DroneData {
  sprite: Phaser.Physics.Arcade.Sprite;
  state: DroneState;
  hp: number;
  alertMs: number;
  attackCd: number;
  patrolTarget: Phaser.Math.Vector2;
  patrolAlt: Phaser.Math.Vector2;
  onAlt: boolean;
}

export interface LootData {
  sprite: Phaser.GameObjects.Sprite;
  glow: Phaser.GameObjects.Graphics;
  item: Item;
  qty: number;
  rare: boolean;
  opened: boolean;
}
