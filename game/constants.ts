export const GAME_W = 1280;
export const GAME_H = 720;
export const TILE = 32;

export const PLAYER_SPEED = 170;
export const PLAYER_MAX_HP = 100;
export const PLAYER_MAX_AMMO = 40;
export const BULLET_SPEED = 520;
export const BULLET_LIFETIME = 1100;
export const BULLET_DAMAGE_PLAYER = 12;
export const BULLET_DAMAGE_ENEMY = 25;

export const ENEMY_SPEED = 88;
export const ENEMY_PATROL_SPEED = 50;
export const ENEMY_DETECT_RANGE = 210;
export const ENEMY_LOSE_RANGE = 340;
export const ENEMY_ATTACK_RANGE = 160;
export const ENEMY_ATTACK_CD = 1500;
export const ENEMY_ALERT_MS = 550;
export const ENEMY_HP = 60;

export const LOOT_RANGE = 58;
export const EXTRACTION_HOLD_MS = 2800;
export const INVENTORY_SLOTS = 12;

// Palette
export const C = {
  BG:           0x06080f,
  FLOOR:        0x0e1018,
  FLOOR_GRID:   0x12141e,
  WALL:         0x1a1c28,
  WALL_LIT:     0x272a3a,
  PLAYER:       0x00ff88,
  PLAYER_CORE:  0x00cc66,
  DRONE_IDLE:   0xcc3300,
  DRONE_ALERT:  0xff8800,
  DRONE_CHASE:  0xff2200,
  LOOT_BOX:     0x1e2f3f,
  LOOT_EDGE:    0x4488aa,
  LOOT_OPEN:    0x0f181f,
  EXTRACT:      0x00ffff,
  EXTRACT_DIM:  0x004444,
  BULLET_P:     0xffee22,
  BULLET_E:     0xff5500,
  UI_BG:        0x070c14,
  UI_BORDER:    0x1a3050,
  UI_TEXT:      0x88ccff,
  UI_DIM:       0x334466,
  HP_HIGH:      0x00cc44,
  HP_MED:       0xffaa00,
  HP_LOW:       0xff3300,
  COMMON:       0x888888,
  UNCOMMON:     0x4499ff,
  RARE:         0xaa44ff,
  PROTOTYPE:    0xff8800,
  FORBIDDEN:    0xff0055,
};
