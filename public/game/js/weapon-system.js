// Genesis Platform - Weapon System
console.log('🔫 Carregando weapon-system.js...');

const WEAPONS = {
    pistol:     { name: 'Pistola',        icon: '🔫', damage: 1,  fireRate: 15,  speed: 12, color: '#ff0', type: 'bullet',   spread: 0,    pierce: 0,  cost: 0     },
    shotgun:    { name: 'Escopeta',       icon: '🔫', damage: 2,  fireRate: 45,  speed: 10, color: '#f80', type: 'spread',   spread: 0.3,  pierce: 0,  cost: 500   },
    machinegun: { name: 'Metralhadora',   icon: '🔫', damage: 1,  fireRate: 5,   speed: 14, color: '#0ff', type: 'bullet',   spread: 0.1,  pierce: 0,  cost: 800   },
    sniper:     { name: 'Sniper',         icon: '🎯', damage: 5,  fireRate: 60,  speed: 20, color: '#f0f', type: 'bullet',   spread: 0,    pierce: 2,  cost: 1200  },
    laser:      { name: 'Laser',          icon: '⚡', damage: 3,  fireRate: 3,   speed: 18, color: '#0f0', type: 'laser',    spread: 0,    pierce: 5,  cost: 1500  },
    rocket:     { name: 'Lança-Foguetes', icon: '🚀', damage: 8,  fireRate: 90,  speed: 8,  color: '#f40', type: 'explosive',spread: 0,    pierce: 0,  cost: 2000  },
    plasma:     { name: 'Plasma',         icon: '💫', damage: 4,  fireRate: 20,  speed: 15, color: '#80f', type: 'plasma',   spread: 0.05, pierce: 1,  cost: 2500  },
    flamethrower:{name: 'Lança-Chamas',   icon: '🔥', damage: 2,  fireRate: 2,   speed: 7,  color: '#f50', type: 'flame',    spread: 0.4,  pierce: 10, cost: 3000  },
    railgun:    { name: 'Rail Gun',       icon: '⚡', damage: 12, fireRate: 120, speed: 25, color: '#0ff', type: 'rail',     spread: 0,    pierce: 99, cost: 5000  },
    void_cannon:{ name: 'Canhão do Vazio',icon: '🌑', damage: 20, fireRate: 150, speed: 12, color: '#80f', type: 'void',     spread: 0,    pierce: 5,  cost: 10000 },
    holy_sword: { name: 'Espada Sagrada', icon: '⚔️', damage: 15, fireRate: 30,  speed: 0,  color: '#ff0', type: 'melee',    spread: 0,    pierce: 3,  cost: 8000  },
    cosmic_bow: { name: 'Arco Cósmico',   icon: '🏹', damage: 7,  fireRate: 25,  speed: 16, color: '#0af', type: 'arrow',    spread: 0,    pierce: 2,  cost: 4000  },
};

let currentWeapon = 'pistol';
let ownedWeapons = ['pistol'];
let weaponUpgrades = {};

function getWeapon(id) { return WEAPONS[id] || WEAPONS.pistol; }
function getCurrentWeapon() { return WEAPONS[currentWeapon]; }
function selectWeapon(id) {
    if (ownedWeapons.includes(id)) {
        currentWeapon = id;
        if (typeof addFloatingText === 'function' && typeof player !== 'undefined') {
            addFloatingText(player.x, player.y - 40, WEAPONS[id].icon + ' ' + WEAPONS[id].name, '#ff0');
        }
        return true;
    }
    return false;
}
function buyWeapon(id) {
    if (!WEAPONS[id]) return false;
    if (ownedWeapons.includes(id)) { alert('Você já possui essa arma!'); return false; }
    if (typeof coinsTotal !== 'undefined' && coinsTotal >= WEAPONS[id].cost) {
        coinsTotal -= WEAPONS[id].cost;
        ownedWeapons.push(id);
        alert('✅ ' + WEAPONS[id].name + ' comprada!');
        return true;
    }
    alert('❌ Moedas insuficientes! Necessário: ' + WEAPONS[id].cost);
    return false;
}
function upgradeWeapon(id) {
    if (!weaponUpgrades[id]) weaponUpgrades[id] = 0;
    const maxUpgrade = 5;
    if (weaponUpgrades[id] >= maxUpgrade) { alert('Arma já no nível máximo!'); return; }
    const cost = (weaponUpgrades[id] + 1) * 500;
    if (typeof coinsTotal !== 'undefined' && coinsTotal >= cost) {
        coinsTotal -= cost;
        weaponUpgrades[id]++;
        const w = WEAPONS[id];
        if (w) { w.damage = Math.round(w.damage * 1.25); w.fireRate = Math.max(2, Math.round(w.fireRate * 0.9)); }
        alert('⬆️ ' + (WEAPONS[id]?.name || id) + ' melhorado! Nível ' + weaponUpgrades[id]);
    } else {
        alert('❌ Moedas insuficientes! Necessário: ' + cost);
    }
}

console.log('✅ weapon-system.js carregado - ' + Object.keys(WEAPONS).length + ' armas disponíveis!');
console.log('🔫 Funções exportadas:', { getWeapon, getCurrentWeapon, selectWeapon, buyWeapon });
console.log('🔫 Arma atual:', currentWeapon);
console.log('🔫 Armas possuídas:', ownedWeapons);
