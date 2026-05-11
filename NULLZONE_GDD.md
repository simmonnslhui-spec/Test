# NULLZONE — Game Design Document
### Version 0.1 — Prototype Specification

---

## OVERVIEW

**Title:** NULLZONE  
**Genre:** 2D Top-Down Dark Sci-Fi Survival Looter  
**Platform:** Browser (Next.js + Phaser 3) → Desktop export potential  
**Target:** Solo / Small Team Development  
**Scope Tier:** Finishable Indie  

**Elevator Pitch:**  
You are a survivor scavenging AI-controlled sectors for supplies and forbidden technology. Every run is tense. Inventory space is your currency. Getting out alive is victory. One more room is always worth it — until it isn't.

---

## EMOTIONAL EXPERIENCE TARGETS

| Emotion | Trigger |
|---|---|
| Tension | Limited resources, enemy proximity |
| Greed | One more loot container ahead |
| Relief | Successful extraction |
| Attachment | Rare loot you don't want to lose |
| Satisfaction | Clean run, full inventory |
| Dread | Low HP, no ammo, enemies nearby |
| Curiosity | Unknown rooms, unexplored sectors |

---

## CORE GAME LOOP

```
[BASE CAMP]
    │
    ▼
Choose Sector
    │
    ▼
Enter Sector → Explore Rooms → Find Loot → Fight/Avoid Enemies
    │                                              │
    │               Inventory fills up ◄───────────┘
    │                      │
    │         ┌────────────┴────────────┐
    │         │                         │
    │    Push deeper?              Extract now?
    │    (more loot, more risk)    (safe but less loot)
    │         │                         │
    │         └────────────┬────────────┘
    │                      │
    │              [EXTRACTION ZONE]
    │               Hold F → Extract
    │                      │
    ▼                      ▼
DEATH (lose inventory)    SUCCESS (stash all loot)
    │                      │
    └──────────┬───────────┘
               │
           [BASE CAMP]
           Upgrade → Next Run
```

**If a feature does not strengthen this loop, remove it.**

---

## GAME WORLD

### Lore Summary

Corporate megacities run by AI conglomerates control 97% of habitable land. Zones outside corporate control are designated "NULL ZONES" — abandoned sectors where the AI's cleanup protocols eliminated civilian populations. Survivors scavenge these ruins for food, power, and salvage.

The protagonist's wife and daughter were killed in a "Sector Pacification Event" (a corporate euphemism for civilian extermination). Driven by grief and hatred of AI, the protagonist nevertheless finds themselves increasingly reliant on salvaged AI augmentation technology to survive.

**Core Themes:** Survival vs. morality | Technology dependence | Grief | Identity | Humanity vs. efficiency

### Story Delivery

Story is told through:
- Environmental details (blood stains, corporate propaganda posters, personal effects)
- Terminal logs (text-only, brief)
- Radio intercepts (audio lines, rare)
- Survivor notes in hidden containers
- The protagonist's own augmentation progression

**No cutscenes in MVP. No exposition dumps.**

---

## SECTOR DESIGN

### Structure

Sectors are **instanced, self-contained levels.** Not an open world.

Each sector is:
- Small enough to run in 5–15 minutes
- Replayable with randomized loot
- Linearly structured for MVP (rooms connected by corridors)
- Escalating in danger as you go deeper

### Sector Progression (Planned)

| Sector | Name | Threat | Key Loot |
|---|---|---|---|
| S-01 | Industrial Yard | Low | Scrap, Batteries, Ammo |
| S-02 | Transit Tunnels | Medium | Electronics, Meds |
| S-03 | Corporate Office | Medium-High | Data cores, AI components |
| S-04 | Drone Factory | High | Weapon parts, Prototype tech |
| S-05 | Server Facility | Very High | Forbidden AI tech |

### MVP: S-01 Industrial Yard

**Layout:** 4 linear rooms + 3 connecting corridors  
**Map size:** 55 × 12 tiles (1760 × 384 px at 32px/tile)  
**Enemies:** 4 Patrol Drones  
**Loot containers:** 6 (4 common, 2 rare chance)  
**Extraction zone:** Far end of Room 4

**Room Structure:**
```
[ROOM 0: START]──corridor──[ROOM 1]──corridor──[ROOM 2]──corridor──[ROOM 3: EXTRACT]
 No enemies         1 Drone          2 Drones          1 Drone
 1 loot             2 loot           2 loot             1 loot
```

---

## VISUAL DESIGN

### Art Style

Minimalist procedural graphics. No external sprite sheets required for MVP.  
All visuals generated using Phaser's Graphics API.

### Palette

| Element | Color | Hex |
|---|---|---|
| Background | Near black blue | `#06080f` |
| Floor | Dark navy | `#0e1018` |
| Floor grid | Subtle gridlines | `#12141e` |
| Wall | Dark grey-blue | `#1a1c28` |
| Wall edge (lit) | Lighter edge | `#272a3a` |
| Player | Bright green | `#00ff88` |
| Enemy (idle) | Red | `#cc3300` |
| Enemy (alert) | Orange | `#ff8800` |
| Enemy (chase) | Bright red | `#ff2200` |
| Loot container | Dark steel blue | `#1e2f3f` |
| Loot edge | Cyan-blue glow | `#4488aa` |
| Extraction zone | Cyan | `#00ffff` |
| UI background | Near-black navy | `#070c14` |
| UI text | Pale blue | `#88ccff` |
| UI accent | Bright blue | `#00aaff` |

### Loot Rarity Colors

| Rarity | Color |
|---|---|
| Common | Grey `#888888` |
| Uncommon | Blue `#4499ff` |
| Rare | Purple `#aa44ff` |
| Prototype | Orange `#ff8800` |
| Forbidden | Red-Pink `#ff0055` |

### Visual Atmosphere

- High contrast between lit floor areas and dark walls
- Pulsing glow effects on loot containers (scale with rarity)
- Pulsing cyan extraction zone
- Camera shake and screen flash on damage
- Fade transitions between scenes
- Enemy HP bars visible only when damaged

---

## PLAYER SYSTEMS

### Movement

- WASD movement, 8-directional
- Diagonal movement normalized (no speed boost)
- Collision with walls via Arcade Physics
- Sprite rotates toward mouse cursor (aim direction)

### Health

- Max HP: 100
- Damage from enemy bullets: 12 per hit
- No natural regen — requires medkits
- Death: lose all inventory, return to base at full HP

### Combat (MVP Weapon: 9mm Pistol)

- Left mouse button to shoot (hold for auto-fire)
- ~5.5 shots/second fire rate (180ms cooldown)
- Ammo: starts at 24, max 40
- Bullet travels in aimed direction, destroyed on wall/enemy hit
- Lifetime: 1100ms (prevents infinite-range bullets)

### Inventory

- **12 slots** — never enough
- Slot-based (not weight-based in MVP)
- Stackable items stack automatically
- Press I to open full inventory overlay
- Bottom HUD shows first 6 slots at all times

### Extraction

- Player must reach extraction zone in deepest room
- **Hold F for 2.8 seconds** to extract
- Progress bar fills on screen
- Release F = progress drains back (at 2.2× fill speed)
- Successful extraction: all inventory deposited to stash, full HP restored

---

## ENEMY SYSTEMS

### Patrol Drone (MVP Enemy)

**Visual:** Cross-shaped body (4 arms + center eye), color shifts by state

**Stats:**
- HP: 60
- Speed (patrol): 50 px/s
- Speed (chase): 88 px/s  
- Detection range: 210 px
- Lose range: 340 px
- Attack range: 160 px
- Attack cooldown: 1500ms
- Bullet damage: 12
- Bullet spread: ±0.07 radians

**AI State Machine:**

```
         ┌──────────────────────────────────────────┐
         │                                          │
     [PATROL]                              dist > LOSE_RANGE
    Move between                                   │
    2 patrol points                                │
         │                                         │
    dist < DETECT                          [CHASE]──┘
         │                               Move toward player
         ▼                                         │
      [ALERT]                             dist < ATTACK_RANGE
    Stop 550ms                                     │
         │                                         ▼
         └─────────────────────────────────►   [ATTACK]
                                           Stop + fire every 1.5s
```

**Patrol Pattern:** Each drone patrols between its spawn point and a randomly offset secondary point (±80px x, ±50px y).

**First-Hit Behavior:** Any drone hit by a player bullet while patrolling transitions to ALERT state immediately (even if player is outside detection range).

---

## LOOT SYSTEM

### Item Database (MVP)

| ID | Name | Rarity | Stack | Value | Effect |
|---|---|---|---|---|---|
| `scrap` | Scrap Metal | Common | 8 | 6cr | None |
| `battery` | Battery Cell | Common | 5 | 18cr | None |
| `ammo` | 9mm Ammo Pack | Common | 5 | 12cr | Restores 30 ammo |
| `medkit` | Field Medkit | Uncommon | 3 | 45cr | Restores 50 HP |
| `circuit` | Neural Circuit Board | Rare | 3 | 160cr | None |

### Loot Tables

**Common Container:**
- Scrap Metal: 38%
- Battery Cell: 26%
- Ammo Pack: 26%
- Medkit: 10%

**Rare Container:**
- Neural Circuit Board: 41%
- Medkit: 20%
- Battery Cell: 12%
- Ammo Pack: 12%
- Scrap Metal: 15%

### Interaction

- Player within 58 pixels of container
- Press **E** to loot
- Loot added to first available inventory slot (auto-stacking)
- If inventory full: error flash, no loot consumed
- Opened containers change texture and lose glow

---

## BASE CAMP SYSTEM

The base is the player's safe hub between runs.

### Features

- **Status Panel:** HP, ammo, run count, extraction count
- **Stash:** Persistent storage (40 slots) — survives all runs
- **Sector Selection:** Choose which sector to enter (1 in MVP)
- **Loot review:** After extraction, all loot auto-deposited to stash

### Base Rules

- Player always returns to base at full HP regardless of outcome
- Failed run: all inventory lost (dropped in sector), full HP restored
- Successful extraction: all inventory → stash, full HP restored

---

## PROGRESSION ROADMAP

### Phase 1: MVP (current)
- 1 sector (Industrial Yard)
- 1 weapon (9mm pistol)  
- 5 loot items
- 1 enemy type (Patrol Drone)
- Inventory + stash system
- Extraction system
- Base camp

### Phase 2: Core Loop Expansion
- 2 more sectors
- 2 more weapons (shotgun, SMG)
- 5 more item types (fuel, data cores, explosives)
- 2 more enemy types (Shield Drone, Turret)
- Base upgrades (workbench → improved weapons/carry capacity)

### Phase 3: Progression Systems
- Player stats (unlock larger inventory, speed, stamina)
- Crafting system (combine scrap + electronics → weapon mods)
- Randomized sector layout (procedural room generation)
- Mission objectives (optional risk/reward targets in sector)

### Phase 4: Augmentations (Late Game)
- Augmentation chair at base
- Unlock AI augmentations using rare materials
- Examples: Scanner pulse, Reflex boost, Drone hack, Auto-target
- Side effects: Increased detection range, visual glitches, instability meter

---

## TECHNICAL ARCHITECTURE

### Stack

- **Engine:** Phaser 3 (Arcade Physics)
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Rendering:** Phaser AUTO (WebGL preferred, Canvas fallback)
- **Physics:** Phaser Arcade (lightweight, sufficient for top-down)

### Scene Graph

```
BootScene       → Asset generation, splash screen
    │
    ▼
BaseScene       → Safe hub UI, stash, sector selection
    │
    ▼
SectorScene     → Main gameplay (parallel with UIScene)
  + UIScene     → HUD overlay (transparent camera, parallel scene)
    │
    ▼
BaseScene       → Return after extraction or death
```

### State Management

`GameState` singleton (`game/gameState.ts`) persists between scene transitions:
- Player HP, ammo
- Inventory slots (12)
- Stash slots (40)
- Run statistics

### Communication Pattern

SectorScene emits events → UIScene listens:
```typescript
// SectorScene fires:
this.events.emit('hp-changed');
this.events.emit('near-loot', { name, rare });
this.events.emit('extract-progress', 0.0..1.0);

// UIScene receives:
sector.events.on('hp-changed', () => this.refreshHP());
```

### File Structure

```
game/
├── constants.ts          Palette, physics params, tile size
├── types.ts              TypeScript interfaces (Item, Slot, DroneData, etc.)
├── gameState.ts          Singleton game state manager
├── data/
│   └── items.ts          Item definitions + loot tables + roll function
└── scenes/
    ├── BootScene.ts      Texture generation + splash → BaseScene
    ├── BaseScene.ts      Safe hub UI
    ├── SectorScene.ts    Main gameplay loop
    └── UIScene.ts        HUD overlay (parallel with SectorScene)

components/
└── GameWrapper.tsx       React component, dynamic Phaser init

app/game/
├── layout.tsx            Full-screen game layout (covers dental chrome)
└── page.tsx              Dynamic import of GameWrapper (ssr:false)
```

---

## DESIGN RULES

1. **Protect the core loop.** Every system must serve: Prepare → Enter → Loot → Decide → Extract
2. **Scope discipline is survival.** Do not add before it feels good.
3. **Inventory pressure is gameplay.** The player should never have enough space.
4. **Atmosphere over art.** A dark floor tile with good lighting > detailed sprite with flat lighting.
5. **Tension outside base.** The player should never feel comfortable in a sector.
6. **Loot satisfaction is mandatory.** Finding rare loot must feel like a moment.
7. **One more room.** Every design decision should ask: does this make the player want to push deeper?
8. **Finishable.** No feature added without a clear path to completion.

---

## WHAT SUCCESS LOOKS LIKE (MVP)

A player opens the game and within 60 seconds:
- Understands the loop (base → sector → loot → extract)
- Has their first tense encounter with a drone
- Makes a decision: extract now or push deeper?
- Feels either relief or regret after the run
- Immediately wants to start another run

**That is the entire goal of the prototype.**

---

*NULLZONE GDD v0.1 — Generated alongside prototype implementation*  
*Last updated: 2026-05-11*
