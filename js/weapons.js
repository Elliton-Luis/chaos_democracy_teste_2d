// MÁ IDEIA — Arsenal and physics-based equipment

export const WEAPONS = {
  pistola: {
    id: 'pistola',
    name: 'Pistola Tática',
    short: 'PISTOLA',
    color: '#e4e7e9',
    ammo: 12,
    cooldownTicks: 12,
    recoil: 75,
    range: 900,
    damage: 25,
    falloffStart: 180,
    minDamageMult: 0.35,
    reloadTicks: 75,
    spread: 0.025,
    hitscan: true,
    continuous: false,
    core: true,
    desc: 'Precisa, leve e confiável para combates rápidos.',
  },
  rifle: {
    id: 'rifle',
    name: 'Rifle de Assalto',
    short: 'RIFLE',
    color: '#b9e586',
    ammo: 24,
    cooldownTicks: 7,
    recoil: 65,
    range: 1050,
    damage: 19,
    falloffStart: 260,
    minDamageMult: 0.45,
    reloadTicks: 105,
    spread: 0.035,
    hitscan: true,
    continuous: true,
    core: true,
    desc: 'Equilíbrio ideal entre cadência, alcance e controle.',
  },
  submetralhadora: {
    id: 'submetralhadora',
    name: 'Submetralhadora',
    short: 'SMG',
    color: '#70e1db',
    ammo: 30,
    cooldownTicks: 5,
    recoil: 50,
    range: 650,
    damage: 13,
    falloffStart: 150,
    minDamageMult: 0.3,
    reloadTicks: 90,
    spread: 0.08,
    hitscan: true,
    continuous: true,
    core: true,
    desc: 'Alta cadência para pressionar rivais a curta e média distância.',
  },
  sniper: {
    id: 'sniper',
    name: 'Rifle Sniper',
    short: 'SNIPER',
    color: '#c8b4f6',
    ammo: 5,
    cooldownTicks: 65,
    recoil: 220,
    range: 1500,
    damage: 80,
    falloffStart: 420,
    minDamageMult: 0.62,
    reloadTicks: 125,
    spread: 0.005,
    hitscan: true,
    continuous: false,
    core: true,
    desc: 'Altíssimo dano e precisão extrema. A luneta reflete luz!',
  },
  metralhadora: {
    id: 'metralhadora',
    name: 'Metralhadora Pesada',
    short: 'PESADA',
    color: '#ffd078',
    ammo: 40,
    cooldownTicks: 6,
    recoil: 115,
    range: 850,
    damage: 16,
    falloffStart: 220,
    minDamageMult: 0.38,
    reloadTicks: 150,
    spread: 0.07,
    hitscan: true,
    continuous: true,
    core: true,
    desc: 'Fogo contínuo, recuo forte e recarga demorada.',
  },
  serra: {
    id: 'serra',
    name: 'Serra Elétrica',
    short: 'SERRA',
    color: '#ffb14d',
    ammo: 60,
    cooldownTicks: 6,
    recoil: 0,
    range: 82,
    coneRad: 0.65,
    damage: 11,
    knockback: 75,
    reloadTicks: 120,
    continuous: true,
    core: true,
    desc: 'Segure o disparo para atacar de perto; consome combustível.',
  },
  escopeta: {
    id: 'escopeta',
    name: 'Escopeta',
    short: 'ESCOPETA',
    color: '#ff9500',
    ammo: 4,
    cooldownTicks: 28,
    recoil: 440,
    range: 230,
    coneRad: 0.4,
    knockback: 720,
    continuous: false,
    core: true,
    desc: 'Empurrão forte de perto + recuo ideal para manobras no ar.',
  },
  foguetes: {
    id: 'foguetes',
    name: 'Lança-foguetes',
    short: 'FOGUETE',
    color: '#ff3b5c',
    ammo: 3,
    cooldownTicks: 40,
    recoil: 240,
    projectileSpeed: 740,
    explosionRadius: 135,
    explosionForce: 760,
    continuous: false,
    core: true,
    desc: 'Explosão radial massiva. Perfeito para rocket jump.',
  },
  martelo: {
    id: 'martelo',
    name: 'Martelo',
    short: 'MARTELO',
    color: '#ffe600',
    ammo: 5,
    cooldownTicks: 44,
    recoil: 100,
    range: 88,
    knockback: 860,
    continuous: false,
    core: true,
    desc: 'Golpe pesado que arremessa rivais para fora da plataforma.',
  },
  martelo_escolhido: {
    id: 'martelo_escolhido',
    name: 'Martelo do Escolhido',
    short: 'ESCOLHIDO',
    color: '#fff066',
    ammo: 99,
    cooldownTicks: 34,
    recoil: 120,
    range: 104,
    knockback: 1020,
    continuous: false,
    spawnable: false,
    desc: 'Poder desproporcional concedido pelo caos.',
  },
  gancho: {
    id: 'gancho',
    name: 'Gancho Tático',
    short: 'GANCHO',
    color: '#39ff14',
    ammo: 4,
    cooldownTicks: 24,
    recoil: 0,
    range: 430,
    pullForce: 700,
    continuous: false,
    core: true,
    desc: 'Puxa jogadores para o perigo ou te salva de uma queda.',
  },
};

export const CORE_WEAPON_IDS = Object.values(WEAPONS)
  .filter((w) => w.core)
  .map((w) => w.id);

export const SPAWNABLE_WEAPON_IDS = Object.values(WEAPONS)
  .filter((w) => w.spawnable !== false)
  .map((w) => w.id);

export function getWeaponDef(id) {
  return WEAPONS[id] || null;
}

/**
 * Computes distance-attenuated shot damage: full damage up to `falloffStart`,
 * smoothly decreasing down to `minDamageMult` at maximum weapon range.
 */
export function computeShotDamage(def, dist) {
  const base = def && def.damage ? def.damage : 0;
  if (base <= 0) return 0;
  const range = (def && def.range) || 900;
  const start = def && typeof def.falloffStart === 'number' ? def.falloffStart : Math.min(200, range * 0.22);
  const minMult = def && typeof def.minDamageMult === 'number' ? def.minDamageMult : 0.4;
  if (dist <= start) return base;
  const t = Math.min(1, Math.max(0, (dist - start) / Math.max(1, range - start)));
  return Math.max(1, Math.round(base * (1 - t * (1 - minMult))));
}

export function createWeaponPickup(id, weaponId, x, y) {
  const def = WEAPONS[weaponId] || WEAPONS.escopeta;
  return {
    id,
    weaponId: def.id,
    ammo: def.ammo,
    x,
    y,
    vx: 0,
    vy: 0,
    thrownBy: null,
    throwTicks: 0,
    radius: 16,
  };
}
