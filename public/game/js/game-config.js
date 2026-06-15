// ===== CONFIGURAÇÕES DO JOGO =====
// Genesis Platform - UPDATE 17.0

const GAME_CONFIG = {
    canvas: {
        width: 800,
        height: 450
    },
    physics: {
        gravity: 0.6,
        friction: 0.8,
        jumpPower: -12,
        dashSpeed: 15
    },
    mobile: {
        enabled: true,
        optimized: true,
        particleLimit: 30,
        enemyLimit: 15,
        bulletLimit: 30
    },
    performance: {
        maxParticles: 100,
        maxEnemies: 50,
        maxBullets: 100,
        shadowBlur: true
    }
};

// Constantes de Dificuldade
const DIFFICULTY = {
    NORMAL: { name: 'NORMAL', damageMultiplier: 1, enemyHPMultiplier: 1 },
    HARDCORE: { name: 'HARDCORE', damageMultiplier: 999, enemyHPMultiplier: 1.5 },
    GOD: { name: 'GOD', damageMultiplier: 1, enemyHPMultiplier: 3 },
    DAILY: { name: 'DAILY', damageMultiplier: 1, enemyHPMultiplier: 1.2 }
};

// Tipos de Inimigos
const ENEMY_TYPES = {
    basic: { hp: 3, speed: 2, color: '#f00', size: 30 },
    fast: { hp: 2, speed: 4, color: '#0ff', size: 25 },
    tank: { hp: 8, speed: 1, color: '#f80', size: 40 },
    shooter: { hp: 4, speed: 1.5, color: '#f0f', size: 30 },
    // ... mais tipos definidos no game-enemies.js
};

// Tipos de Power-ups
const POWERUP_TYPES = {
    shield: { duration: 300, color: '#0af', icon: '🛡️' },
    speed: { duration: 300, color: '#0f0', icon: '⚡' },
    damage: { duration: 300, color: '#f00', icon: '💥' },
    invincibility: { duration: 180, color: '#ff0', icon: '⭐' }
};

// Biomas
const BIOMES = {
    forest: { bg: '#2a4a2a', name: 'Floresta' },
    desert: { bg: '#8a6a3a', name: 'Deserto' },
    snow: { bg: '#d0e0f0', name: 'Neve' },
    volcano: { bg: '#4a1a1a', name: 'Vulcão' },
    ocean: { bg: '#1a3a5a', name: 'Oceano' },
    sky: { bg: '#5a7a9a', name: 'Céu' },
    cave: { bg: '#2a2a3a', name: 'Caverna' },
    cyber: { bg: '#1a1a2a', name: 'Cyber' },
    void: { bg: '#0a0a0a', name: 'Vazio' },
    rainbow: { bg: '#4a3a5a', name: 'Arco-íris' }
};

// Eventos Climáticos
const WEATHER_EVENTS = {
    electric_storm: { name: 'Tempestade Elétrica', duration: 600, color: '#ff0' },
    slippery_rain: { name: 'Chuva Escorregadia', duration: 600, color: '#08f' },
    fog: { name: 'Neblina', duration: 600, color: '#aaa' },
    meteor_shower: { name: 'Chuva de Meteoros', duration: 600, color: '#f80' },
    eclipse: { name: 'Eclipse', duration: 600, color: '#505' },
    low_gravity: { name: 'Gravidade Baixa', duration: 600, color: '#0ff' },
    inverted_world: { name: 'Mundo Invertido', duration: 600, color: '#f0f' }
};

// Configurações de Móveis (Hub)
const FURNITURE_SHOP = [
    { id: 'bed', name: 'Cama', icon: '🛏️', price: 500 },
    { id: 'table', name: 'Mesa', icon: '🪑', price: 300 },
    { id: 'chair', name: 'Cadeira', icon: '🪑', price: 150 },
    { id: 'bookshelf', name: 'Estante', icon: '📚', price: 400 },
    { id: 'sofa', name: 'Sofá', icon: '🛋️', price: 600 },
    { id: 'tv', name: 'TV', icon: '📺', price: 800 },
    { id: 'fridge', name: 'Geladeira', icon: '🧊', price: 700 },
    { id: 'stove', name: 'Fogão', icon: '🍳', price: 650 },
    { id: 'wardrobe', name: 'Armário', icon: '👔', price: 450 },
    { id: 'plant', name: 'Planta', icon: '🌿', price: 200 }
];

// Tipos de Peixes
const FISH_TYPES = [
    { id: 'common', name: 'Peixe Comum', icon: '🐟', chance: 0.5, sellPrice: 20 },
    { id: 'rare', name: 'Peixe Raro', icon: '🐠', chance: 0.8, sellPrice: 50 },
    { id: 'shark', name: 'Tubarão', icon: '🦈', chance: 0.95, sellPrice: 100 },
    { id: 'octopus', name: 'Polvo Gigante', icon: '🐙', chance: 0.99, sellPrice: 200 },
    { id: 'whale', name: 'Baleia Lendária', icon: '🐋', chance: 1.0, sellPrice: 500 }
];

// Tipos de Expedições
const EXPEDITION_TYPES = [
    { 
        id: 'quick_patrol', 
        name: 'Patrulha Rápida', 
        duration: 300000, // 5 min
        rewards: { coins: 100, crystals: 5 }
    },
    { 
        id: 'forest_exploration', 
        name: 'Exploração Florestal', 
        duration: 900000, // 15 min
        rewards: { coins: 300, crystals: 15, materials: 10 }
    },
    { 
        id: 'treasure_hunt', 
        name: 'Caça ao Tesouro', 
        duration: 1800000, // 30 min
        rewards: { coins: 600, crystals: 30, relicShards: 5 }
    },
    { 
        id: 'dangerous_mission', 
        name: 'Missão Perigosa', 
        duration: 3600000, // 60 min
        rewards: { coins: 1200, crystals: 60, relicShards: 10, essenceOrbs: 5 }
    }
];

console.log('✅ game-config.js carregado');
