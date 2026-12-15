// MÁ IDEIA — Hand-authored maps and runtime platforms
import { ARENA_WIDTH, ARENA_HEIGHT } from './config.js';

export const MAPS = {
  piramides: {
    id: 'piramides',
    name: 'Pirâmides de Gizé',
    desc: 'Grande pirâmide escalonada, obeliscos, catacumbas e ponto de sniper no topo.',
    width: 2880,
    height: 960,
    deathmatch: true,
    theme: { bg: '#1e140c', grid: '#352516', plat: '#6e5233', platTop: '#f5c25b', passable: '#8b6941' },
    bounds: { left: 0, right: 2880, top: 0, bottom: 960 },
    hasWalls: true,
    hasCeiling: true,
    zones: [
      { x: 24, w: 580, label: 'TEMPLO OESTE', color: '#382616' },
      { x: 604, w: 1672, label: 'GRANDE PIRÂMIDE', color: '#452f1a' },
      { x: 2276, w: 580, label: 'TEMPLO LESTE', color: '#382616' },
    ],
    pickupSpawns: [
      { x: 1440, y: 220, weaponId: 'sniper' },
      { x: 280, y: 460, weaponId: 'rifle' },
      { x: 2600, y: 460, weaponId: 'rifle' },
      { x: 960, y: 565, weaponId: 'submetralhadora' },
      { x: 1920, y: 565, weaponId: 'escopeta' },
      { x: 1440, y: 565, weaponId: 'serra' },
      { x: 1260, y: 880, weaponId: 'foguetes' },
      { x: 1620, y: 880, weaponId: 'metralhadora' },
      { x: 610, y: 430, weaponId: 'gancho' },
    ],
    spawns: [
      { x: 150, y: 675 }, { x: 2730, y: 675 }, { x: 480, y: 675 },
      { x: 2400, y: 675 }, { x: 990, y: 565 }, { x: 1890, y: 565 },
      { x: 1120, y: 445 }, { x: 1760, y: 445 }, { x: 940, y: 875 },
      { x: 1940, y: 875 },
    ],
    platforms: [
      { id: 'ground', x: 0, y: 920, w: 2880, h: 40, solid: true },
      { id: 'ceiling', x: 0, y: 0, w: 2880, h: 24, solid: true },
      { id: 'left_wall', x: 0, y: 0, w: 24, h: 960, solid: true, isWall: true },
      { id: 'right_wall', x: 2856, y: 0, w: 24, h: 960, solid: true, isWall: true },
      // Desert floor with two entrances down into the catacombs
      { id: 'sand_l', x: 24, y: 720, w: 580, h: 30, solid: true },
      { id: 'sand_mid', x: 760, y: 720, w: 1360, h: 30, solid: true },
      { id: 'sand_r', x: 2276, y: 720, w: 580, h: 30, solid: true },
      // Temple courtyards & sandstone cover
      { id: 'sphinx_l', x: 320, y: 645, w: 86, h: 75, solid: true },
      { id: 'sphinx_r', x: 2474, y: 645, w: 86, h: 75, solid: true },
      { id: 'obelisk_l', x: 190, y: 500, w: 210, h: 18, passable: true },
      { id: 'obelisk_r', x: 2480, y: 500, w: 210, h: 18, passable: true },
      { id: 'ruin_wall_l', x: 475, y: 350, w: 28, h: 165, solid: true, isWall: true },
      { id: 'ruin_wall_r', x: 2377, y: 350, w: 28, h: 165, solid: true, isWall: true },
      { id: 'ruin_ledge_l', x: 510, y: 470, w: 210, h: 18, passable: true },
      { id: 'ruin_ledge_r', x: 2160, y: 470, w: 210, h: 18, passable: true },
      // Stepped Great Pyramid tiers
      { id: 'pyr_step1_l', x: 860, y: 610, w: 230, h: 20, passable: true },
      { id: 'pyr_step1_r', x: 1790, y: 610, w: 230, h: 20, passable: true },
      { id: 'pyr_chamber', x: 1160, y: 610, w: 560, h: 20, passable: true },
      { id: 'pyr_step2_l', x: 1010, y: 490, w: 210, h: 20, passable: true },
      { id: 'pyr_step2_r', x: 1660, y: 490, w: 210, h: 20, passable: true },
      { id: 'pyr_step3_l', x: 1150, y: 375, w: 170, h: 20, passable: true },
      { id: 'pyr_step3_r', x: 1560, y: 375, w: 170, h: 20, passable: true },
      { id: 'pyr_apex', x: 1330, y: 260, w: 220, h: 24, solid: true },
      // Tactical cover inside pyramid & catacombs
      { id: 'pyr_cover_l', x: 1190, y: 665, w: 68, h: 55, solid: true },
      { id: 'pyr_cover_r', x: 1622, y: 665, w: 68, h: 55, solid: true },
      { id: 'tomb_cover_l', x: 1060, y: 865, w: 76, h: 55, solid: true },
      { id: 'tomb_cover_r', x: 1744, y: 865, w: 76, h: 55, solid: true },
      { id: 'tomb_lift', x: 1370, y: 815, w: 140, h: 18, passable: true, move: { axis: 'y', amp: 65, speed: 1.1, phase: 0 } },
    ],
    tunnels: [
      { x: 110, y: 680, exits: [{ x: 2770, y: 675 }] },
      { x: 2770, y: 680, exits: [{ x: 110, y: 675 }] },
      { x: 1440, y: 880, exits: [{ x: 980, y: 565 }, { x: 1900, y: 565 }] },
      { x: 980, y: 570, exits: [{ x: 1440, y: 875 }] },
      { x: 1900, y: 570, exits: [{ x: 1440, y: 875 }] },
    ],
    hazards: [],
    presses: [],
    disallowedEvents: [],
  },

  metropole: {
    id: 'metropole',
    name: 'Telhados Neon',
    desc: 'Arranha-céus noturnos, passarelas suspensas, drones de carga e metrô subterrâneo.',
    width: 2880,
    height: 960,
    deathmatch: true,
    theme: { bg: '#090d1a', grid: '#17223b', plat: '#222f4d', platTop: '#00f0ff', passable: '#31426b' },
    bounds: { left: 0, right: 2880, top: 0, bottom: 960 },
    hasWalls: true,
    hasCeiling: true,
    zones: [
      { x: 24, w: 860, label: 'TORRE OESTE', color: '#141d33' },
      { x: 884, w: 1112, label: 'PASSARELA CENTRAL', color: '#1a1636' },
      { x: 1996, w: 860, label: 'TORRE LESTE', color: '#141d33' },
    ],
    pickupSpawns: [
      { x: 450, y: 340, weaponId: 'sniper' },
      { x: 2430, y: 340, weaponId: 'sniper' },
      { x: 1440, y: 390, weaponId: 'foguetes' },
      { x: 920, y: 655, weaponId: 'submetralhadora' },
      { x: 1960, y: 655, weaponId: 'escopeta' },
      { x: 1440, y: 655, weaponId: 'rifle' },
      { x: 1440, y: 880, weaponId: 'metralhadora' },
      { x: 500, y: 660, weaponId: 'gancho' },
      { x: 2380, y: 660, weaponId: 'serra' },
    ],
    spawns: [
      { x: 160, y: 655 }, { x: 2720, y: 655 }, { x: 520, y: 655 },
      { x: 2360, y: 655 }, { x: 1160, y: 655 }, { x: 1720, y: 655 },
      { x: 450, y: 340 }, { x: 2430, y: 340 }, { x: 1050, y: 875 },
      { x: 1830, y: 875 },
    ],
    platforms: [
      { id: 'ground', x: 0, y: 920, w: 2880, h: 40, solid: true },
      { id: 'ceiling', x: 0, y: 0, w: 2880, h: 24, solid: true },
      { id: 'left_wall', x: 0, y: 0, w: 24, h: 960, solid: true, isWall: true },
      { id: 'right_wall', x: 2856, y: 0, w: 24, h: 960, solid: true, isWall: true },
      // Main rooftop decks with shafts to the metro tunnel
      { id: 'roof_l', x: 24, y: 700, w: 740, h: 30, solid: true },
      { id: 'roof_mid', x: 900, y: 700, w: 1080, h: 30, solid: true },
      { id: 'roof_r', x: 2116, y: 700, w: 740, h: 30, solid: true },
      // AC units & rooftop cover
      { id: 'ac_l1', x: 280, y: 635, w: 80, h: 65, solid: true },
      { id: 'ac_l2', x: 600, y: 645, w: 70, h: 55, solid: true },
      { id: 'ac_m1', x: 1180, y: 635, w: 82, h: 65, solid: true },
      { id: 'ac_m2', x: 1618, y: 635, w: 82, h: 65, solid: true },
      { id: 'ac_r1', x: 2210, y: 645, w: 70, h: 55, solid: true },
      { id: 'ac_r2', x: 2520, y: 635, w: 80, h: 65, solid: true },
      // Upper skyscraper terraces & sniper nests
      { id: 'tower_l_mid', x: 180, y: 520, w: 320, h: 18, passable: true },
      { id: 'tower_l_top', x: 310, y: 380, w: 280, h: 20, passable: true },
      { id: 'tower_r_mid', x: 2380, y: 520, w: 320, h: 18, passable: true },
      { id: 'tower_r_top', x: 2290, y: 380, w: 280, h: 20, passable: true },
      // Moving cargo drones connecting towers to central skybridge
      { id: 'drone_l', x: 820, y: 460, w: 150, h: 18, passable: true, move: { axis: 'x', amp: 95, speed: 1.25, phase: 0 } },
      { id: 'drone_r', x: 1910, y: 460, w: 150, h: 18, passable: true, move: { axis: 'x', amp: 95, speed: 1.25, phase: Math.PI } },
      { id: 'skybridge', x: 1210, y: 430, w: 460, h: 20, passable: true },
      // Subway cover
      { id: 'metro_cover_l', x: 1120, y: 865, w: 80, h: 55, solid: true },
      { id: 'metro_cover_r', x: 1680, y: 865, w: 80, h: 55, solid: true },
    ],
    tunnels: [
      { x: 100, y: 660, exits: [{ x: 2780, y: 655 }] },
      { x: 2780, y: 660, exits: [{ x: 100, y: 655 }] },
      { x: 1440, y: 880, exits: [{ x: 450, y: 340 }, { x: 2430, y: 340 }] },
    ],
    hazards: [],
    presses: [],
    disallowedEvents: [],
  },

  industrial: {
    id: 'industrial', name: 'Complexo Industrial',
    desc: 'Depósitos, passarela, oficina e corredor subterrâneo.',
    width: 3360, height: 960, deathmatch: true,
    theme: { bg: '#141820', grid: '#202935', plat: '#39434c', platTop: '#f1a83b', passable: '#52616a' },
    bounds: { left: 0, right: 3360, top: 0, bottom: 960 },
    hasWalls: true, hasCeiling: true,
    zones: [
      { x: 24, w: 530, label: 'DEPÓSITO 01', color: '#263742' },
      { x: 554, w: 350, label: 'OFICINA', color: '#3b342d' },
      { x: 904, w: 752, label: 'ÁREA INDUSTRIAL', color: '#26353c' },
      { x: 1656, w: 350, label: 'SALA DE CONTROLE', color: '#283d45' },
      { x: 2006, w: 530, label: 'DEPÓSITO 02', color: '#3b3530' },
      { x: 2536, w: 800, label: 'EXPEDIÇÃO', color: '#303d39' },
    ],
    pickupSpawns: [
      { x: 270, y: 660, weaponId: 'submetralhadora' },
      { x: 665, y: 460, weaponId: 'serra' },
      { x: 1090, y: 410, weaponId: 'sniper' },
      { x: 1455, y: 410, weaponId: 'rifle' },
      { x: 1880, y: 460, weaponId: 'metralhadora' },
      { x: 2290, y: 660, weaponId: 'escopeta' },
      { x: 1280, y: 880, weaponId: 'foguetes' },
      { x: 3040, y: 660, weaponId: 'rifle' },
    ],
    spawns: [
      { x: 180, y: 650 }, { x: 2380, y: 650 }, { x: 800, y: 650 },
      { x: 1760, y: 650 }, { x: 1120, y: 420 }, { x: 1440, y: 420 },
      { x: 470, y: 800 }, { x: 2090, y: 800 }, { x: 3100, y: 650 },
    ],
    platforms: [
      { id: 'ground', x: 0, y: 920, w: 3360, h: 40, solid: true },
      { id: 'ceiling', x: 0, y: 0, w: 3360, h: 24, solid: true },
      { id: 'left_wall', x: 0, y: 0, w: 24, h: 960, solid: true, isWall: true },
      { id: 'right_wall', x: 3336, y: 0, w: 24, h: 960, solid: true, isWall: true },
      // Broken main floor creates entrances to the underground corridor.
      { id: 'floor_l', x: 24, y: 700, w: 550, h: 30, solid: true },
      { id: 'floor_mid', x: 720, y: 700, w: 1120, h: 30, solid: true },
      { id: 'floor_r', x: 1986, y: 700, w: 1350, h: 30, solid: true },
      { id: 'crate_l', x: 370, y: 620, w: 80, h: 80, solid: true },
      { id: 'crate_c1', x: 1000, y: 630, w: 70, h: 70, solid: true },
      { id: 'crate_c2', x: 1490, y: 630, w: 70, h: 70, solid: true },
      { id: 'crate_r', x: 2110, y: 620, w: 80, h: 80, solid: true },
      // Low cover breaks up long sightlines without closing the main route.
      { id: 'crate_l2', x: 525, y: 650, w: 48, h: 50, solid: true },
      { id: 'machine_l', x: 825, y: 635, w: 86, h: 65, solid: true },
      { id: 'machine_r', x: 1650, y: 635, w: 86, h: 65, solid: true },
      { id: 'crate_r2', x: 1987, y: 650, w: 48, h: 50, solid: true },
      // Upper rooms have openings below: a defended angle can be flanked.
      { id: 'workshop_wall', x: 540, y: 325, w: 28, h: 175, solid: true, isWall: true },
      { id: 'control_wall', x: 1992, y: 325, w: 28, h: 175, solid: true, isWall: true },
      { id: 'tunnel_cover_l', x: 960, y: 875, w: 75, h: 45, solid: true },
      { id: 'tunnel_cover_r', x: 1525, y: 875, w: 75, h: 45, solid: true },
      { id: 'shipping_crate', x: 2810, y: 610, w: 100, h: 90, solid: true },
      { id: 'shipping_cover', x: 3160, y: 645, w: 65, h: 55, solid: true },
      { id: 'shipping_wall', x: 2620, y: 330, w: 28, h: 170, solid: true, isWall: true },
      { id: 'shelf_l', x: 250, y: 500, w: 250, h: 18, passable: true },
      { id: 'shelf_r', x: 2060, y: 500, w: 250, h: 18, passable: true },
      { id: 'workshop', x: 560, y: 500, w: 230, h: 18, passable: true },
      { id: 'control', x: 1770, y: 500, w: 230, h: 18, passable: true },
      { id: 'stairs_l', x: 600, y: 590, w: 115, h: 16, passable: true },
      { id: 'stairs_r', x: 1845, y: 590, w: 115, h: 16, passable: true },
      { id: 'shipping_step', x: 2655, y: 575, w: 150, h: 16, passable: true },
      { id: 'shipping_catwalk', x: 2830, y: 485, w: 345, h: 18, passable: true },
      { id: 'catwalk', x: 940, y: 450, w: 680, h: 20, passable: true },
      { id: 'lift_l', x: 790, y: 550, w: 140, h: 18, passable: true, move: { axis: 'y', amp: 90, speed: 1, phase: 0 } },
      { id: 'lift_r', x: 1630, y: 550, w: 140, h: 18, passable: true, move: { axis: 'y', amp: 90, speed: 1, phase: Math.PI } },
      { id: 'vent_l', x: 650, y: 300, w: 250, h: 18, passable: true },
      { id: 'vent_r', x: 1660, y: 300, w: 250, h: 18, passable: true },
    ],
    tunnels: [
      { x: 110, y: 660, exits: [{ x: 2440, y: 650 }] },
      { x: 2450, y: 660, exits: [{ x: 120, y: 650 }] },
      { x: 1200, y: 660, exits: [{ x: 1200, y: 400 }, { x: 1360, y: 400 }] },
      { x: 1200, y: 400, exits: [{ x: 1200, y: 650 }] },
      { x: 1360, y: 400, exits: [{ x: 1360, y: 650 }] },
      { x: 2200, y: 875, exits: [{ x: 3100, y: 650 }] },
      { x: 3100, y: 660, exits: [{ x: 2200, y: 865 }] },
    ],
    hazards: [], presses: [], disallowedEvents: [],
  },
  laboratorio: {
    id: 'laboratorio',
    name: 'O Laboratório',
    desc: 'Arena limpa com rotas verticais, bordas letais e espaço para emboscadas.',
    theme: { bg: '#0c1018', grid: '#141c2b', plat: '#28364f', platTop: '#56d8ff', passable: '#364663' },
    bounds: { left: 20, right: ARENA_WIDTH - 20, top: 20, bottom: ARENA_HEIGHT + 70 },
    hasWalls: false,
    hasCeiling: true,
    spawns: [
      { x: 300, y: 510 }, { x: 980, y: 510 },
      { x: 460, y: 360 }, { x: 820, y: 360 },
      { x: 640, y: 200 }, { x: 260, y: 360 },
      { x: 1020, y: 360 }, { x: 640, y: 510 },
      { x: 360, y: 200 }, { x: 920, y: 200 },
      { x: 520, y: 510 }, { x: 760, y: 510 },
    ],
    platforms: [
      // Main lower deck with generous lethal drop pits on both flanks for deliberate ledge plays
      { id: 'floor_main', x: 220, y: 580, w: 840, h: 28, solid: true },
      // Mid flank ledges (great for chase/escape & vertical climbs)
      { id: 'mid_l', x: 130, y: 430, w: 230, h: 18, passable: true },
      { id: 'mid_r', x: 920, y: 430, w: 230, h: 18, passable: true },
      // Center contested bridge (prime weapon & ambush spot)
      { id: 'center', x: 480, y: 350, w: 320, h: 20, passable: true },
      // High-ground perches (escape lava & control center)
      { id: 'top_l', x: 250, y: 235, w: 200, h: 16, passable: true },
      { id: 'top_r', x: 830, y: 235, w: 200, h: 16, passable: true },
    ],
    hazards: [],
    presses: [],
    disallowedEvents: [],
  },

  fabrica: {
    id: 'fabrica',
    name: 'A Fábrica de Acidentes',
    desc: 'Esteiras, plataformas móveis e prensas com aviso prévio.',
    theme: { bg: '#120e0c', grid: '#241b16', plat: '#3e2d25', platTop: '#ff9500', passable: '#543c2f' },
    bounds: { left: 20, right: ARENA_WIDTH - 20, top: 20, bottom: ARENA_HEIGHT + 70 },
    hasWalls: true,
    hasCeiling: true,
    spawns: [
      { x: 230, y: 500 }, { x: 1050, y: 500 },
      { x: 480, y: 460 }, { x: 800, y: 460 },
      { x: 640, y: 270 }, { x: 300, y: 270 },
      { x: 980, y: 270 }, { x: 640, y: 500 },
      { x: 180, y: 360 }, { x: 1100, y: 360 },
      { x: 410, y: 270 }, { x: 870, y: 270 },
    ],
    platforms: [
      // Conveyor belts on bottom
      { id: 'conv_l', x: 130, y: 585, w: 380, h: 26, solid: true, conveyor: 220 },
      { id: 'conv_r', x: 770, y: 585, w: 380, h: 26, solid: true, conveyor: -220 },
      // Central anvil platform
      { id: 'mid_core', x: 520, y: 555, w: 240, h: 28, solid: true },
      // Moving shuttle platforms
      { id: 'move_l', x: 160, y: 400, w: 200, h: 18, passable: true, move: { axis: 'x', amp: 110, speed: 1.5, phase: 0 } },
      { id: 'move_r', x: 920, y: 400, w: 200, h: 18, passable: true, move: { axis: 'x', amp: 110, speed: 1.5, phase: Math.PI } },
      // Upper catwalk
      { id: 'catwalk', x: 380, y: 250, w: 520, h: 18, passable: true },
      // Side bumpers
      { id: 'wall_l', x: 20, y: 150, w: 24, h: 380, solid: true, isWall: true },
      { id: 'wall_r', x: ARENA_WIDTH - 44, y: 150, w: 24, h: 380, solid: true, isWall: true },
    ],
    hazards: [],
    presses: [
      { id: 'press_c', x: 560, y: 445, w: 160, h: 110, periodTicks: 300, warnTicks: 75, activeTicks: 32, offsetTicks: 120 },
    ],
    disallowedEvents: [],
  },

  abismo: {
    id: 'abismo',
    name: 'O Abismo',
    desc: 'Ilhas pequenas sobre o vazio letal. Um empurrão resolve.',
    theme: { bg: '#090714', grid: '#17122e', plat: '#2b204d', platTop: '#c77dff', passable: '#3f2e6e' },
    bounds: { left: 10, right: ARENA_WIDTH - 10, top: 20, bottom: ARENA_HEIGHT - 10 },
    hasWalls: false,
    hasCeiling: false,
    spawns: [
      { x: 260, y: 430 }, { x: 1020, y: 430 },
      { x: 640, y: 450 }, { x: 450, y: 290 },
      { x: 830, y: 290 }, { x: 640, y: 190 },
      { x: 210, y: 250 }, { x: 1070, y: 250 },
      { x: 320, y: 430 }, { x: 960, y: 430 },
      { x: 580, y: 450 }, { x: 700, y: 450 },
    ],
    platforms: [
      { id: 'isl_l', x: 170, y: 500, w: 200, h: 24, solid: true },
      { id: 'isl_c', x: 530, y: 520, w: 220, h: 24, solid: true },
      { id: 'isl_r', x: 910, y: 500, w: 200, h: 24, solid: true },
      { id: 'mid_l', x: 350, y: 365, w: 190, h: 18, passable: true },
      { id: 'mid_r', x: 740, y: 365, w: 190, h: 18, passable: true },
      { id: 'high_l', x: 140, y: 250, w: 150, h: 16, passable: true },
      { id: 'high_c', x: 550, y: 220, w: 180, h: 16, passable: true },
      { id: 'high_r', x: 990, y: 250, w: 150, h: 16, passable: true },
    ],
    hazards: [
      { id: 'abyss_void', x: 0, y: ARENA_HEIGHT - 28, w: ARENA_WIDTH, h: 60, type: 'void' },
    ],
    presses: [],
    disallowedEvents: [],
  },

  elevador: {
    id: 'elevador',
    name: 'O Elevador',
    desc: 'Plataformas sobem e descem sem parar. Boa sorte planejando.',
    theme: { bg: '#081214', grid: '#11272b', plat: '#1c3e45', platTop: '#00f5d4', passable: '#275761' },
    bounds: { left: 20, right: ARENA_WIDTH - 20, top: 20, bottom: ARENA_HEIGHT + 70 },
    hasWalls: true,
    hasCeiling: true,
    spawns: [
      { x: 250, y: 390 }, { x: 1030, y: 390 },
      { x: 640, y: 420 }, { x: 460, y: 310 },
      { x: 820, y: 310 }, { x: 640, y: 210 },
      { x: 250, y: 230 }, { x: 1030, y: 230 },
      { x: 580, y: 420 }, { x: 700, y: 420 },
      { x: 300, y: 390 }, { x: 980, y: 390 },
    ],
    platforms: [
      { id: 'base_c', x: 490, y: 590, w: 300, h: 24, solid: true },
      { id: 'elev_l', x: 150, y: 410, w: 220, h: 20, passable: true, move: { axis: 'y', amp: 150, speed: 1.35, phase: 0 } },
      { id: 'elev_r', x: 910, y: 410, w: 220, h: 20, passable: true, move: { axis: 'y', amp: 150, speed: 1.35, phase: Math.PI } },
      { id: 'elev_ml', x: 390, y: 340, w: 170, h: 18, passable: true, move: { axis: 'y', amp: 110, speed: 1.8, phase: 1.5 } },
      { id: 'elev_mr', x: 720, y: 340, w: 170, h: 18, passable: true, move: { axis: 'y', amp: 110, speed: 1.8, phase: 4.6 } },
      { id: 'top_c', x: 540, y: 200, w: 200, h: 18, passable: true },
      { id: 'wall_l', x: 20, y: 100, w: 24, h: 500, solid: true, isWall: true },
      { id: 'wall_r', x: ARENA_WIDTH - 44, y: 100, w: 24, h: 500, solid: true, isWall: true },
    ],
    hazards: [],
    presses: [],
    disallowedEvents: [],
  },

  gambiarra: {
    id: 'gambiarra',
    name: 'A Gambiarra',
    desc: 'Estruturas instáveis, plataformas que cedem e pesos pendurados.',
    theme: { bg: '#141108', grid: '#262111', plat: '#453b1c', platTop: '#ffe600', passable: '#5c4e24' },
    bounds: { left: 20, right: ARENA_WIDTH - 20, top: 20, bottom: ARENA_HEIGHT + 70 },
    hasWalls: false,
    hasCeiling: true,
    spawns: [
      { x: 260, y: 490 }, { x: 1020, y: 490 },
      { x: 640, y: 490 }, { x: 430, y: 340 },
      { x: 850, y: 340 }, { x: 640, y: 210 },
      { x: 240, y: 250 }, { x: 1040, y: 250 },
      { x: 570, y: 490 }, { x: 710, y: 490 },
      { x: 350, y: 340 }, { x: 930, y: 340 },
    ],
    platforms: [
      // Stable small anchors
      { id: 'anchor_l', x: 180, y: 565, w: 180, h: 24, solid: true },
      { id: 'anchor_c', x: 550, y: 565, w: 180, h: 24, solid: true },
      { id: 'anchor_r', x: 920, y: 565, w: 180, h: 24, solid: true },
      // Collapsible/unstable bridges between anchors
      { id: 'fragile_l', x: 375, y: 565, w: 160, h: 16, passable: true, unstable: true },
      { id: 'fragile_r', x: 745, y: 565, w: 160, h: 16, passable: true, unstable: true },
      // Articulated swinging/bobbing platforms
      { id: 'artic_l', x: 300, y: 390, w: 220, h: 18, passable: true, move: { axis: 'x', amp: 65, speed: 2.1, phase: 0.4 }, unstable: true },
      { id: 'artic_r', x: 760, y: 390, w: 220, h: 18, passable: true, move: { axis: 'x', amp: 65, speed: 2.1, phase: 3.5 }, unstable: true },
      // Top beam
      { id: 'top_l', x: 170, y: 255, w: 170, h: 16, passable: true },
      { id: 'top_c', x: 530, y: 235, w: 220, h: 16, passable: true, unstable: true },
      { id: 'top_r', x: 940, y: 255, w: 170, h: 16, passable: true },
    ],
    hazards: [],
    presses: [],
    pendulums: [
      { id: 'pend_1', pivotX: 640, pivotY: 40, length: 280, radius: 26, maxAngle: 0.95, speed: 1.6, phase: 0 },
    ],
    disallowedEvents: [],
  },

  coliseu: {
    id: 'coliseu',
    name: 'Coliseu Imperial',
    desc: 'Anfiteatro romano com pódio central, galerias elevadas e fossos de gladiadores.',
    theme: { bg: '#19130f', grid: '#2e231c', plat: '#5e4b3c', platTop: '#e8b95b', passable: '#78604c' },
    bounds: { left: 20, right: ARENA_WIDTH - 20, top: 20, bottom: ARENA_HEIGHT + 70 },
    hasWalls: false,
    hasCeiling: true,
    spawns: [
      { x: 250, y: 515 }, { x: 1030, y: 515 },
      { x: 460, y: 515 }, { x: 820, y: 515 },
      { x: 640, y: 410 }, { x: 240, y: 315 },
      { x: 1040, y: 315 }, { x: 640, y: 205 },
      { x: 300, y: 515 }, { x: 980, y: 515 },
      { x: 560, y: 410 }, { x: 720, y: 410 },
    ],
    platforms: [
      // Left & right arena sands with gladiator drop pits at flanks
      { id: 'arena_l', x: 160, y: 575, w: 340, h: 28, solid: true },
      { id: 'arena_r', x: 780, y: 575, w: 340, h: 28, solid: true },
      // Elevated central marble podium
      { id: 'podium_c', x: 510, y: 495, w: 260, h: 32, solid: true },
      // Low marble columns for cover
      { id: 'pillar_l', x: 350, y: 525, w: 46, h: 50, solid: true },
      { id: 'pillar_r', x: 884, y: 525, w: 46, h: 50, solid: true },
      // Spectator wooden galleries
      { id: 'gallery_l', x: 120, y: 365, w: 250, h: 18, passable: true },
      { id: 'gallery_r', x: 910, y: 365, w: 250, h: 18, passable: true },
      // Royal box overhead
      { id: 'royal_box', x: 470, y: 255, w: 340, h: 20, passable: true },
    ],
    hazards: [],
    presses: [],
    disallowedEvents: [],
  },

  vulcao: {
    id: 'vulcao',
    name: 'Caldeira Vulcânica',
    desc: 'Ilhas de obsidiana e ponte móvel sobre um mar de magma incandescente.',
    theme: { bg: '#160808', grid: '#2c1111', plat: '#3b2424', platTop: '#ff5a1f', passable: '#52302c' },
    bounds: { left: 10, right: ARENA_WIDTH - 10, top: 20, bottom: ARENA_HEIGHT - 10 },
    hasWalls: false,
    hasCeiling: false,
    spawns: [
      { x: 240, y: 455 }, { x: 1040, y: 455 },
      { x: 640, y: 390 }, { x: 430, y: 295 },
      { x: 850, y: 295 }, { x: 640, y: 185 },
      { x: 210, y: 250 }, { x: 1070, y: 250 },
      { x: 300, y: 455 }, { x: 980, y: 455 },
      { x: 580, y: 390 }, { x: 700, y: 390 },
    ],
    platforms: [
      // Volcanic basalt islands
      { id: 'basalt_l', x: 140, y: 520, w: 230, h: 28, solid: true },
      { id: 'basalt_r', x: 910, y: 520, w: 230, h: 28, solid: true },
      // Central floating magma bridge (moves vertically!)
      { id: 'magma_bridge', x: 520, y: 465, w: 240, h: 22, solid: true, move: { axis: 'y', amp: 55, speed: 1.4, phase: 0 } },
      // Mid obsidian crags
      { id: 'crag_l', x: 320, y: 345, w: 200, h: 18, passable: true },
      { id: 'crag_r', x: 760, y: 345, w: 200, h: 18, passable: true },
      // High volcanic peaks
      { id: 'peak_l', x: 120, y: 240, w: 165, h: 16, passable: true },
      { id: 'peak_c', x: 545, y: 215, w: 190, h: 16, passable: true },
      { id: 'peak_r', x: 995, y: 240, w: 165, h: 16, passable: true },
    ],
    hazards: [
      { id: 'caldera_magma', x: 0, y: ARENA_HEIGHT - 30, w: ARENA_WIDTH, h: 64, type: 'void' },
    ],
    presses: [],
    disallowedEvents: [],
  },
};

export const MAP_LIST = Object.values(MAPS);

export function getMapConfig(mapId) {
  return MAPS[mapId] || MAPS.laboratorio;
}

export function createRuntimePlatforms(mapCfg) {
  return mapCfg.platforms.map((p) => ({
    ...p,
    baseX: p.x,
    baseY: p.y,
    vx: 0,
    vy: 0,
    active: true,
    // For unstable/disappearing platforms
    collapseState: 'idle', // 'idle' | 'warning' | 'gone'
    collapseTimer: 0,
    respawnTimer: 0,
    // For earthquake offset
    quakeX: 0,
    quakeY: 0,
  }));
}
