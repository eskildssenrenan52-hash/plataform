// Genesis Platform - Trophy System Ultra
console.log('🏆 Carregando trophy-system-ultra.js...');

const TROPHY_TIERS = [
    { name: 'Bronze',   min: 0,    max: 499,   color: '#cd853f', icon: '🥉' },
    { name: 'Prata',    min: 500,  max: 999,   color: '#c0c0c0', icon: '🥈' },
    { name: 'Ouro',     min: 1000, max: 1999,  color: '#ffd700', icon: '🥇' },
    { name: 'Platina',  min: 2000, max: 3499,  color: '#e5e4e2', icon: '💎' },
    { name: 'Diamante', min: 3500, max: 5999,  color: '#b9f2ff', icon: '💠' },
    { name: 'Mestre',   min: 6000, max: 9999,  color: '#9b59b6', icon: '🔮' },
    { name: 'Grão-Mestre', min: 10000, max: 19999, color: '#e056ff', icon: '⚡' },
    { name: 'Lendário', min: 20000, max: Infinity, color: '#ff8c00', icon: '👑' },
];

let playerTrophies = parseInt(localStorage.getItem('genesis_trophies') || '0');
let seasonTrophies = parseInt(localStorage.getItem('genesis_season_trophies') || '0');
let trophyStreak = 0;
let trophyMultiplier = 1.0;

function getTrophyTier(trophies) {
    return TROPHY_TIERS.find(t => trophies >= t.min && trophies <= t.max) || TROPHY_TIERS[0];
}
function awardTrophies(amount) {
    const multiplied = Math.round(amount * trophyMultiplier);
    playerTrophies += multiplied;
    seasonTrophies += multiplied;
    trophyStreak++;
    if (trophyStreak >= 3) trophyMultiplier = Math.min(2.0, trophyMultiplier + 0.1);
    localStorage.setItem('genesis_trophies', playerTrophies);
    localStorage.setItem('genesis_season_trophies', seasonTrophies);
    updateTrophyDisplay();
    return multiplied;
}
function loseTrophies(amount) {
    playerTrophies = Math.max(0, playerTrophies - amount);
    trophyStreak = 0;
    trophyMultiplier = 1.0;
    localStorage.setItem('genesis_trophies', playerTrophies);
    updateTrophyDisplay();
}
function updateTrophyDisplay() {
    const el = document.querySelector('#trophyBtn span:last-child');
    if (el) el.textContent = playerTrophies;
    const tier = getTrophyTier(playerTrophies);
    const rankEl = document.getElementById('ui-rank-display');
    if (rankEl) { rankEl.textContent = tier.icon + ' ' + tier.name + ' ' + playerTrophies; rankEl.style.color = tier.color; }
    const seasonEl = document.getElementById('seasonTrophies');
    if (seasonEl) seasonEl.textContent = seasonTrophies;
}
function showTrophies() {
    const tier = getTrophyTier(playerTrophies);
    const nextTier = TROPHY_TIERS[TROPHY_TIERS.indexOf(tier) + 1];
    const progress = nextTier ? Math.round(((playerTrophies - tier.min) / (nextTier.min - tier.min)) * 100) : 100;
    alert(`🏆 TROFÉUS\n\nTotal: ${playerTrophies} 🏆\nSeason: ${seasonTrophies} 🏆\nRank: ${tier.icon} ${tier.name}\nProgresso: ${progress}%\nMúltiplicador: ${trophyMultiplier.toFixed(1)}x${nextTier ? '\nPróximo: ' + nextTier.icon + ' ' + nextTier.name + ' (' + nextTier.min + ')' : '\nRank máximo!'}`);
}
updateTrophyDisplay();
console.log('✅ trophy-system-ultra.js carregado! Troféus:', playerTrophies);
