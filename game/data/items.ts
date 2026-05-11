import { Item } from '../types';
import { C } from '../constants';

export const ITEMS: Record<string, Item> = {
  scrap: {
    id: 'scrap',
    name: 'Scrap Metal',
    desc: 'Salvaged structural material. Useful for base repairs.',
    rarity: 'common',
    stackable: true,
    maxStack: 8,
    value: 6,
    color: C.COMMON,
  },
  battery: {
    id: 'battery',
    name: 'Battery Cell',
    desc: 'Corporate power cell. Powers equipment.',
    rarity: 'common',
    stackable: true,
    maxStack: 5,
    value: 18,
    color: C.UNCOMMON,
  },
  medkit: {
    id: 'medkit',
    name: 'Field Medkit',
    desc: 'Emergency medical supplies. Restores 50 HP when used.',
    rarity: 'uncommon',
    stackable: true,
    maxStack: 3,
    value: 45,
    color: C.UNCOMMON,
    onUse: 'heal50',
  },
  ammo: {
    id: 'ammo',
    name: '9mm Ammo Pack',
    desc: 'Standard ballistic rounds. Restores 30 ammo when used.',
    rarity: 'common',
    stackable: true,
    maxStack: 5,
    value: 12,
    color: C.COMMON,
    onUse: 'ammo30',
  },
  circuit: {
    id: 'circuit',
    name: 'Neural Circuit Board',
    desc: 'Salvaged AI processing unit. High black market value.',
    rarity: 'rare',
    stackable: true,
    maxStack: 3,
    value: 160,
    color: C.RARE,
  },
};

export const LOOT_TABLE_COMMON = [
  { item: ITEMS.scrap,   w: 38 },
  { item: ITEMS.battery, w: 26 },
  { item: ITEMS.ammo,    w: 26 },
  { item: ITEMS.medkit,  w: 10 },
];

export const LOOT_TABLE_RARE = [
  { item: ITEMS.scrap,   w: 15 },
  { item: ITEMS.battery, w: 12 },
  { item: ITEMS.ammo,    w: 12 },
  { item: ITEMS.medkit,  w: 20 },
  { item: ITEMS.circuit, w: 41 },
];

export function rollLoot(rare: boolean): Item {
  const table = rare ? LOOT_TABLE_RARE : LOOT_TABLE_COMMON;
  const total = table.reduce((s, e) => s + e.w, 0);
  let r = Math.random() * total;
  for (const e of table) {
    r -= e.w;
    if (r <= 0) return e.item;
  }
  return table[table.length - 1].item;
}
