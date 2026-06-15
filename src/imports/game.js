// Genesis Platform - UPDATE 17.0
// Arquivo JavaScript principal


// Stubs temporários para evitar erros "not defined" - as funções reais são definidas depois
function toggleScreen(h, s) { console.log("toggleScreen será carregado..."); }
function openWorldMenu() { console.log("openWorldMenu será carregado..."); }
function openCharacterSelect() { console.log("openCharacterSelect será carregado..."); }
function openShop() { console.log("openShop será carregado..."); }
function openColorScreen() { console.log("openColorScreen será carregado..."); }
function openEditor() { console.log("openEditor será carregado..."); }
function initGame(phase, mode) { console.log("initGame será carregado..."); }
function setDifficulty(mode) { console.log("setDifficulty será carregado..."); }
function startDailyMode() { console.log("startDailyMode será carregado..."); }
function startSurvivalMode() { console.log("startSurvivalMode será carregado..."); }
function startBossRush() { console.log("startBossRush será carregado..."); }
function startSpeedRun() { console.log("startSpeedRun será carregado..."); }
function startRoguelikeMode() { console.log("startRoguelikeMode será carregado..."); }
function startTowerDefense() { console.log("startTowerDefense será carregado..."); }
function startPuzzleMode() { console.log("startPuzzleMode será carregado..."); }
function startRaceMode() { console.log("startRaceMode será carregado..."); }
function toggleFullscreen() { console.log("toggleFullscreen será carregado..."); }
function showAchievements() { console.log("showAchievements será carregado..."); }
function showStats() { console.log("showStats será carregado..."); }
function openSettings() { console.log("openSettings será carregado..."); }
function resetData() { console.log("resetData será carregado..."); }
function handleSignIn() { console.log("handleSignIn será carregado..."); }
function enterCity() { console.log("enterCity será carregado..."); }
function exitCity() { console.log("exitCity será carregado..."); }

// Atualizar footer do menu
function updateMenuFooter() {
    const worldEl = document.getElementById('menu-world');
    const coinsEl = document.getElementById('menu-coins');
    if(worldEl && typeof currentPhase !== 'undefined') worldEl.textContent = Math.floor(currentPhase/10)+1;
    if(coinsEl && typeof coinsTotal !== 'undefined') coinsEl.textContent = coinsTotal;
}
setInterval(updateMenuFooter, 1000);


// ===== NOVO BLOCO =====


// Funções auxiliares para as novas telas
function performFusion() {
    const char1 = document.getElementById('fusion-char1').value;
    const char2 = document.getElementById('fusion-char2').value;
    if(char1 && char2) {
        fusionSystem.fuse(char1, char2);
    } else {
        alert('Selecione dois personagens!');
    }
}

function upgradeSelectedCharacter() {
    const charId = document.getElementById('rarity-char-select').value;
    if(charId) {
        raritySystem.upgrade(charId);
    } else {
        alert('Selecione um personagem!');
    }
}

function filterTalents(category) {
    console.log('Filtrando talentos:', category);
    // Implementar filtro
}

function filterCosmetics(type) {
    console.log('Filtrando cosméticos:', type);
    // Implementar filtro
}

// Atualizar displays ao abrir telas
function updateCraftingScreen() {
    if(document.getElementById('craft-coins')) {
        document.getElementById('craft-coins').textContent = coinsTotal;
        document.getElementById('craft-crystals').textContent = crystalsTotal;
        
        // Atualizar lista de materiais
        const materialsList = document.getElementById('materials-list');
        if(materialsList && typeof craftingSystem !== 'undefined') {
            let html = '';
            for(let mat in craftingSystem.materials) {
                const amount = craftingSystem.materials[mat];
                const icon = {
                    wood: '🪵', stone: '🪨', iron: '⚒️', copper: '🔶', silver: '⚪', gold: '🟡',
                    raw_crystal: '💎', magic_essence: '✨', soul_fragment: '👻', star_dust: '⭐',
                    mithril: '🔷', adamantite: '💠', black_obsidian: '⬛', arcane_crystal: '🔮', divine_essence: '✨',
                    temporal_fragment: '⏰', void_core: '🌀', eternal_flame: '🔥', primordial_ice: '❄️', pure_lightning: '⚡',
                    dragon_scale: '🐉', phoenix_feather: '🦅', unicorn_horn: '🦄', griffin_claw: '🦅', leviathan_tooth: '🐋',
                    titan_heart: '💪', angel_tear: '😇', demon_blood: '😈', lich_essence: '💀', golem_core: '🗿',
                    meteor_fragment: '☄️', chaos_essence: '🌪️', time_crystal: '⏱️', dimensional_core: '🌌',
                    fallen_god_soul: '👑', immortal_phoenix_tear: '🔥', ancient_dragon_heart: '❤️', void_essence: '🕳️',
                    creation_fragment: '✨', absolute_power: '💫'
                }[mat] || '📦';
                html += `<div>${icon} ${mat.replace(/_/g, ' ')}: <span style="color:#ff0">${amount}</span></div>`;
            }
            materialsList.innerHTML = html;
        }
        
        // Atualizar grid de receitas
        const recipesGrid = document.getElementById('recipes-grid');
        if(recipesGrid && typeof craftingSystem !== 'undefined') {
            let html = '';
            craftingSystem.recipes.forEach(recipe => {
                const tierColors = {
                    1: '#888', 2: '#0af', 3: '#a0f', 4: '#f0f', 
                    5: '#f80', 6: '#f00', 7: '#fd0', 8: '#fff'
                };
                const color = tierColors[recipe.tier] || '#888';
                
                let materialsText = '';
                for(let mat in recipe.materials) {
                    materialsText += `${mat}: ${recipe.materials[mat]}, `;
                }
                materialsText = materialsText.slice(0, -2);
                
                const costText = recipe.crystals ? `${recipe.coins}💰 + ${recipe.crystals}💎` : `${recipe.coins}💰`;
                
                html += `<div style="background:rgba(${parseInt(color.slice(1,3),16)},${parseInt(color.slice(3,5),16)},${parseInt(color.slice(5,7),16)},0.2); padding:10px; border-radius:8px; border:2px solid ${color};">
                    <h4 style="margin:5px 0; color:${color};">${recipe.name}</h4>
                    <div style="font-size:9px; color:#aaa;">${materialsText}</div>
                    <div style="font-size:10px; color:#0f0; margin:3px 0;">${recipe.effect}</div>
                    <div style="font-size:10px; color:#ff0;">${costText}</div>
                    <button onclick="craftingSystem.craft('${recipe.id}')" style="width:100%; margin-top:5px; font-size:10px;">Craftar</button>
                </div>`;
            });
            recipesGrid.innerHTML = html;
        }
    }
}

function updateTalentScreen() {
    if(document.getElementById('talent-points')) {
        document.getElementById('talent-points').textContent = talentPoints;
        
        const talentsGrid = document.getElementById('talents-grid');
        if(talentsGrid && typeof talentSystem !== 'undefined') {
            let html = '';
            for(let talentId in talentSystem.talents) {
                const talent = talentSystem.talents[talentId];
                const level = talentTree[talentId] || 0;
                const cost = Math.floor(talent.cost * Math.pow(1.5, level));
                const maxed = level >= talent.maxLevel;
                
                const categoryColors = {
                    combat: '#f00', defense: '#0af', mobility: '#0f0', 
                    economy: '#ff0', utility: '#a0f'
                };
                const color = categoryColors[talent.category] || '#888';
                
                html += `<div style="background:rgba(${parseInt(color.slice(1,3),16)},${parseInt(color.slice(3,5),16)},${parseInt(color.slice(5,7),16)},0.2); padding:12px; border-radius:8px; border:2px solid ${color}; ${maxed ? 'opacity:0.5;' : ''}">
                    <h4 style="margin:5px 0; color:${color};">${talent.name}</h4>
                    <div style="color:#aaa; font-size:11px;">${talent.desc}</div>
                    <div style="margin:8px 0;">
                        <div style="background:rgba(0,0,0,0.5); height:15px; border-radius:8px; overflow:hidden;">
                            <div style="background:${color}; height:100%; width:${(level/talent.maxLevel)*100}%;"></div>
                        </div>
                        <div style="font-size:10px; margin-top:3px;">Nível ${level}/${talent.maxLevel}</div>
                    </div>
                    <div style="color:#ff0; font-size:11px;">Custo: ${cost} 💰 + 1 Ponto</div>
                    <button onclick="talentSystem.unlock('${talentId}')" style="width:100%; margin-top:5px; font-size:11px;" ${maxed ? 'disabled' : ''}>
                        ${maxed ? 'MÁXIMO' : 'Desbloquear'}
                    </button>
                </div>`;
            }
            talentsGrid.innerHTML = html;
        }
    }
}

// UPDATE 14.0: Pet Screen
function updatePetScreen() {
    try {
        if(document.getElementById('pet-coins')) {
            document.getElementById('pet-coins').textContent = coinsTotal;
            document.getElementById('pet-crystals').textContent = crystalsTotal;
            
            const petsGrid = document.getElementById('pets-grid');
            if(petsGrid && typeof petSystem !== 'undefined') {
                let html = '';
                for(let petId in petSystem.pets) {
                    const pet = petSystem.pets[petId];
                    const owned = ownedPets.includes(petId);
                    const isActive = activePet === petId;
                    const level = petLevels[petId] || 1;
                    
                    html += `<div style="background:rgba(${parseInt(pet.color.slice(1,3),16)},${parseInt(pet.color.slice(3,5),16)},${parseInt(pet.color.slice(5,7),16)},0.2); padding:12px; border-radius:8px; border:2px solid ${pet.color}; ${isActive ? 'box-shadow: 0 0 15px ' + pet.color + ';' : ''}">
                        <div style="text-align:center; font-size:40px; margin-bottom:8px;">${pet.icon}</div>
                        <h4 style="margin:5px 0; color:${pet.color}; text-align:center;">${pet.name}</h4>
                        <div style="color:#aaa; font-size:10px; text-align:center; margin-bottom:8px;">${pet.description}</div>
                        <div style="background:rgba(0,0,0,0.5); padding:8px; border-radius:6px; font-size:10px; margin-bottom:8px;">
                            <div style="color:#0f0;">⚡ ${pet.ability}</div>
                            <div style="color:#ff0; margin-top:3px;">📊 ${pet.passive}</div>
                        </div>
                        ${owned ? 
                            `<div style="text-align:center; margin-bottom:5px; color:#0ff;">Nível ${level}</div>
                            <button onclick="petSystem.equip('${petId}')" style="width:100%; font-size:11px; background:${isActive ? '#0a0' : '#333'};" ${isActive ? 'disabled' : ''}>
                                ${isActive ? '✓ EQUIPADO' : 'EQUIPAR'}
                            </button>` 
                            : 
                            `<div style="color:#ff0; font-size:11px; text-align:center; margin-bottom:5px;">${pet.price} 💰</div>
                            <button onclick="petSystem.buy('${petId}')" style="width:100%; font-size:11px;">COMPRAR</button>`
                        }
                    </div>`;
                }
                petsGrid.innerHTML = html;
            }
        }
    } catch(error) {
        console.error("Erro ao atualizar tela de pets:", error);
    }
}

function updateCosmeticsScreen() {
    if(document.getElementById('cosmetic-coins')) {
        document.getElementById('cosmetic-coins').textContent = coinsTotal;
        document.getElementById('cosmetic-crystals').textContent = crystalsTotal;
        
        const cosmeticsGrid = document.getElementById('cosmetics-grid');
        if(cosmeticsGrid && typeof cosmeticSystem !== 'undefined') {
            let html = '';
            
            // Trails
            cosmeticSystem.trails.forEach(trail => {
                const owned = ownedCosmetics.trails.includes(trail.id);
                const equipped = equippedCosmetics.trail === trail.id;
                const priceText = trail.priceType === 'coins' ? `${trail.price}💰` : `${trail.price}💎`;
                
                html += `<div style="background:rgba(255,100,0,0.2); padding:12px; border-radius:8px; border:2px solid ${trail.color === 'rainbow' ? '#f0f' : trail.color}; text-align:center; ${equipped ? 'box-shadow: 0 0 15px #0ff;' : ''}">
                    <div style="font-size:40px;">${trail.name.split(' ')[0]}</div>
                    <h4 style="margin:5px 0;">${trail.name}</h4>
                    <div style="color:#ff0; font-size:12px;">${priceText}</div>
                    ${owned ? 
                        `<button onclick="cosmeticSystem.equip('trails','${trail.id}')" style="width:100%; margin-top:5px; font-size:10px; background:${equipped ? '#0f0' : '#08f'};">
                            ${equipped ? 'EQUIPADO' : 'Equipar'}
                        </button>` :
                        `<button onclick="cosmeticSystem.buy('trails','${trail.id}')" style="width:100%; margin-top:5px; font-size:10px;">Comprar</button>`
                    }
                </div>`;
            });
            
            // Jump Effects
            cosmeticSystem.jumpEffects.forEach(effect => {
                const owned = ownedCosmetics.jumpEffects.includes(effect.id);
                const equipped = equippedCosmetics.jumpEffect === effect.id;
                const priceText = effect.priceType === 'coins' ? `${effect.price}💰` : `${effect.price}💎`;
                
                html += `<div style="background:rgba(100,100,255,0.2); padding:12px; border-radius:8px; border:2px solid ${effect.color}; text-align:center; ${equipped ? 'box-shadow: 0 0 15px #0ff;' : ''}">
                    <div style="font-size:40px;">${effect.name.split(' ')[0]}</div>
                    <h4 style="margin:5px 0;">${effect.name}</h4>
                    <div style="color:#ff0; font-size:12px;">${priceText}</div>
                    ${owned ? 
                        `<button onclick="cosmeticSystem.equip('jumpEffects','${effect.id}')" style="width:100%; margin-top:5px; font-size:10px; background:${equipped ? '#0f0' : '#08f'};">
                            ${equipped ? 'EQUIPADO' : 'Equipar'}
                        </button>` :
                        `<button onclick="cosmeticSystem.buy('jumpEffects','${effect.id}')" style="width:100%; margin-top:5px; font-size:10px;">Comprar</button>`
                    }
                </div>`;
            });
            
            // Auras
            cosmeticSystem.auras.forEach(aura => {
                const owned = ownedCosmetics.auras.includes(aura.id);
                const equipped = equippedCosmetics.aura === aura.id;
                const priceText = aura.priceType === 'coins' ? `${aura.price}💰` : `${aura.price}💎`;
                
                html += `<div style="background:rgba(255,0,255,0.2); padding:12px; border-radius:8px; border:2px solid ${aura.color === 'rainbow' ? '#f0f' : aura.color}; text-align:center; ${equipped ? 'box-shadow: 0 0 15px #0ff;' : ''}">
                    <div style="font-size:40px;">${aura.name.split(' ')[0]}</div>
                    <h4 style="margin:5px 0;">${aura.name}</h4>
                    <div style="color:#ff0; font-size:12px;">${priceText}</div>
                    ${owned ? 
                        `<button onclick="cosmeticSystem.equip('auras','${aura.id}')" style="width:100%; margin-top:5px; font-size:10px; background:${equipped ? '#0f0' : '#08f'};">
                            ${equipped ? 'EQUIPADO' : 'Equipar'}
                        </button>` :
                        `<button onclick="cosmeticSystem.buy('auras','${aura.id}')" style="width:100%; margin-top:5px; font-size:10px;">Comprar</button>`
                    }
                </div>`;
            });
            
            cosmeticsGrid.innerHTML = html;
        }
    }
}

function updateProfileScreen() {
    if(document.getElementById('profile-rank')) {
        document.getElementById('profile-rank').textContent = playerRank;
        document.getElementById('profile-prestige').textContent = playerPrestige;
        document.getElementById('profile-coins').textContent = coinsTotal;
        document.getElementById('profile-crystals').textContent = crystalsTotal;
        document.getElementById('profile-phase').textContent = maxPhaseReached;
        
        const xpNeeded = Math.floor(100 * Math.pow(playerRank, 1.5));
        document.getElementById('profile-xp').textContent = playerXP;
        document.getElementById('profile-xp-needed').textContent = xpNeeded;
        const xpPercent = (playerXP / xpNeeded) * 100;
        document.getElementById('profile-xp-bar').style.width = xpPercent + "%";
    }
}


// ===== NOVO BLOCO =====


console.log("🎮 Iniciando carregamento do jogo...");

/** @type {HTMLCanvasElement} */
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// --- ESTADO GLOBAL ---
let gameState = "MENU";
let difficultyMode = "NORMAL"; // NORMAL, HARDCORE, GOD
let gameLoopId; 
let isPaused = false;
let previousScreen = "menuScreen";

let currentPhase = parseInt(localStorage.getItem("savePhase")||"1");
let maxPhaseReached = parseInt(localStorage.getItem("maxPhaseReached")||"1");
let coinsTotal = parseInt(localStorage.getItem("coinsTotal")||"0");
let playerColor = localStorage.getItem("playerColor")||"#0ff";
let skills = JSON.parse(localStorage.getItem("skills")||'{"tripleJump":false,"float":false,"dash":false,"pound":false,"rainbow":false,"magnet":false,"shield":false,"regen":false,"speedBoost":false,"coinx2":false,"trailFire":false,"trailStars":false,"auraNeon":false,"skinKnight":false,"skinRobot":false,"skinShadow":false,"boostJump":false}');

// ===== UPDATE 13.0: ECONOMIA AVANÇADA E PROGRESSÃO META =====

// 💎 SEGUNDA MOEDA: CRISTAIS (Premium Currency)
let crystalsTotal = parseInt(localStorage.getItem("crystalsTotal")||"0");

// 🏭 SISTEMA DE CRAFTING
let craftingMaterials = JSON.parse(localStorage.getItem("craftingMaterials")||'{}');
let craftedItems = JSON.parse(localStorage.getItem("craftedItems")||'[]');

// 🧬 FUSÃO DE PERSONAGENS
let characterFragments = JSON.parse(localStorage.getItem("characterFragments")||'{}');
let fusedCharacters = JSON.parse(localStorage.getItem("fusedCharacters")||'[]');

// ⭐ UPGRADE DE RARIDADE
let characterRarity = JSON.parse(localStorage.getItem("characterRarity")||'{}');

// 🌐 EDITOR 2.0 - COMMUNITY DRIVEN
let sharedMaps = JSON.parse(localStorage.getItem("sharedMaps")||'[]');
let mapLikes = JSON.parse(localStorage.getItem("mapLikes")||'{}');
let mapDownloads = JSON.parse(localStorage.getItem("mapDownloads")||'{}');
let featuredMaps = [];
let myUploadedMaps = JSON.parse(localStorage.getItem("myUploadedMaps")||'[]');

// 🛡️ SISTEMA DE CLÃS/GUILDAS
let playerGuild = JSON.parse(localStorage.getItem("playerGuild")||'null');
let guildData = JSON.parse(localStorage.getItem("guildData")||'{}');
let guildEvents = [];

// 🎨 SKINS E COSMÉTICOS PREMIUM
let ownedCosmetics = JSON.parse(localStorage.getItem("ownedCosmetics")||'{"trails":[],"jumpEffects":[],"auras":[],"evolutionarySkins":[]}');
let equippedCosmetics = JSON.parse(localStorage.getItem("equippedCosmetics")||'{"trail":"none","jumpEffect":"none","aura":"none"}');

// 🏆 CONQUISTAS EXPANDIDAS
let secretAchievements = JSON.parse(localStorage.getItem("secretAchievements")||'{}');
let legendaryAchievements = JSON.parse(localStorage.getItem("legendaryAchievements")||'{}');
let achievementBadges = JSON.parse(localStorage.getItem("achievementBadges")||'[]');

// 🌳 ÁRVORE DE TALENTOS GLOBAL (100 UPGRADES)
let talentTree = JSON.parse(localStorage.getItem("talentTree")||'{}');
let talentPoints = parseInt(localStorage.getItem("talentPoints")||"0");

// 📊 PROGRESSÃO META
let playerRank = parseInt(localStorage.getItem("playerRank")||"1");
let playerXP = parseInt(localStorage.getItem("playerXP")||"0");
let playerPrestige = parseInt(localStorage.getItem("playerPrestige")||"0");

// ===== UPDATE 14.0: NOVOS SISTEMAS =====

// 🐾 SISTEMA DE PETS
let activePet = localStorage.getItem("activePet") || null;
let ownedPets = JSON.parse(localStorage.getItem("ownedPets")||'["dog"]'); // Começa com cachorro
let petLevels = JSON.parse(localStorage.getItem("petLevels")||'{"dog":1}');
let petPosition = {x: 0, y: 0};
let petCooldown = 0;

// ⚡ POWER-UPS ATIVOS
let activePowerUps = [];
let activePowerups = []; // Alias para compatibilidade

// ===== UPDATE 16.0: 100 NOVAS FEATURES =====
// Mecânicas de Gameplay
let canDash = true;
let dashActive = false; // Estado atual do dash
let dashCooldown = 0;
let dashSpeed = 20;
let wallJumpEnabled = true;
let isSliding = false;
let grapplePoint = null;
let maxJumps = 2;
let airDashAvailable = true;
let isGroundPounding = false;
let canParry = true;
let parryWindow = 0;
let chargeLevel = 0;
let isCharging = false;
let bulletTimeActive = false;
let perfectDodgeWindow = 0;
let comboFinisherReady = false;
let rageMode = false;
let rageMeter = 0;
let stealthMode = false;
let stealthTimer = 0;
let spinAttackCooldown = 0;
let reflectBullets = false;

// Novos Power-ups
let magnetismActive = false;
let ghostModeActive = false;
let flightMode = false;
let laserEyesActive = false;
let poisonTouchActive = false;
let iceTouchActive = false;
let fireAuraActive = false;
let lightningChainActive = false;
let gravityControlActive = false;
let timeStopActive = false;
let cloneArmy = [];
let berserkerMode = false;

// Sistema de Achievements
let achievements16 = {
    speedrunner: false,
    pacifist: false,
    perfectionist: false,
    untouchable: false,
    comboMaster: false,
    bossSlayer: false,
    treasureHunter: false,
    millionaire: false,
    maxLevel: false,
    allTalents: false,
    petCollector: false,
    fashionIcon: false,
    legendaryHunter: false,
    survivor: false,
    completionist: false
};
let achievementProgress = {
    bossesDefeated: 0,
    chestsOpened: 0,
    phasesWithoutDamage: 0,
    maxCombo: 0,
    survivalWaves: 0
};

// Novos Itens Colecionáveis
let relicShards = 0;
let skillBooks = [];
let blueprints = [];
let essenceOrbs = {fire: 0, ice: 0, lightning: 0, poison: 0};
let memoryCrystals = [];
let ancientCoins = 0;
let starFragments = 0;
let soulGems = 0;
let timeShards = 0;
let chaosCores = 0;

// 🎯 SISTEMA DE COMBOS
let comboCount = 0;
let comboTimer = 0;
let comboMultiplier = 1;
let maxComboReached = parseInt(localStorage.getItem("maxComboReached")||"0");

// ===== UPDATE 15.0: SISTEMA DE CIDADE =====

// 🏙️ Estado da cidade
let inCity = false;
let currentBuilding = null;
let cityNPCs = [];
let cityDialogueActive = false;
let currentNPC = null;

// Progresso do jogador na cidade
let cityProgress = JSON.parse(localStorage.getItem("cityProgress") || '{"npcsMetCount":0,"questsCompleted":0,"itemsBought":0,"buildingsVisited":[]}');

// Quests da cidade
let cityQuests = {};

// ===== UPDATE 17.0: HUB COMPLETO =====

// 🏠 SISTEMA DE CASA/BASE
let playerHouse = JSON.parse(localStorage.getItem("playerHouse") || JSON.stringify({
    owned: false,
    furniture: [],
    trophies: [],
    level: 1,
    wellRestedBuff: false,
    wellRestedExpiry: 0
}));

let furnitureShop = [
    {id: "bed", name: "Cama", price: 500, type: "furniture", icon: "🛏️", buff: "wellRested"},
    {id: "table", name: "Mesa", price: 300, type: "furniture", icon: "🪑"},
    {id: "bookshelf", name: "Estante", price: 400, type: "furniture", icon: "📚"},
    {id: "chest", name: "Baú", price: 600, type: "furniture", icon: "📦", storage: 20},
    {id: "plant", name: "Planta", price: 150, type: "decoration", icon: "🪴"},
    {id: "painting", name: "Quadro", price: 250, type: "decoration", icon: "🖼️"},
    {id: "lamp", name: "Luminária", price: 200, type: "decoration", icon: "💡"},
    {id: "rug", name: "Tapete", price: 350, type: "decoration", icon: "🧶"}
];

// 🎣 SISTEMA DE PESCA
let fishingSystem = JSON.parse(localStorage.getItem("fishingSystem") || JSON.stringify({
    hasRod: false,
    fishCaught: {},
    totalCaught: 0,
    isFishing: false,
    fishingProgress: 0
}));

let fishTypes = [
    {id: "common_fish", name: "Peixe Comum", rarity: "common", sellPrice: 10, icon: "🐟", chance: 0.5},
    {id: "rare_fish", name: "Peixe Raro", rarity: "rare", sellPrice: 50, icon: "🐠", chance: 0.3},
    {id: "epic_fish", name: "Peixe Épico", rarity: "epic", sellPrice: 150, icon: "🐡", chance: 0.15},
    {id: "legendary_fish", name: "Peixe Lendário", rarity: "legendary", sellPrice: 500, icon: "🦈", chance: 0.05},
    {id: "boot", name: "Bota Velha", rarity: "trash", sellPrice: 1, icon: "👢", chance: 0.2}
];

// 🗺️ SISTEMA DE EXPEDIÇÕES
let expeditionSystem = JSON.parse(localStorage.getItem("expeditionSystem") || JSON.stringify({
    activeExpeditions: [],
    completedExpeditions: 0,
    availableHeroes: []
}));

let expeditionTypes = [
    {id: "forest", name: "Floresta Sombria", duration: 1800000, rewards: {coins: 200, materials: 5}, difficulty: 1},
    {id: "cave", name: "Caverna Profunda", duration: 3600000, rewards: {coins: 500, crystals: 2}, difficulty: 2},
    {id: "ruins", name: "Ruínas Antigas", duration: 5400000, rewards: {coins: 1000, relicShards: 3}, difficulty: 3},
    {id: "volcano", name: "Vulcão Ativo", duration: 7200000, rewards: {coins: 2000, essenceOrbs: 1}, difficulty: 4}
];

// 🚪 SISTEMA DE SALAS SECRETAS
let secretRooms = [];
let fakeWalls = [];

// 🗺️ MODO METROIDVANIA
let metroidvaniaMode = false;
let metroidvaniaMap = {
    currentArea: "start",
    unlockedAreas: ["start"],
    abilities: {
        doubleJump: false,
        airDash: false,
        lavaImmunity: false,
        wallClimb: false,
        waterBreathing: false
    }
};

// 🌀 PORTAIS ALTERNATIVOS
let alternatePortals = [];

// Inicializar sistemas do UPDATE 13.0 ao carregar a página
window.addEventListener('DOMContentLoaded', function() {
    try {
        initUpdate13Systems();
        updateUI();
        updateProfileScreen();
        updateCraftingScreen();
        console.log("✅ Jogo carregado com sucesso!");
    } catch(error) {
        console.error("❌ Erro ao carregar o jogo:", error);
        alert("Erro ao carregar o jogo. Verifique o console (F12) para mais detalhes.");
    }
});

// --- FIREBASE & GOOGLE AUTH ---
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase (Check if config is filled)
let db = null;
let auth = null;
let currentUser = null;

if (firebaseConfig.apiKey !== "YOUR_API_KEY") {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    auth = firebase.auth();
    
    auth.onAuthStateChanged(user => {
        if (user) {
            currentUser = user;
            document.getElementById("user-info").classList.remove("hidden");
            document.getElementById("google-login-btn").classList.add("hidden");
            document.getElementById("user-name").innerText = "Olá, " + user.displayName.split(' ')[0];
            loadCloudData();
        } else {
            currentUser = null;
            document.getElementById("user-info").classList.add("hidden");
            document.getElementById("google-login-btn").classList.remove("hidden");
        }
    });
}

async function handleSignIn() {
    if (!auth) {
        alert("Configuração do Firebase ausente! Por favor, configure as chaves do Firebase no código.");
        return;
    }
    const provider = new firebase.auth.GoogleAuthProvider();
    try {
        await auth.signInWithPopup(provider);
    } catch (error) {
        console.error("Erro ao entrar:", error);
        alert("Erro ao entrar com Google.");
    }
}

async function handleSignOut() {
    if (auth) await auth.signOut();
}

async function saveCloudData() {
    if (!currentUser || !db) return;
    try {
        const data = {
            savePhase: currentPhase,
            maxPhaseReached: maxPhaseReached,
            coinsTotal: coinsTotal,
            playerColor: playerColor,
            skills: skills,
            charUnlocks: JSON.parse(localStorage.getItem("charUnlocks") || "{}"),
            lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
        };
        await db.collection("users").doc(currentUser.uid).set(data, { merge: true });
        console.log("Progresso salvo na nuvem!");
    } catch (error) {
        console.error("Erro ao salvar na nuvem:", error);
    }
}

async function loadCloudData() {
    if (!currentUser || !db) return;
    try {
        const doc = await db.collection("users").doc(currentUser.uid).get();
        if (doc.exists) {
            const data = doc.data();
            // Sync with local storage
            if (data.maxPhaseReached > maxPhaseReached || data.coinsTotal > coinsTotal) {
                if (confirm("Progresso na nuvem encontrado! Deseja carregar?")) {
                    currentPhase = data.savePhase;
                    maxPhaseReached = data.maxPhaseReached;
                    coinsTotal = data.coinsTotal;
                    playerColor = data.playerColor;
                    skills = data.skills;
                    
                    localStorage.setItem("savePhase", currentPhase);
                    localStorage.setItem("maxPhaseReached", maxPhaseReached);
                    localStorage.setItem("coinsTotal", coinsTotal);
                    localStorage.setItem("playerColor", playerColor);
                    localStorage.setItem("skills", JSON.stringify(skills));
                    localStorage.setItem("charUnlocks", JSON.stringify(data.charUnlocks));
                    
                    location.reload(); // Refresh to apply data
                }
            }
        }
    } catch (error) {
        console.error("Erro ao carregar da nuvem:", error);
    }
}

// Override local save to also save to cloud
const originalSetItem = localStorage.setItem;
localStorage.setItem = function(key, value) {
    originalSetItem.apply(this, arguments);
    if (["savePhase", "maxPhaseReached", "coinsTotal", "skills", "charUnlocks"].includes(key)) {
        saveCloudData();
    }
};
let shopCategory = 'all';
let charFilter = 'all';
let shopPage = 1;
let shopPerPage = 12;
let minigameActive = false;
let minigameTimer = 0;
const shopItems = [
    {id:"tripleJump", name:"Pulo Triplo", price:2000, desc:"Pule 3 vezes!", type:"skill", icon:"🚀"},
    {id:"float", name:"Flutuar", price:1200, desc:"Segure Pulo no ar", type:"passive", icon:"🎈"},
    {id:"dash", name:"Dash", price:1500, desc:"Shift para Dash", type:"skill", icon:"💨"},
    {id:"pound", name:"Esmagar", price:1800, desc:"Baixo + Pulo no ar", type:"skill", icon:"🔨"},
    {id:"magnet", name:"Ímã de Moedas", price:2500, desc:"Atrai moedas", type:"passive", icon:"🧲"},
    {id:"shield", name:"Escudo Inicial", price:3000, desc:"Começa com escudo", type:"passive", icon:"🛡️"},
    {id:"regen", name:"Regeneração", price:5000, desc:"Cura 1HP a cada 5s", type:"passive", icon:"💖"},
    {id:"speedBoost", name:"Velocidade", price:2200, desc:"+20% Velocidade", type:"passive", icon:"⚡"},
    {id:"coinx2", name:"Moedas x2", price:8000, desc:"Dobro de moedas", type:"passive", icon:"💰"},
    {id:"rainbow", name:"Modo Rainbow", price:10000, desc:"Visual RGB", type:"cosmetic", icon:"🌈"},
    {id:"trailFire", name:"Trilha Fogo", price:3000, desc:"Efeito visual", type:"cosmetic", icon:"🔥"},
    {id:"trailStars", name:"Trilha Estrelas", price:3000, desc:"Efeito visual", type:"cosmetic", icon:"✨"},
    {id:"auraNeon", name:"Aura Neon", price:4000, desc:"Brilho ao redor", type:"cosmetic", icon:"💡"},
    {id:"skinKnight", name:"Skin Cavaleiro", price:5000, desc:"Tema visual", type:"cosmetic", icon:"🗡️"},
    {id:"skinRobot", name:"Skin Robô", price:5000, desc:"Tema visual", type:"cosmetic", icon:"🤖"},
    {id:"skinShadow", name:"Skin Sombra", price:5000, desc:"Tema visual", type:"cosmetic", icon:"🌑"},
    {id:"boostJump", name:"Pulo+", price:2800, desc:"+10% altura do pulo", type:"passive", icon:"🦘"}
];

    // Física e Câmera
    let gravity = 0.6;
let cameraX = 0;
let rainbowHue = 0;
let frameCount = 0;

// ===== UPDATE 18.0: VARIÁVEIS PARA SISTEMA DE ARMAS =====
let mouseX = 0;
let mouseY = 0;

// Detecção de dispositivo mobile para otimizações
let isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
                     (window.innerWidth <= 768) || 
                     ('ontouchstart' in window);
let particleLimit = isMobileDevice ? 30 : 100; // Limite de partículas baseado no dispositivo

// ===== OTIMIZAÇÕES AGRESSIVAS MOBILE =====
let maxEnemiesOnScreen = isMobileDevice ? 15 : 50; // Limita inimigos
let maxBulletsOnScreen = isMobileDevice ? 30 : 100; // Limita balas
let renderSkipFrames = isMobileDevice ? 1 : 0; // Pula frames de renderização
let updateSkipFrames = isMobileDevice ? 0 : 0; // Não pula update
let currentRenderFrame = 0;
let isTransitioning = false; 
let isCustomLevel = false;

// CORREÇÃO: Variáveis Globais Faltantes
let godModeMiniBossCount = 0;
let nextMiniBossLoc = 0;
let screenShake = 0;
let weatherType = "none"; // rain, snow
let globalAlpha = 0;
let isUnderground = false; // New mechanic
let isDailyMode = false;
let isEndgame = false; // UPDATE 8.0: Nível 200+
let isNGPlus = localStorage.getItem("isNGPlus") === "true";
let ngPlusCount = parseInt(localStorage.getItem("ngPlusCount")||"0");
let relics = JSON.parse(localStorage.getItem("relics")||'{"damage":0,"health":0,"speed":0,"luck":0}');
let rankInfinito = parseInt(localStorage.getItem("rankInfinito")||"0");
let gameSpeed = 1;
let currentEvent = "none"; // eclipse, low_gravity, inverted_world
let eventTimer = 0;
let phaseStats = { time: 0, damage: 0, coins: 0, combo: 0 };

// ========== UPDATE 9.0: MEGA EXPANSION - 100 COOL THINGS ==========
// Feature 1-3: Wall Jump, Wall Slide, Wall Cling
// wallJumpEnabled já declarado no UPDATE 16.0
let wallSlideSpeed = 0.5;
let playerTouchingWall = false;
let playerWallSide = 0; // -1 left, 1 right

// Feature 4-5: Stomp & Ground Pound Shockwave
let isStomping = false;
let stompShockwaveRadius = 0;
let stompActive = false;

// Feature 6-8: Teleport, Grapple, Slide
let teleportCooldown = 0;
// isSliding já declarado no UPDATE 16.0
let slideTimer = 0;

// Feature 9-11: Bullet Time, Ricochet, Homing
// bulletTimeActive já declarado no UPDATE 16.0
let bulletTimeTimer = 0;

// Feature 12-15: XP System, Level Up, Kill Streak
// playerXP agora é gerenciado pelo UPDATE 13.0
let playerLevel = parseInt(localStorage.getItem('playerLevel')||'1');
let killStreak = 0;
let killStreakTimer = 0;
let maxKillStreak = 0;

// Feature 16-20: Achievements
let achievements = JSON.parse(localStorage.getItem('achievements')||'{}');
let achievementQueue = [];
let achievementDisplay = null;
let achievementTimer = 0;
const ACHIEVEMENTS = {
    first_kill: {name:'Primeiro Sangue', desc:'Mate seu primeiro inimigo', icon:'🗡️'},
    combo_5: {name:'Combo Master', desc:'Alcance combo 5', icon:'🔥'},
    combo_10: {name:'Combo God', desc:'Alcance combo 10', icon:'💀'},
    combo_20: {name:'Insane Combo', desc:'Alcance combo 20', icon:'🌟'},
    reach_world5: {name:'Explorador', desc:'Chegue ao Mundo 5', icon:'🌍'},
    reach_world10: {name:'Veterano', desc:'Chegue ao Mundo 10', icon:'⭐'},
    reach_world20: {name:'Lendário', desc:'Chegue ao Mundo 20', icon:'👑'},
    reach_world30: {name:'Infinito', desc:'Chegue ao Mundo 30', icon:'♾️'},
    collect_1000: {name:'Milionário', desc:'Colete 1000 moedas', icon:'💰'},
    collect_10000: {name:'Bilionário', desc:'Colete 10000 moedas', icon:'💎'},
    no_damage: {name:'Perfeito', desc:'Complete uma fase sem dano', icon:'🛡️'},
    speed_clear: {name:'Speed Demon', desc:'Complete fase em 10s', icon:'⚡'},
    kill_100: {name:'Caçador', desc:'Mate 100 inimigos total', icon:'🎯'},
    kill_500: {name:'Exterminador', desc:'Mate 500 inimigos total', icon:'☠️'},
    wall_jump_10: {name:'Parkour', desc:'Faça 10 wall jumps', icon:'🧗'},
    stomp_kill: {name:'Mario Style', desc:'Mate inimigo com stomp', icon:'👟'},
    survive_60s: {name:'Sobrevivente', desc:'Sobreviva 60s no Survival', icon:'⏱️'},
    survive_180s: {name:'Imortal', desc:'Sobreviva 180s no Survival', icon:'🏆'},
    boss_kill: {name:'Boss Slayer', desc:'Derrote um boss', icon:'👹'},
    teleport_100: {name:'Blink Master', desc:'Use teleport 100x', icon:'✨'},
    streak_10: {name:'Killing Spree', desc:'Kill streak de 10', icon:'🔥'},
    all_chars: {name:'Colecionador', desc:'Desbloqueie todos personagens', icon:'🎭'},
    max_level: {name:'Nível Máximo', desc:'Alcance nível 50', icon:'🌟'},
    treasure_hunter: {name:'Tesouro', desc:'Encontre 10 baús', icon:'📦'},
};

// Feature 21-25: Score System, Speed Run Timer, Survival Mode
let totalScore = 0;
let speedRunTimer = 0;
let speedRunActive = false;
let survivalMode = false;
let survivalTimer = 0;
let survivalWave = 0;
let bossRushMode = false;
let bossRushIndex = 0;
// UPDATE 16.0: NOVOS MODOS DE JOGO
let timeTrialMode = false;
let timeTrialTimer = 0;
let timeTrialTarget = 1800; // 30 segundos
let oneHitMode = false;
let randomizerMode = false;
let endlessMode = false;
let endlessWave = 0;
let endlessDifficultyMultiplier = 1;

// Feature 26-30: Treasure Chests, Secret Rooms
let treasureChests = [];
let totalKills = parseInt(localStorage.getItem('totalKills')||'0');
let totalWallJumps = parseInt(localStorage.getItem('totalWallJumps')||'0');
let totalTeleports = parseInt(localStorage.getItem('totalTeleports')||'0');
let totalChestsFound = parseInt(localStorage.getItem('totalChestsFound')||'0');

// Feature 31-35: Powerup System Extensions
// activePowerUps já declarado na linha 1782 - removido duplicata (note: era 'activePowerups' com 'u' minúsculo)
// powerUpTypes declarado na linha 11237 (UPDATE 14.0) - renomeado para powerupTypesOld
let powerupTypesOld = [
    'invincibility','doubledmg','speedburst','coinrain','timewarp','megamagnet',
    'explosive','ghostmode','rage','sizebig','sizetiny','heal_full',
    // ===== 50 NOVOS POWERUPS INCRÍVEIS =====
    'triple_shot','laser_beam','homing_missiles','shield_regen','vampire_mode',
    'freeze_time','super_jump','wall_walk','double_coins','xp_boost',
    'critical_hits','life_steal','poison_bullets','electric_aura','fire_trail',
    'ice_ground','wind_dash','earth_shield','light_speed','dark_matter',
    'rainbow_power','star_shower','meteor_strike','black_hole','white_hole',
    'time_reverse','clone_army','giant_mode','mini_mode','invisible',
    'magnet_ultra','coin_magnet','enemy_slow','bullet_reflect','damage_immune',
    'one_hit_kill','infinite_ammo','rapid_fire','sniper_mode','shotgun_mode',
    'rocket_launcher','grenade_spam','mine_layer','turret_spawn','drone_ally',
    'angel_wings','demon_horns','dragon_form','phoenix_rebirth','titan_strength'
];

// Feature 86-100: Novos Sistemas de Jogo
// comboSystem declarado como objeto completo na linha 11409 (UPDATE 14.0) - removido objeto simples
let weatherSystem = { type: 'none', intensity: 1, timer: 0 };
let eventSystem = { active: 'none', timer: 0, data: {} };
let bossPhases = { current: 1, max: 4, transitions: [] };
let playerStats = {
    jumps: 0, dashes: 0, shots: 0, hits: 0, misses: 0,
    distance: 0, airTime: 0, groundTime: 0, wallTime: 0
};
let secretsFound = [];
let dailyChallenges = [];
let weeklyBosses = [];
let seasonalEvents = [];
let customModes = [];
let modifiers = {
    gravity: 1, speed: 1, damage: 1, health: 1, luck: 1,
    coinValue: 1, xpGain: 1, cooldown: 1, size: 1, jumpHeight: 1
};
let particleEffects = {
    trail: true, impact: true, explosion: true, aura: true,
    weather: true, magic: true, tech: true, nature: true
};
let soundEffects = {
    jump: true, shoot: true, hit: true, coin: true, death: true,
    powerup: true, achievement: true, levelup: true, boss: true
};
let visualEffects = {
    screenShake: true, flash: true, slowmo: true, zoom: true,
    blur: true, colorGrade: true, vignette: true, chromatic: true
};
let difficulty = {
    enemyHealth: 1, enemyDamage: 1, enemySpeed: 1, enemyCount: 1,
    bossHealth: 1, bossDamage: 1, bossSpeed: 1, bossPhases: 1
};
let progression = {
    world: 1, stage: 1, checkpoint: 0, deaths: 0, continues: 0,
    timeSpent: 0, bestTime: Infinity, speedrunMode: false
};

// ===== UPDATE 10.0: 200+ NOVOS RECURSOS =====

// Feature 101-110: Sistema de Biomas
let biomes = {
    volcano: { name: 'Vulcão', color: '#f40', enemies: ['lava_golem', 'fire_elemental', 'magma_worm'], hazards: ['lava', 'fire_trap'], bgPattern: 'volcano' },
    ice: { name: 'Gelo', color: '#0af', enemies: ['ice_golem', 'frost_spirit', 'snow_wolf'], hazards: ['ice_block', 'blizzard'], bgPattern: 'snowstorm' },
    forest: { name: 'Floresta', color: '#0a0', enemies: ['treant', 'poison_mushroom', 'vine_monster'], hazards: ['poison_cloud', 'thorns'], bgPattern: 'forest' },
    desert: { name: 'Deserto', color: '#da0', enemies: ['sand_worm', 'scorpion', 'mummy'], hazards: ['quicksand', 'sandstorm'], bgPattern: 'sandstorm' },
    ocean: { name: 'Oceano', color: '#08f', enemies: ['shark', 'jellyfish', 'kraken'], hazards: ['water', 'whirlpool'], bgPattern: 'waves' },
    tech: { name: 'Tech', color: '#aaa', enemies: ['security_bot', 'laser_turret', 'hacker'], hazards: ['laser_grid', 'electric_floor'], bgPattern: 'circuit' },
    space: { name: 'Espaço', color: '#a0f', enemies: ['asteroid', 'space_pirate', 'alien_queen'], hazards: ['zero_gravity', 'meteor_shower'], bgPattern: 'stars' },
    carnival: { name: 'Carnival', color: '#f0f', enemies: ['clown', 'juggler', 'strongman'], hazards: ['spinning_wheel', 'mirror_maze'], bgPattern: 'carnival' },
    inferno: { name: 'Inferno', color: '#f00', enemies: ['demon', 'hellhound', 'imp'], hazards: ['hellfire', 'soul_trap'], bgPattern: 'flames' },
    celestial: { name: 'Celestial', color: '#0ff', enemies: ['fallen_angel', 'seraph', 'cherub'], hazards: ['holy_light', 'divine_judgment'], bgPattern: 'divine' },
    // UPDATE 16.0: 10 NOVOS BIOMAS
    cyber_city: { name: 'Cyber City', color: '#0ff', enemies: ['cyber_drone', 'hacker_bot', 'neon_assassin'], hazards: ['electric_grid', 'data_stream'], bgPattern: 'neon_grid' },
    underwater_temple: { name: 'Underwater Temple', color: '#06a', enemies: ['temple_guardian', 'electric_eel', 'ancient_kraken'], hazards: ['water_pressure', 'ancient_trap'], bgPattern: 'bubbles' },
    sky_islands: { name: 'Sky Islands', color: '#acf', enemies: ['sky_pirate', 'wind_elemental', 'cloud_beast'], hazards: ['falling', 'wind_gust'], bgPattern: 'clouds' },
    volcano_core: { name: 'Volcano Core', color: '#f30', enemies: ['magma_titan', 'fire_phoenix', 'lava_serpent'], hazards: ['lava_eruption', 'heat_wave'], bgPattern: 'lava_flow' },
    ice_cavern: { name: 'Ice Cavern', color: '#aef', enemies: ['ice_dragon', 'frost_giant', 'snow_yeti'], hazards: ['ice_stalactite', 'frozen_floor'], bgPattern: 'ice_crystals' },
    haunted_mansion: { name: 'Haunted Mansion', color: '#606', enemies: ['ghost', 'poltergeist', 'phantom_lord'], hazards: ['cursed_mirror', 'ghost_trap'], bgPattern: 'shadows' },
    space_station: { name: 'Space Station', color: '#888', enemies: ['rogue_ai', 'space_marine', 'alien_parasite'], hazards: ['vacuum', 'laser_defense'], bgPattern: 'tech_panels' },
    jungle_ruins: { name: 'Jungle Ruins', color: '#360', enemies: ['jungle_cat', 'poison_dart_frog', 'ancient_guardian'], hazards: ['poison_dart', 'vine_trap'], bgPattern: 'vines' },
    desert_pyramid: { name: 'Desert Pyramid', color: '#da0', enemies: ['mummy_king', 'scarab_swarm', 'anubis_warrior'], hazards: ['sand_trap', 'curse'], bgPattern: 'hieroglyphs' },
    crystal_mines: { name: 'Crystal Mines', color: '#0ff', enemies: ['crystal_golem', 'gem_spider', 'ore_elemental'], hazards: ['crystal_spike', 'cave_in'], bgPattern: 'crystals' }
};
let currentBiome = 'normal';
let biomeEffects = { gravity: 1, speed: 1, visibility: 1, hazardRate: 1 };

// Feature 111-120: Sistema de Elementos
let elements = {
    fire: { color: '#f00', damage: 1.5, effect: 'burn', duration: 180 },
    ice: { color: '#0af', damage: 1, effect: 'freeze', duration: 120 },
    electric: { color: '#ff0', damage: 1.3, effect: 'stun', duration: 60 },
    poison: { color: '#0a0', damage: 0.5, effect: 'poison', duration: 300 },
    water: { color: '#08f', damage: 0.8, effect: 'slow', duration: 90 },
    earth: { color: '#a52', damage: 1.2, effect: 'heavy', duration: 150 },
    wind: { color: '#0ff', damage: 0.9, effect: 'knockback', duration: 30 },
    light: { color: '#fff', damage: 1.4, effect: 'blind', duration: 60 },
    dark: { color: '#000', damage: 1.6, effect: 'curse', duration: 240 },
    void: { color: '#a0f', damage: 2, effect: 'void', duration: 120 }
};
let playerElement = 'none';
let elementalCombo = [];

// Feature 121-130: Sistema de Crafting
let craftingRecipes = [
    { name: 'Espada de Fogo', materials: { fire_gem: 3, metal: 5 }, effect: 'fire_sword' },
    { name: 'Armadura de Gelo', materials: { ice_gem: 3, leather: 5 }, effect: 'ice_armor' },
    { name: 'Botas Aladas', materials: { feather: 10, cloth: 5 }, effect: 'double_jump' },
    { name: 'Anel Mágico', materials: { magic_dust: 5, gold: 3 }, effect: 'mana_regen' },
    { name: 'Amuleto da Sorte', materials: { lucky_coin: 7, silver: 3 }, effect: 'luck_boost' }
];
let playerInventory = {};
// craftedItems agora é gerenciado pelo UPDATE 13.0

// Feature 131-140: Sistema de Pets/Companheiros
let pets = [
    { name: 'Dragão Bebê', type: 'dragon', ability: 'fire_breath', cooldown: 300, damage: 5 },
    { name: 'Lobo Fantasma', type: 'wolf', ability: 'howl', cooldown: 600, effect: 'fear_enemies' },
    { name: 'Fada Curadora', type: 'fairy', ability: 'heal', cooldown: 900, heal: 1 },
    { name: 'Golem de Pedra', type: 'golem', ability: 'shield', cooldown: 450, duration: 180 },
    { name: 'Corvo Espião', type: 'raven', ability: 'reveal', cooldown: 300, range: 500 }
];
// activePet já declarado na linha 1751 - removido duplicata
let petLevel = 1;
let petXP = 0;

// Feature 141-150: Sistema de Quests/Missões
let quests = [
    { id: 'kill_10_enemies', name: 'Caçador Iniciante', desc: 'Mate 10 inimigos', reward: 500, progress: 0, target: 10 },
    { id: 'collect_100_coins', name: 'Colecionador', desc: 'Colete 100 moedas', reward: 300, progress: 0, target: 100 },
    { id: 'reach_world_5', name: 'Explorador', desc: 'Chegue ao Mundo 5', reward: 1000, progress: 0, target: 1 },
    { id: 'no_damage_level', name: 'Perfeito', desc: 'Complete fase sem dano', reward: 800, progress: 0, target: 1 },
    { id: 'speed_run_30s', name: 'Velocista', desc: 'Complete em 30s', reward: 1200, progress: 0, target: 1 }
];
let activeQuests = [];
let completedQuests = [];

// Feature 151-160: Sistema de Clãs/Guildas
let playerClan = null;
let clanLevel = 1;
let clanXP = 0;
let clanMembers = [];
let clanPerks = [];

// Feature 161-170: Sistema de Torneios
let tournaments = {
    daily: { active: false, participants: 0, prize: 5000, endTime: 0 },
    weekly: { active: false, participants: 0, prize: 20000, endTime: 0 },
    monthly: { active: false, participants: 0, prize: 100000, endTime: 0 }
};
let tournamentScore = 0;
let tournamentRank = 0;

// Feature 171-180: Sistema de Skins/Cosméticos Avançado
let skins = {
    player: ['default', 'knight', 'ninja', 'robot', 'ghost', 'dragon', 'angel', 'demon'],
    weapon: ['default', 'sword', 'gun', 'magic', 'laser', 'bow', 'hammer', 'scythe'],
    trail: ['none', 'fire', 'ice', 'electric', 'rainbow', 'stars', 'hearts', 'skulls'],
    aura: ['none', 'glow', 'flames', 'frost', 'lightning', 'dark', 'holy', 'cosmic']
};
let equippedSkins = { player: 'default', weapon: 'default', trail: 'none', aura: 'none' };

// Feature 181-190: Sistema de Títulos/Badges
let titles = [
    { id: 'newbie', name: 'Novato', requirement: 'Start game', unlocked: true },
    { id: 'veteran', name: 'Veterano', requirement: 'Reach world 10', unlocked: false },
    { id: 'legend', name: 'Lenda', requirement: 'Reach world 30', unlocked: false },
    { id: 'immortal', name: 'Imortal', requirement: 'No death run', unlocked: false },
    { id: 'speedster', name: 'Velocista', requirement: 'Speed run under 5min', unlocked: false },
    { id: 'collector', name: 'Colecionador', requirement: 'All collectibles', unlocked: false },
    { id: 'slayer', name: 'Exterminador', requirement: '1000 kills', unlocked: false },
    { id: 'rich', name: 'Milionário', requirement: '100000 coins', unlocked: false }
];
let activeTitle = 'newbie';

// Feature 191-200: Sistema de Eventos Temporários
let temporaryEvents = [
    { name: 'Halloween', active: false, duration: 0, bonuses: { coins: 2, xp: 1.5 }, enemies: ['pumpkin', 'ghost', 'witch'] },
    { name: 'Natal', active: false, duration: 0, bonuses: { coins: 3, xp: 2 }, enemies: ['snowman', 'elf', 'grinch'] },
    { name: 'Páscoa', active: false, duration: 0, bonuses: { coins: 1.5, xp: 1.5 }, enemies: ['bunny', 'egg_monster'] },
    { name: 'Ano Novo', active: false, duration: 0, bonuses: { coins: 5, xp: 3 }, enemies: ['firework_monster'] }
];

// Feature 201-210: Sistema de Habilidades Passivas
let passiveSkills = {
    health_regen: { level: 0, max: 5, effect: 'Regenera 1 HP a cada 5s por nível' },
    damage_boost: { level: 0, max: 5, effect: '+10% dano por nível' },
    speed_boost: { level: 0, max: 5, effect: '+5% velocidade por nível' },
    coin_magnet: { level: 0, max: 5, effect: '+50 range magnético por nível' },
    lucky_drops: { level: 0, max: 5, effect: '+10% chance drop raro por nível' },
    shield_mastery: { level: 0, max: 5, effect: '+20% duração escudo por nível' },
    critical_hit: { level: 0, max: 5, effect: '+5% chance crítico por nível' },
    dodge_chance: { level: 0, max: 5, effect: '+3% chance esquiva por nível' },
    xp_gain: { level: 0, max: 5, effect: '+20% XP ganho por nível' },
    cooldown_reduction: { level: 0, max: 5, effect: '-10% cooldown por nível' }
};

// Feature 211-220: Sistema de Mastery/Maestria
let weaponMastery = {
    sword: { level: 0, xp: 0, bonuses: [] },
    gun: { level: 0, xp: 0, bonuses: [] },
    magic: { level: 0, xp: 0, bonuses: [] },
    bow: { level: 0, xp: 0, bonuses: [] }
};

// Feature 221-230: Sistema de Reputação
let reputation = {
    heroes: 0, // Facção dos Heróis
    villains: 0, // Facção dos Vilões
    merchants: 0, // Guilda dos Mercadores
    mages: 0, // Torre dos Magos
    warriors: 0 // Ordem dos Guerreiros
};

// Feature 231-240: Sistema de Montarias
let mounts = [
    { name: 'Cavalo', speed: 1.5, jump: 1, special: 'none' },
    { name: 'Dragão', speed: 2, jump: 3, special: 'fly' },
    { name: 'Lobo', speed: 1.8, jump: 1.5, special: 'dash' },
    { name: 'Grifo', speed: 1.7, jump: 2.5, special: 'glide' },
    { name: 'Unicórnio', speed: 1.6, jump: 2, special: 'heal_aura' }
];
let activeMount = null;

// Feature 241-250: Sistema de Transformações
let transformations = {
    werewolf: { duration: 600, bonuses: { damage: 2, speed: 1.5 }, active: false },
    vampire: { duration: 600, bonuses: { lifesteal: 0.3 }, active: false },
    demon: { duration: 600, bonuses: { damage: 3, health: 2 }, active: false },
    angel: { duration: 600, bonuses: { defense: 2, regen: 2 }, active: false },
    dragon: { duration: 600, bonuses: { damage: 2.5, fly: true }, active: false }
};

// Feature 251-260: Sistema de Clima Extremo
let extremeWeather = {
    tornado: { active: false, x: 0, y: 0, radius: 100, pull: 0.5 },
    earthquake: { active: false, intensity: 0, duration: 0 },
    tsunami: { active: false, height: 0, speed: 5 },
    meteor_shower: { active: false, rate: 0, damage: 10 },
    solar_flare: { active: false, damage: 5, blind: true }
};

// Feature 261-270: Sistema de Dimensões Paralelas
let dimensions = {
    normal: { gravity: 1, speed: 1, color: '#fff' },
    shadow: { gravity: 0.5, speed: 1.5, color: '#000' },
    light: { gravity: 1.5, speed: 0.8, color: '#fff' },
    void: { gravity: 0, speed: 2, color: '#a0f' },
    mirror: { gravity: -1, speed: 1, color: '#0ff' }
};
let currentDimension = 'normal';

// Feature 271-280: Sistema de Runas/Encantamentos
let runes = {
    strength: { level: 0, bonus: 'damage' },
    vitality: { level: 0, bonus: 'health' },
    agility: { level: 0, bonus: 'speed' },
    wisdom: { level: 0, bonus: 'xp' },
    fortune: { level: 0, bonus: 'luck' }
};

// Feature 281-290: Sistema de Desafios Diários
let dailyTasks = [];
let dailyRewards = { coins: 0, xp: 0, items: [] };
let dailyStreak = 0;

// Feature 291-300: Sistema de Leaderboards
let leaderboards = {
    highScore: [],
    fastestTime: [],
    mostKills: [],
    richest: [],
    longestSurvival: []
};

// ===== UPDATE 11.0: 100 NOVAS IMPLEMENTAÇÕES ÉPICAS =====

// Feature 301-310: 10 NOVOS MINI-BOSSES
let miniBosses = {
    iron_colossus: { hp: 50, damage: 3, speed: 1, size: 60, color: '#888', ability: 'ground_slam', cooldown: 300 },
    shadow_reaper: { hp: 35, damage: 4, speed: 3, size: 50, color: '#111', ability: 'teleport_strike', cooldown: 180 },
    crystal_guardian: { hp: 60, damage: 2, speed: 0.5, size: 70, color: '#0ff', ability: 'crystal_shield', cooldown: 600 },
    flame_lord: { hp: 40, damage: 5, speed: 2, size: 55, color: '#f40', ability: 'fire_nova', cooldown: 240 },
    ice_titan: { hp: 55, damage: 3, speed: 1.5, size: 65, color: '#0af', ability: 'freeze_wave', cooldown: 360 },
    storm_king: { hp: 45, damage: 4, speed: 2.5, size: 60, color: '#ff0', ability: 'lightning_storm', cooldown: 300 },
    void_herald: { hp: 50, damage: 6, speed: 2, size: 55, color: '#a0f', ability: 'void_rift', cooldown: 420 },
    nature_warden: { hp: 55, damage: 2, speed: 1, size: 65, color: '#0a0', ability: 'vine_prison', cooldown: 480 },
    tech_overlord: { hp: 45, damage: 4, speed: 2, size: 60, color: '#0ff', ability: 'drone_swarm', cooldown: 360 },
    chaos_spawn: { hp: 40, damage: 5, speed: 3, size: 50, color: '#f0f', ability: 'reality_warp', cooldown: 300 }
};

// Feature 311-320: 10 NOVOS BOSSES ÉPICOS
let epicBosses = {
    ancient_dragon: { hp: 400, damage: 8, speed: 2, size: 120, color: '#f00', phases: 3, abilities: ['fire_breath', 'tail_swipe', 'fly_attack'] },
    lich_king: { hp: 300, damage: 6, speed: 1.5, size: 100, color: '#0a0', phases: 3, abilities: ['summon_undead', 'death_ray', 'soul_drain'] },
    mech_destroyer: { hp: 500, damage: 10, speed: 1, size: 140, color: '#444', phases: 4, abilities: ['missile_barrage', 'laser_sweep', 'emp_blast'] },
    eldritch_horror: { hp: 350, damage: 7, speed: 2.5, size: 110, color: '#a0f', phases: 3, abilities: ['madness_aura', 'tentacle_slam', 'dimension_shift'] },
    celestial_emperor: { hp: 450, damage: 9, speed: 2, size: 130, color: '#ff0', phases: 4, abilities: ['divine_judgment', 'holy_nova', 'resurrection'] },
    infernal_tyrant: { hp: 400, damage: 11, speed: 1.8, size: 120, color: '#800', phases: 3, abilities: ['hellfire_rain', 'demon_summon', 'rage_mode'] },
    ocean_leviathan: { hp: 380, damage: 7, speed: 2.2, size: 150, color: '#08f', phases: 3, abilities: ['tidal_wave', 'whirlpool', 'water_prison'] },
    sky_sovereign: { hp: 320, damage: 8, speed: 3, size: 100, color: '#0ff', phases: 3, abilities: ['tornado', 'lightning_strike', 'wind_barrier'] },
    earth_colossus: { hp: 600, damage: 6, speed: 0.8, size: 160, color: '#a52', phases: 4, abilities: ['earthquake', 'rock_throw', 'stone_armor'] },
    time_devourer_prime: { hp: 700, damage: 12, speed: 2, size: 140, color: '#0af', phases: 5, abilities: ['time_stop', 'age_decay', 'temporal_clone', 'rewind'] }
};

// Feature 321-330: 10 NOVOS INIMIGOS ESPECIAIS
let specialEnemies = {
    mimic_chest: { hp: 50, damage: 4, speed: 0, size: 30, color: '#a52', behavior: 'ambush', reward: 'high_coins' },
    necromancer: { hp: 60, damage: 2, speed: 1.5, size: 30, color: '#0a0', behavior: 'summon_skeletons', cooldown: 300 },
    berserker: { hp: 80, damage: 6, speed: 2.5, size: 35, color: '#a00', behavior: 'rage_charge', trigger: 'low_hp' },
    sniper: { hp: 40, damage: 8, speed: 1, size: 30, color: '#444', behavior: 'long_range_shot', range: 800 },
    healer: { hp: 50, damage: 1, speed: 1.5, size: 30, color: '#0f0', behavior: 'heal_allies', range: 200 },
    shield_bearer: { hp: 100, damage: 2, speed: 1, size: 35, color: '#08f', behavior: 'block_front', shield: 50 },
    assassin: { hp: 30, damage: 10, speed: 4, size: 25, color: '#111', behavior: 'stealth_backstab', invisTime: 180 },
    // UPDATE 16.0: 10 NOVOS TIPOS DE INIMIGOS
    sniper_enemy: { hp: 45, damage: 12, speed: 0.5, size: 28, color: '#666', behavior: 'snipe_from_distance', range: 1000, aimTime: 120 },
    healer_enemy: { hp: 55, damage: 1, speed: 1.8, size: 30, color: '#0f8', behavior: 'heal_nearby', healAmount: 2, healRange: 250, healCooldown: 180 },
    summoner_enemy: { hp: 70, damage: 2, speed: 1.2, size: 32, color: '#a0f', behavior: 'summon_minions', summonCooldown: 300, maxMinions: 3 },
    berserker_enemy: { hp: 90, damage: 4, speed: 2, size: 36, color: '#c00', behavior: 'enrage_low_hp', rageThreshold: 0.3, rageDamageMultiplier: 2.5 },
    teleporter_enemy: { hp: 50, damage: 5, speed: 2.5, size: 30, color: '#f0f', behavior: 'teleport_constantly', teleportCooldown: 120, teleportRange: 300 },
    shield_enemy: { hp: 120, damage: 3, speed: 0.8, size: 38, color: '#09f', behavior: 'shield_block', shieldHp: 80, shieldRegenTime: 600 },
    flying_fortress: { hp: 200, damage: 6, speed: 1, size: 60, color: '#888', behavior: 'aerial_bombardment', bombCooldown: 90, bombCount: 3 },
    swarm_enemy: { hp: 40, damage: 2, speed: 3, size: 20, color: '#fa0', behavior: 'split_on_death', splitCount: 3, splitSize: 10 },
    kamikaze_enemy: { hp: 25, damage: 15, speed: 4, size: 25, color: '#f00', behavior: 'explode_on_contact', explosionRadius: 100 },
    bomber: { hp: 40, damage: 15, speed: 2, size: 30, color: '#f80', behavior: 'suicide_explosion', radius: 100 },
    illusionist: { hp: 45, damage: 3, speed: 2, size: 30, color: '#f0f', behavior: 'create_clones', clones: 3 },
    puppeteer: { hp: 55, damage: 2, speed: 1.5, size: 30, color: '#a0f', behavior: 'mind_control', duration: 300 }
};

// Feature 331-340: 10 NOVOS OBJETOS INTERATIVOS (Definições)
let interactiveObjectTypes = {
    teleporter: { type: 'teleport', color: '#0ff', size: 40, effect: 'teleport_to_pair', cooldown: 60 },
    bounce_pad: { type: 'bounce', color: '#0f0', size: 40, effect: 'super_bounce', power: 3 },
    speed_boost_pad: { type: 'speed', color: '#ff0', size: 40, effect: 'speed_boost', duration: 180 },
    healing_fountain: { type: 'heal', color: '#0af', size: 50, effect: 'heal_over_time', rate: 1 },
    mana_crystal: { type: 'mana', color: '#a0f', size: 30, effect: 'restore_mana', amount: 50 },
    checkpoint_flag: { type: 'checkpoint', color: '#0f0', size: 60, effect: 'save_position', permanent: true },
    gravity_inverter: { type: 'gravity', color: '#f0f', size: 40, effect: 'invert_gravity', duration: 300 },
    time_slow_zone: { type: 'time', color: '#0ff', size: 80, effect: 'slow_time', factor: 0.5 },
    shield_generator: { type: 'shield', color: '#08f', size: 50, effect: 'grant_shield', duration: 600 },
    coin_multiplier: { type: 'multiplier', color: '#ff0', size: 40, effect: 'double_coins', duration: 300 }
};

// Feature 341-350: 10 NOVAS ARMADILHAS MORTAIS
let deadlyTraps = {
    spike_wall: { type: 'wall', damage: 5, speed: 2, pattern: 'horizontal_sweep', color: '#888' },
    flame_jet: { type: 'fire', damage: 3, interval: 120, pattern: 'burst', color: '#f40' },
    poison_gas: { type: 'gas', damage: 1, duration: 300, pattern: 'cloud', color: '#0a0' },
    crushing_ceiling: { type: 'crush', damage: 10, speed: 1, pattern: 'vertical_slam', color: '#666' },
    electric_fence: { type: 'electric', damage: 4, interval: 60, pattern: 'pulse', color: '#ff0' },
    ice_spikes: { type: 'ice', damage: 3, interval: 180, pattern: 'emerge', color: '#0af' },
    laser_grid: { type: 'laser', damage: 6, pattern: 'rotating', speed: 1, color: '#f00' },
    pendulum_blade: { type: 'blade', damage: 8, pattern: 'swing', speed: 2, color: '#aaa' },
    arrow_trap: { type: 'arrow', damage: 4, interval: 90, pattern: 'volley', color: '#630' },
    void_pit: { type: 'void', damage: 999, pattern: 'instant_death', color: '#000' }
};

// Feature 351-360: 10 NOVOS POWER-UPS LENDÁRIOS
let legendaryPowerups = {
    god_mode: { duration: 600, effects: ['invincible', 'infinite_ammo', 'one_hit_kill'], rarity: 'legendary' },
    time_master: { duration: 300, effects: ['time_stop', 'rewind', 'fast_forward'], rarity: 'legendary' },
    elemental_fusion: { duration: 480, effects: ['all_elements', 'elemental_immunity'], rarity: 'legendary' },
    dimension_walker: { duration: 360, effects: ['phase_through_walls', 'teleport_anywhere'], rarity: 'legendary' },
    berserker_rage: { duration: 420, effects: ['triple_damage', 'lifesteal', 'unstoppable'], rarity: 'legendary' },
    guardian_angel: { duration: 1, effects: ['revive_on_death', 'full_heal'], rarity: 'legendary' },
    treasure_hunter: { duration: 600, effects: ['reveal_secrets', 'double_loot', 'lucky'], rarity: 'legendary' },
    speed_demon: { duration: 300, effects: ['ultra_speed', 'afterimage', 'time_dilation'], rarity: 'legendary' },
    mana_overflow: { duration: 480, effects: ['infinite_mana', 'spell_power_x3'], rarity: 'legendary' },
    ultimate_shield: { duration: 360, effects: ['damage_reflect', 'immunity_all'], rarity: 'legendary' }
};

// Feature 361-370: 10 NOVAS MECÂNICAS DE GAMEPLAY
let gameplayMechanics = {
    wall_run: { enabled: false, duration: 120, speed: 1.5, description: 'Corra nas paredes' },
    double_jump: { enabled: false, jumps: 2, description: 'Pulo duplo' },
    air_dash: { enabled: false, dashes: 1, cooldown: 180, description: 'Dash no ar' },
    ground_slam: { enabled: false, damage: 10, radius: 100, description: 'Esmague o chão' },
    grappling_hook: { enabled: false, range: 300, speed: 5, description: 'Gancho de agarre' },
    glide: { enabled: false, fallSpeed: 0.3, description: 'Planar no ar' },
    roll_dodge: { enabled: false, iframes: 30, cooldown: 120, description: 'Rolamento com invencibilidade' },
    parry: { enabled: false, window: 15, cooldown: 60, description: 'Contra-ataque perfeito' },
    charge_attack: { enabled: false, chargeTime: 60, damageMultiplier: 3, description: 'Ataque carregado' },
    combo_system: { enabled: false, maxCombo: 999, bonusPerHit: 0.1, description: 'Sistema de combos' }
};

// Feature 371-380: 10 NOVOS BIOMAS EXTREMOS
let extremeBiomes = {
    abyss: { name: 'Abismo', gravity: 0.3, visibility: 0.3, color: '#000', hazards: ['void_tendrils', 'madness'], enemies: ['void_spawn', 'abyss_walker'] },
    crystal_caves: { name: 'Cavernas Cristal', gravity: 1, visibility: 1.5, color: '#0ff', hazards: ['crystal_spikes', 'light_refraction'], enemies: ['crystal_golem', 'gem_spider'] },
    toxic_wasteland: { name: 'Terra Tóxica', gravity: 1, visibility: 0.8, color: '#0a0', hazards: ['toxic_pools', 'acid_rain'], enemies: ['mutant', 'toxic_slime'] },
    frozen_tundra: { name: 'Tundra Congelada', gravity: 1, visibility: 0.6, color: '#aef', hazards: ['blizzard', 'ice_cracks'], enemies: ['yeti', 'ice_wraith'] },
    volcanic_core: { name: 'Núcleo Vulcânico', gravity: 1.2, visibility: 0.7, color: '#f40', hazards: ['lava_eruption', 'heat_wave'], enemies: ['magma_elemental', 'fire_drake'] },
    sky_fortress: { name: 'Fortaleza Celeste', gravity: 0.7, visibility: 1.2, color: '#0af', hazards: ['strong_winds', 'lightning'], enemies: ['sky_knight', 'storm_elemental'] },
    shadow_realm: { name: 'Reino das Sombras', gravity: 1, visibility: 0.2, color: '#111', hazards: ['living_shadows', 'fear'], enemies: ['shadow_demon', 'nightmare'] },
    clockwork_dimension: { name: 'Dimensão Mecânica', gravity: 1, visibility: 1, color: '#888', hazards: ['gears', 'time_distortion'], enemies: ['clockwork_soldier', 'time_keeper'] },
    dream_world: { name: 'Mundo dos Sonhos', gravity: 0.5, visibility: 1.5, color: '#f0f', hazards: ['reality_shift', 'illusions'], enemies: ['dream_eater', 'nightmare_king'] },
    primordial_chaos: { name: 'Caos Primordial', gravity: 'random', visibility: 'random', color: 'random', hazards: ['chaos_rift', 'reality_break'], enemies: ['chaos_beast', 'entropy_lord'] }
};

// Feature 381-390: 10 NOVOS SISTEMAS DE PROGRESSÃO
let progressionSystems = {
    prestige: { level: 0, bonuses: ['permanent_stats', 'new_abilities'], requirement: 'reach_max_level' },
    ascension: { level: 0, bonuses: ['transcend_limits', 'god_powers'], requirement: 'complete_all_worlds' },
    reincarnation: { level: 0, bonuses: ['carry_over_progress', 'new_game_plus'], requirement: 'defeat_final_boss' },
    evolution: { stage: 1, bonuses: ['transform', 'new_forms'], requirement: 'collect_evolution_stones' },
    awakening: { level: 0, bonuses: ['unlock_true_power', 'ultimate_abilities'], requirement: 'complete_trials' },
    transcendence: { level: 0, bonuses: ['break_limits', 'infinite_potential'], requirement: 'reach_enlightenment' },
    mastery_rank: { rank: 0, bonuses: ['all_weapons_mastered', 'style_bonuses'], requirement: 'master_all_weapons' },
    legend_tier: { tier: 0, bonuses: ['legendary_status', 'unique_rewards'], requirement: 'complete_legendary_quests' },
    infinity_level: { level: 0, bonuses: ['endless_growth', 'no_cap'], requirement: 'reach_level_100' },
    cosmic_rank: { rank: 0, bonuses: ['cosmic_powers', 'reality_manipulation'], requirement: 'defeat_cosmic_entities' }
};

// Feature 391-400: 10 NOVOS MODOS DE JOGO
let gameModes = {
    hardcore: { description: 'Permadeath, sem continues', difficulty: 3, rewards: 'x5' },
    ironman: { description: 'Uma vida, sem saves', difficulty: 5, rewards: 'x10' },
    pacifist: { description: 'Não mate inimigos', difficulty: 4, rewards: 'x8' },
    speedrun: { description: 'Complete o mais rápido possível', difficulty: 2, rewards: 'time_based' },
    no_hit: { description: 'Sem levar dano', difficulty: 5, rewards: 'x15' },
    randomizer: { description: 'Tudo é aleatório', difficulty: 3, rewards: 'x6' },
    chaos_mode: { description: 'Regras mudam constantemente', difficulty: 4, rewards: 'x7' },
    boss_gauntlet: { description: 'Enfrente todos os bosses seguidos', difficulty: 5, rewards: 'x12' },
    horde_mode: { description: 'Ondas infinitas de inimigos', difficulty: 4, rewards: 'wave_based' },
    dungeon_crawler: { description: 'Dungeons procedurais infinitas', difficulty: 3, rewards: 'depth_based' }
};

// Arrays para armazenar instâncias ativas
let activeMiniBosses = [];
let activeEpicBosses = [];
let activeSpecialEnemies = [];
let activeInteractiveObjects = [];
let activeDeadlyTraps = [];
let activeLegendaryPowerups = [];

// Feature 301-310: Sistema de Replay/Gravação
let replaySystem = {
    recording: false,
    frames: [],
    maxFrames: 3600, // 1 minuto a 60fps
    playback: false,
    currentFrame: 0
};

// Feature 36-40: Dynamic Weather Extensions
let weatherIntensity = 1;
let lightningTimer = 0;
let lightningFlash = 0;
let tornadoActive = false;
let tornadoX = 0;

// Feature 41-45: Camera Effects
let zoomLevel = 1;
let targetZoom = 1;
let cameraShakeDecay = 0.92;

// Feature 46-50: Enemy HP Bars, Damage Numbers
let showEnemyHP = true;
let damageNumbers = [];

// Feature 51-55: Minimap
let showMinimap = true;

// Feature 56-60: Level Progress Bar
let levelProgress = 0;
let levelLength = 0;

// Feature 61-65: Combo Multiplier, Score
// comboMultiplier já declarado na linha 1763 - removido duplicata

// Feature 66-70: Afterimages (ghost trail)
let afterimages = [];
let afterimageTimer = 0;
let selectedCharacter = "classic"; // classic, ninja, tank, mage

// DESCRIÇÕES E LORE DOS PERSONAGENS
const characterLore = {
    classic: { ability: "Habilidades balanceadas", lore: "O herói clássico que iniciou tudo. Sem poderes especiais, mas com determinação infinita." },
    samurai_hero: { ability: "Dash Attack com Katana", lore: "Guerreiro lendário do Oriente. Sua lâmina corta através do tempo e espaço." },
    astronaut: { ability: "Gravidade Reduzida", lore: "Explorador espacial perdido. Flutua como se ainda estivesse no espaço." },
    phoenix_hero: { ability: "Revive 1x por fase", lore: "Ave imortal das chamas. Renasce das cinzas quando derrotado." },
    shadow_hero: { ability: "Invisível quando parado", lore: "Assassino das sombras. Desaparece quando permanece imóvel." },
    berserker: { ability: "Fúria ao receber dano", lore: "Guerreiro selvagem. Quanto mais apanha, mais forte fica." },
    alchemist: { ability: "Transmuta ouro", lore: "Mestre da alquimia. Transforma tudo em ouro com seu toque." },
    archer: { ability: "Flechas rápidas", lore: "Arqueiro élite. Nunca erra um alvo." },
    pirate_hero: { ability: "Dobro de tesouros", lore: "Capitão dos sete mares. Encontra tesouros onde ninguém vê." },
    dj_hero: { ability: "Ondas sonoras atordoam", lore: "Mestre das batidas. Seus sons paralisam inimigos." },
    wizard: { ability: "Múltiplos feitiços", lore: "Arquimago ancestral. Domina fogo, gelo e magia arcana." },
    robot_hero: { ability: "Auto-reparo", lore: "Máquina de guerra. Se regenera automaticamente." },
    dragon_rider: { ability: "Dragão aliado", lore: "Cavaleiro dragão. Voa montado em sua criatura lendária." },
    time_lord: { ability: "Aura temporal", lore: "Senhor do tempo. Manipula o fluxo temporal ao seu redor." },
    lucky_cat: { ability: "Sorte +50%", lore: "Gato da fortuna. A sorte sempre está ao seu lado." },
    meteor_knight: { ability: "Ataque meteoro", lore: "Cavaleiro celestial. Invoca meteoros do céu." },
    ninja: { ability: "Velocidade + Pulo Triplo", lore: "Shinobi das sombras. Mestre da agilidade e furtividade." },
    tank: { ability: "HP Dobrado, Lento", lore: "Fortaleza viva. Sacrifica velocidade por resistência absoluta." },
    mage: { ability: "Flutuar (Segurar Pulo)", lore: "Feiticeiro arcano. Levita usando magia pura." },
    sonic: { ability: "Super Velocidade", lore: "Corredor supersônico. Mais rápido que o som." },
    frog: { ability: "Super Salto", lore: "Anfíbio mutante. Salta mais alto que qualquer criatura." },
    vampire: { ability: "Roubo de vida ao matar", lore: "Vampiro imortal. Drena a vida de suas vítimas." },
    ghost: { ability: "Skill: Intangível", lore: "Espírito errante. Pode se tornar intangível temporariamente." },
    bomber: { ability: "Skill: Plantar Mina", lore: "Especialista em explosivos. Deixa minas mortais pelo caminho." },
    sniper: { ability: "Tiros rápidos e longos", lore: "Atirador de elite. Acerta alvos a quilômetros de distância." },
    titan: { ability: "Gigante + HP Alto", lore: "Colosso ancestral. Seu tamanho intimida qualquer inimigo." },
    ant: { ability: "Minúsculo + Difícil de acertar", lore: "Formiga mutante. Pequeno demais para ser atingido facilmente." },
    goldie: { ability: "Moedas x2", lore: "Toque de Midas. Tudo que toca vira ouro." },
    healer: { ability: "Regeneração 1HP/10s", lore: "Clérigo sagrado. Cura ferimentos com magia divina." },
    freezer: { ability: "Balas congelantes", lore: "Mestre do gelo. Congela inimigos com seus projéteis." },
    pyro: { ability: "Balas flamejantes", lore: "Senhor do fogo. Queima tudo em seu caminho." },
    newton: { ability: "Skill: Inverter Gravidade", lore: "Cientista louco. Manipula as leis da física." },
    tracer: { ability: "Skill: Dash Rápido", lore: "Viajante temporal. Move-se entre dimensões." },
    paladin: { ability: "Skill: Escudo Sagrado", lore: "Cavaleiro sagrado. Protegido por luz divina." },
    necro: { ability: "Skill: Invocar Minion", lore: "Necromante sombrio. Levanta mortos para lutar." },
    chrono: { ability: "Skill: Desacelerar Tempo", lore: "Guardião temporal. Controla o fluxo do tempo." },
    rogue: { ability: "Chance de Crítico (2x)", lore: "Ladrão mestre. Ataca nos pontos fracos." },
    hulk: { ability: "HP Baixo = Mais Forte", lore: "Monstro verde. Raiva aumenta seu poder." },
    cupid: { ability: "Skill: Voar", lore: "Anjo do amor. Voa com asas celestiais." },
    void_meta: { ability: "Poder Absoluto", lore: "Entidade do vazio. Transcendeu a realidade." },
    glitch_meta: { ability: "Instável", lore: "Anomalia digital. Quebra as regras do jogo." },
    deus_caido: { ability: "Força Bruta", lore: "Deus banido. Poder divino corrompido." },
    desenvolvedor: { ability: "Modo Deus", lore: "Criador do universo. Controla tudo." },
    cyber_phantom: { ability: "Ultra Rápido", lore: "Fantasma cibernético. Velocidade sobre-humana." },
    lava_titan: { ability: "Imune à Lava", lore: "Titã de magma. Nascido no coração de um vulcão." },
    nebula_knight: { ability: "Energia do Vazio", lore: "Cavaleiro cósmico. Empunha energia estelar." },
    gold_king: { ability: "Moedas x5", lore: "Rei supremo. Riqueza infinita ao seu comando." },
    frost_ninja: { ability: "Caminhada no Gelo", lore: "Ninja do gelo. Desliza sobre superfícies congeladas." },
    
    // ===== UPDATE 12.0: 20 NOVOS HERÓIS COM MECÂNICAS ÚNICAS =====
    quantum_shifter: { ability: "Teleporte Quântico", lore: "Cientista que dominou o teletransporte. Pisca entre dimensões." },
    blood_mage: { ability: "Sacrifício de HP por Poder", lore: "Mago das trevas. Troca vida por magia devastadora." },
    engineer: { ability: "Constrói Torretas", lore: "Engenheiro genial. Cria torres automáticas de defesa." },
    bard: { ability: "Música Buffa Aliados", lore: "Músico encantador. Suas melodias fortalecem todos ao redor." },
    monk: { ability: "Contra-Ataque Perfeito", lore: "Monge zen. Reflete ataques com timing perfeito." },
    summoner: { ability: "Invoca Criaturas", lore: "Invocador místico. Chama bestas de outros planos." },
    gunslinger: { ability: "Tiro Duplo Automático", lore: "Pistoleiro do velho oeste. Duas armas, dobro de balas." },
    elementalist: { ability: "Ciclo Elemental", lore: "Mestre dos elementos. Alterna entre fogo, água, terra e ar." },
    plague_doctor: { ability: "Aura Venenosa", lore: "Médico da peste. Envenena tudo ao seu redor." },
    berserker_king: { ability: "Fúria Crescente", lore: "Rei bárbaro. Cada kill aumenta seu poder permanentemente." },
    crystal_sage: { ability: "Escudo de Cristal", lore: "Sábio cristalino. Absorve dano e reflete em cristais." },
    void_walker: { ability: "Caminha no Vazio", lore: "Andarilho dimensional. Atravessa paredes e inimigos." },
    storm_caller: { ability: "Invoca Tempestades", lore: "Xamã das tempestades. Controla raios e trovões." },
    reaper: { ability: "Execução Instantânea", lore: "Ceifador de almas. Mata instantaneamente inimigos com HP baixo." },
    trickster: { ability: "Clones Ilusórios", lore: "Trapaceiro mestre. Cria cópias falsas de si mesmo." },
    juggernaut: { ability: "Imparável", lore: "Colosso imparável. Não pode ser atordoado ou empurrado." },
    assassin_master: { ability: "Backstab Crítico", lore: "Assassino lendário. Dano massivo por trás." },
    druid: { ability: "Transformação Animal", lore: "Druida ancestral. Muda entre formas de urso, lobo e águia." },
    artificer: { ability: "Itens Mágicos", lore: "Artífice arcano. Cria itens mágicos temporários." },
    dimension_lord: { ability: "Bolsões Dimensionais", lore: "Senhor das dimensões. Cria portais e armadilhas dimensionais." }
};

let characters = {
    classic: { name: "Classic", color: "#0ff", hp: 3, speed: 1, jump: 2, unlocked: true, desc: "Standard", rarity: "common" },
    // UPDATE 9.0: 15 NOVOS PERSONAGENS (Feature 71-85)
    samurai_hero: { name: "Samurai", color: "#d00", hp: 4, speed: 1.3, jump: 2, unlocked: false, price: 2000, desc: "Katana Dash Attack", rarity: "epic" },
    astronaut: { name: "Astronaut", color: "#aaf", hp: 3, speed: 1, jump: 3, unlocked: false, price: 1800, desc: "Low Gravity", rarity: "rare" },
    phoenix_hero: { name: "Phoenix", color: "#f80", hp: 2, speed: 1.2, jump: 2, unlocked: false, price: 3000, desc: "Revive Once", rarity: "legendary" },
    shadow_hero: { name: "Shadow", color: "#111", hp: 3, speed: 1.4, jump: 2, unlocked: false, price: 2200, desc: "Invisible When Still", rarity: "epic" },
    berserker: { name: "Berserker", color: "#a00", hp: 6, speed: 0.9, jump: 2, unlocked: false, price: 2500, desc: "Rage On Hit", rarity: "epic" },
    alchemist: { name: "Alchemist", color: "#0a0", hp: 3, speed: 1, jump: 2, unlocked: false, price: 1600, desc: "Gold Transmute", rarity: "rare" },
    archer: { name: "Archer", color: "#8a0", hp: 2, speed: 1.1, jump: 2, unlocked: false, price: 1400, desc: "Fast Arrows", rarity: "rare" },
    pirate_hero: { name: "Pirate", color: "#a50", hp: 4, speed: 1, jump: 2, unlocked: false, price: 1500, desc: "Bonus Treasure", rarity: "rare" },
    dj_hero: { name: "DJ", color: "#f0f", hp: 3, speed: 1, jump: 2, unlocked: false, price: 2000, desc: "Soundwave Stun", rarity: "epic" },
    wizard: { name: "Wizard", color: "#60f", hp: 3, speed: 1, jump: 2, unlocked: false, price: 2800, desc: "Multi Spell", rarity: "legendary" },
    robot_hero: { name: "Robot", color: "#888", hp: 5, speed: 0.9, jump: 2, unlocked: false, price: 1700, desc: "Auto Repair", rarity: "rare" },
    dragon_rider: { name: "Dragon Rider", color: "#f40", hp: 4, speed: 1.3, jump: 3, unlocked: false, price: 5000, desc: "Dragon Ally", rarity: "legendary" },
    time_lord: { name: "Time Lord", color: "#088", hp: 3, speed: 1, jump: 2, unlocked: false, price: 4000, desc: "Time Aura", rarity: "legendary" },
    lucky_cat: { name: "Lucky Cat", color: "#fd0", hp: 3, speed: 1, jump: 2, unlocked: false, price: 3500, desc: "Luck+50%", rarity: "legendary" },
    meteor_knight: { name: "Meteor Knight", color: "#f50", hp: 8, speed: 1.1, jump: 2, unlocked: false, price: 7000, desc: "Meteor Strike", rarity: "legendary" },
    ninja: { name: "Ninja", color: "#000", hp: 2, speed: 1.3, jump: 3, unlocked: false, price: 500, desc: "Fast + Triple Jump", rarity: "rare" },
    tank: { name: "Tank", color: "#444", hp: 6, speed: 0.8, jump: 1, unlocked: false, cond: 50, desc: "Double HP + Slow", rarity: "common" },
    mage: { name: "Mage", color: "#a0f", hp: 3, speed: 1, jump: 2, unlocked: false, price: 1000, desc: "Float (Hold Jump)", rarity: "epic" },
    sonic: { name: "Sonic", color: "#00f", hp: 2, speed: 1.8, jump: 2, unlocked: false, price: 800, desc: "Super Speed", rarity: "rare" },
    frog: { name: "Frog", color: "#0f0", hp: 3, speed: 1, jump: 4, unlocked: false, price: 600, desc: "Super Jump", rarity: "common" },
    vampire: { name: "Vampire", color: "#800", hp: 3, speed: 1.1, jump: 2, unlocked: false, price: 1200, desc: "Life Steal on Kill", rarity: "epic" },
    ghost: { name: "Ghost", color: "rgba(200,200,255,0.6)", hp: 2, speed: 1, jump: 2, unlocked: false, price: 1500, desc: "Skill: Phase (Invincible)", rarity: "legendary" },
    bomber: { name: "Bomber", color: "#333", hp: 3, speed: 1, jump: 2, unlocked: false, price: 900, desc: "Skill: Drop Mine", rarity: "rare" },
    sniper: { name: "Sniper", color: "#550", hp: 2, speed: 1, jump: 2, unlocked: false, price: 1100, desc: "Fast Bullets + Long Range", rarity: "rare" },
    titan: { name: "Titan", color: "#555", hp: 10, speed: 0.6, jump: 1, unlocked: false, price: 2000, desc: "Huge + High HP", rarity: "epic" },
    ant: { name: "Ant", color: "#a52", hp: 1, speed: 1.3, jump: 3, unlocked: false, price: 700, desc: "Tiny + Hard to Hit", rarity: "common" },
    goldie: { name: "Goldie", color: "#fd0", hp: 3, speed: 1, jump: 2, unlocked: false, price: 2500, desc: "2x Coins", rarity: "legendary" },
    healer: { name: "Healer", color: "#fbb", hp: 4, speed: 1, jump: 2, unlocked: false, price: 1300, desc: "Regen 1HP/10s", rarity: "rare" },
    freezer: { name: "Ice", color: "#0ff", hp: 3, speed: 1, jump: 2, unlocked: false, price: 1400, desc: "Freezing Bullets", rarity: "rare" },
    pyro: { name: "Pyro", color: "#f50", hp: 3, speed: 1, jump: 2, unlocked: false, price: 1400, desc: "Burning Bullets", rarity: "rare" },
    newton: { name: "Newton", color: "#808", hp: 3, speed: 1, jump: 2, unlocked: false, price: 1600, desc: "Skill: Gravity Flip", rarity: "epic" },
    tracer: { name: "Tracer", color: "#fa0", hp: 3, speed: 1.5, jump: 2, unlocked: false, price: 1800, desc: "Skill: Dash", rarity: "epic" },
    paladin: { name: "Paladin", color: "#dd0", hp: 5, speed: 0.9, jump: 1, unlocked: false, price: 1700, desc: "Skill: Shield", rarity: "epic" },
    necro: { name: "Necro", color: "#303", hp: 3, speed: 1, jump: 2, unlocked: false, price: 2200, desc: "Skill: Spawn Minion", rarity: "epic" },
    chrono: { name: "Chrono", color: "#088", hp: 3, speed: 1, jump: 2, unlocked: false, price: 3000, desc: "Skill: Slow Time", rarity: "legendary" },
    rogue: { name: "Rogue", color: "#222", hp: 3, speed: 1.2, jump: 2, unlocked: false, price: 1900, desc: "Crit Chance (2x Dmg)", rarity: "legendary" },
    hulk: { name: "Hulk", color: "#060", hp: 5, speed: 0.8, jump: 2, unlocked: false, price: 2100, desc: "Low HP = Stronger", rarity: "legendary" },
    cupid: { name: "Cupid", color: "#fcc", hp: 3, speed: 1, jump: 2, unlocked: false, price: 2500, desc: "Skill: Fly", rarity: "legendary" },
    void_meta: { name: "Void", color: "#80f", hp: 10, speed: 1.5, jump: 3, unlocked: false, cond: "Defeat Boss", desc: "True Power", rarity: "legendary" },
    glitch_meta: { name: "Glitch", color: "#f0f", hp: 5, speed: 2, jump: 4, unlocked: false, cond: "Defeat Boss", desc: "Unstable", rarity: "legendary" },
    deus_caido: { name: "Deus Caído", color: "#f00", hp: 15, speed: 1, jump: 2, unlocked: false, cond: "Defeat Boss", desc: "Raw Strength", rarity: "legendary" },
    desenvolvedor: { name: "Dev", color: "#fff", hp: 99, speed: 3, jump: 5, unlocked: false, cond: "Defeat Boss", desc: "God Mode", rarity: "legendary" },
    
    // NOVAS SKINS UPDATE 8.0
    cyber_phantom: { name: "Cyber Phantom", color: "#0ff", hp: 4, speed: 1.8, jump: 3, unlocked: false, price: 5000, desc: "Ultra Fast", rarity: "legendary" },
    lava_titan: { name: "Lava Titan", color: "#f40", hp: 12, speed: 0.7, jump: 2, unlocked: false, price: 4500, desc: "Immune to Lava", rarity: "legendary" },
    nebula_knight: { name: "Nebula Knight", color: "#408", hp: 6, speed: 1.2, jump: 2.5, unlocked: false, price: 6000, desc: "Void Energy", rarity: "epic" },
    gold_king: { name: "Rei de Ouro", color: "#fd0", hp: 5, speed: 1, jump: 2, unlocked: false, price: 10000, desc: "x5 Moedas", rarity: "legendary" },
    frost_ninja: { name: "Frost Ninja", color: "#0af", hp: 4, speed: 1.5, jump: 3, unlocked: false, price: 3500, desc: "Ice Walk", rarity: "rare" },
    
    // ===== UPDATE 12.0: 20 NOVOS HERÓIS =====
    quantum_shifter: { name: "Quantum Shifter", color: "#a0f", hp: 3, speed: 1.2, jump: 2, unlocked: false, price: 4000, desc: "Teleporte Quântico", rarity: "legendary" },
    blood_mage: { name: "Blood Mage", color: "#800", hp: 2, speed: 1, jump: 2, unlocked: false, price: 3500, desc: "HP por Poder", rarity: "epic" },
    engineer: { name: "Engineer", color: "#fa0", hp: 4, speed: 0.9, jump: 2, unlocked: false, price: 2800, desc: "Constrói Torretas", rarity: "epic" },
    bard: { name: "Bard", color: "#f0f", hp: 3, speed: 1.1, jump: 2, unlocked: false, price: 2500, desc: "Música Buffa", rarity: "rare" },
    monk: { name: "Monk", color: "#fa8", hp: 3, speed: 1.2, jump: 2, unlocked: false, price: 3000, desc: "Contra-Ataque", rarity: "epic" },
    summoner: { name: "Summoner", color: "#80f", hp: 3, speed: 1, jump: 2, unlocked: false, price: 3200, desc: "Invoca Criaturas", rarity: "epic" },
    gunslinger: { name: "Gunslinger", color: "#a52", hp: 3, speed: 1.3, jump: 2, unlocked: false, price: 2400, desc: "Tiro Duplo", rarity: "rare" },
    elementalist: { name: "Elementalist", color: "#0f8", hp: 3, speed: 1, jump: 2, unlocked: false, price: 3800, desc: "Ciclo Elemental", rarity: "legendary" },
    plague_doctor: { name: "Plague Doctor", color: "#0a0", hp: 4, speed: 0.9, jump: 2, unlocked: false, price: 2900, desc: "Aura Venenosa", rarity: "epic" },
    berserker_king: { name: "Berserker King", color: "#c00", hp: 5, speed: 1.1, jump: 2, unlocked: false, price: 3300, desc: "Fúria Crescente", rarity: "legendary" },
    crystal_sage: { name: "Crystal Sage", color: "#0cf", hp: 4, speed: 1, jump: 2, unlocked: false, price: 2700, desc: "Escudo Cristal", rarity: "epic" },
    void_walker: { name: "Void Walker", color: "#505", hp: 3, speed: 1.3, jump: 2, unlocked: false, price: 4200, desc: "Atravessa Tudo", rarity: "legendary" },
    storm_caller: { name: "Storm Caller", color: "#08f", hp: 3, speed: 1, jump: 2, unlocked: false, price: 3100, desc: "Invoca Raios", rarity: "epic" },
    reaper: { name: "Reaper", color: "#000", hp: 2, speed: 1.4, jump: 2, unlocked: false, price: 4500, desc: "Execução", rarity: "legendary" },
    trickster: { name: "Trickster", color: "#f8f", hp: 3, speed: 1.5, jump: 2, unlocked: false, price: 2600, desc: "Clones", rarity: "rare" },
    juggernaut: { name: "Juggernaut", color: "#666", hp: 8, speed: 0.7, jump: 1, unlocked: false, price: 3400, desc: "Imparável", rarity: "epic" },
    assassin_master: { name: "Assassin Master", color: "#222", hp: 2, speed: 1.6, jump: 3, unlocked: false, price: 3600, desc: "Backstab x5", rarity: "legendary" },
    druid: { name: "Druid", color: "#0a0", hp: 4, speed: 1.2, jump: 2, unlocked: false, price: 3900, desc: "Transformação", rarity: "legendary" },
    artificer: { name: "Artificer", color: "#08a", hp: 3, speed: 1, jump: 2, unlocked: false, price: 2800, desc: "Itens Mágicos", rarity: "epic" },
    dimension_lord: { name: "Dimension Lord", color: "#a0a", hp: 3, speed: 1.1, jump: 2, unlocked: false, price: 5000, desc: "Portais", rarity: "legendary" },
    
    // ===== UPDATE 14.0: 5 NOVOS PERSONAGENS =====
    samurai_master: { name: "Samurai Master", color: "#c00", hp: 4, speed: 1.4, jump: 2, unlocked: false, price: 4500, desc: "Katana Slash", rarity: "legendary" },
    pirate_captain: { name: "Pirate Captain", color: "#840", hp: 5, speed: 1.1, jump: 2, unlocked: false, price: 3800, desc: "Cannon Blast", rarity: "epic" },
    viking_warrior: { name: "Viking Warrior", color: "#a50", hp: 6, speed: 1, jump: 2, unlocked: false, price: 4200, desc: "Berserker Rage", rarity: "epic" },
    zen_monk: { name: "Zen Monk", color: "#fa0", hp: 3, speed: 1.3, jump: 3, unlocked: false, price: 3500, desc: "Inner Peace", rarity: "rare" },
    necromancer_lord: { name: "Necromancer Lord", color: "#404", hp: 4, speed: 1, jump: 2, unlocked: false, price: 5500, desc: "Army of Dead", rarity: "legendary" }
};

// LOAD CHARACTER DATA
try {
    let savedUnlocks = JSON.parse(localStorage.getItem("charUnlocks")||"{}");
    for(let k in characters) {
        if(savedUnlocks[k] !== undefined) characters[k].unlocked = savedUnlocks[k];
    }
    let savedChar = localStorage.getItem("selectedCharacter");
    if(savedChar && characters[savedChar] && characters[savedChar].unlocked) selectedCharacter = savedChar;
} catch(e) { console.error("Error loading chars", e); }

let ladders = [];

// Editor Vars
let isDragging = false;
let lastMouseX = 0;
let editItem = 'platform';
let editorTool = 'place';
let selectedObj = null; 

// Objetos do Jogo
const keys = {};
const player = {
    x:100, y:200, w:30, h:30, dx:0, dy:0,
    life:3, maxLife:3, jumps:0, maxJumps:2,
    dashTimer:0, dashCooldown:0, facing:1,
    trappedTimer:0, 
    canMove: true,
    hasShield: false,
    speedBoost: 0,
    combo: 0,
    comboTimer: 0,
    // Mobile/Control Improvements
    coyoteTimer: 0,
    jumpBuffer: 0,
    isAutoShooting: false,
    mobileSpeed: 1,
    lastTouchX: 0,
    lastTouchY: 0,
    swipeTimer: 0
};

let mobileSettings = JSON.parse(localStorage.getItem("mobileSettings") || '{"btnSize":100, "opacity":0.6, "gestureDash":true, "swapJumpShoot":false}');

// Listas de Entidades
let platforms=[], spikes=[], coins=[], enemies=[], bullets=[], hazards=[], particles=[], geysers=[], minions=[], items=[], floatingTexts=[], entrances=[];
let interactiveObjects = []; // UPDATE 11.0
let goal={x:0, y:0, w:50, h:80};
let boss = null;
let dragon = null; 
let mapLaser = null; 
let lavas=[]; 
let explosions = [];

// ===== UPDATE 12.0: 980 NOVAS IMPLEMENTAÇÕES =====

// 100 NOVOS POWER-UPS
// powerUpTypes declarado como objeto na linha 11236 (UPDATE 14.0) - removido array duplicado
const powerUpTypesOld = [
    'shield_regen', 'double_jump_boost', 'triple_shot', 'homing_bullets', 'explosive_rounds',
    'freeze_aura', 'fire_trail', 'lightning_chain', 'poison_cloud', 'holy_light',
    'dark_matter', 'time_dilation', 'gravity_well', 'magnetic_pull', 'repulsion_field',
    'phase_shift', 'berserk_mode', 'stealth_cloak', 'mirror_image', 'life_steal',
    'mana_shield', 'thorns_armor', 'wings_flight', 'ground_pound', 'shockwave',
    'laser_eyes', 'sonic_boom', 'earthquake', 'meteor_shower', 'blizzard',
    'tornado_spin', 'tsunami_wave', 'solar_flare', 'black_hole', 'supernova',
    'quantum_leap', 'time_stop', 'reality_warp', 'dimension_shift', 'void_form',
    'angel_blessing', 'demon_pact', 'dragon_soul', 'phoenix_rebirth', 'titan_strength',
    'ninja_reflexes', 'samurai_focus', 'monk_meditation', 'wizard_wisdom', 'warrior_rage',
    'archer_precision', 'rogue_cunning', 'paladin_valor', 'necro_command', 'druid_harmony',
    'bard_inspiration', 'engineer_genius', 'alchemist_transmute', 'summoner_bond', 'elementalist_mastery',
    'crystal_resonance', 'void_corruption', 'storm_fury', 'plague_spread', 'blood_ritual',
    'shadow_step', 'light_speed', 'heavy_impact', 'feather_fall', 'iron_skin',
    'glass_cannon', 'last_stand', 'second_wind', 'adrenaline_rush', 'focus_mind',
    'lucky_strike', 'critical_mass', 'chain_reaction', 'domino_effect', 'butterfly_effect',
    'perfect_dodge', 'counter_strike', 'riposte', 'parry_master', 'block_breaker',
    'armor_pierce', 'shield_bash', 'charge_attack', 'whirlwind', 'cleave',
    'backstab', 'ambush', 'sneak_attack', 'assassinate', 'execute',
    'heal_burst', 'regen_aura', 'life_link', 'sacrifice', 'resurrection',
    'mana_burn', 'spell_reflect', 'magic_absorb', 'arcane_surge', 'mystic_barrier'
];

// 100 NOVOS OBJETOS INTERATIVOS
const newInteractiveObjects = [
    'spring_pad', 'ice_slide', 'fire_geyser', 'wind_current', 'water_fountain',
    'lava_pool', 'acid_pit', 'quicksand', 'tar_pit', 'honey_trap',
    'magnetic_field', 'electric_fence', 'force_field', 'energy_barrier', 'light_bridge',
    'dark_portal', 'warp_gate', 'teleport_pad', 'dimension_door', 'phase_gate',
    'gravity_lift', 'anti_gravity', 'heavy_zone', 'slow_field', 'speed_zone',
    'healing_circle', 'damage_zone', 'buff_aura', 'debuff_cloud', 'neutral_ground',
    'checkpoint_flag', 'save_crystal', 'respawn_anchor', 'soul_well', 'life_fountain',
    'mana_spring', 'stamina_pool', 'energy_node', 'power_core', 'essence_well',
    'treasure_chest', 'mimic_chest', 'locked_chest', 'cursed_chest', 'legendary_chest',
    'shop_portal', 'upgrade_station', 'forge_anvil', 'enchant_table', 'alchemy_lab',
    'training_dummy', 'target_practice', 'obstacle_course', 'parkour_section', 'boss_arena',
    'secret_passage', 'hidden_room', 'treasure_vault', 'ancient_ruins', 'mystical_shrine',
    'demon_altar', 'angel_statue', 'dragon_nest', 'phoenix_perch', 'titan_throne',
    'crystal_cave', 'mushroom_grove', 'flower_garden', 'bamboo_forest', 'cherry_blossom',
    'ice_palace', 'fire_temple', 'water_shrine', 'earth_sanctum', 'wind_tower',
    'light_cathedral', 'dark_crypt', 'void_nexus', 'time_chamber', 'space_station',
    'clockwork_mechanism', 'steam_engine', 'gear_system', 'piston_platform', 'conveyor_belt',
    'laser_grid', 'hologram_wall', 'energy_shield', 'plasma_barrier', 'quantum_field',
    'music_box', 'bell_tower', 'drum_circle', 'harp_strings', 'organ_pipes',
    'painting_portal', 'mirror_realm', 'book_gateway', 'scroll_teleport', 'rune_circle'
];

// 100 NOVOS INIMIGOS
const enemyVariants = [
    'slime_king', 'goblin_chief', 'orc_warlord', 'troll_berserker', 'ogre_brute',
    'skeleton_lord', 'zombie_horde', 'ghost_legion', 'wraith_shadow', 'banshee_scream',
    'vampire_count', 'werewolf_alpha', 'demon_prince', 'devil_duke', 'hellhound_pack',
    'dragon_whelp', 'drake_rider', 'wyvern_scout', 'basilisk_gaze', 'hydra_heads',
    'phoenix_flame', 'thunderbird_storm', 'roc_giant', 'griffin_noble', 'pegasus_divine',
    'unicorn_pure', 'nightmare_dark', 'chimera_beast', 'manticore_tail', 'sphinx_riddle',
    'golem_stone', 'elemental_fire', 'elemental_water', 'elemental_earth', 'elemental_air',
    'wisp_light', 'shade_dark', 'spirit_nature', 'phantom_void', 'specter_time',
    'lich_ancient', 'necromancer_dark', 'warlock_cursed', 'sorcerer_mad', 'wizard_evil',
    'knight_fallen', 'paladin_corrupted', 'crusader_zealot', 'templar_dark', 'guardian_twisted',
    'ninja_shadow', 'samurai_ronin', 'monk_corrupted', 'assassin_guild', 'thief_master',
    'pirate_captain', 'bandit_king', 'raider_chief', 'marauder_boss', 'brigand_leader',
    'robot_sentinel', 'android_soldier', 'cyborg_warrior', 'mech_pilot', 'drone_swarm',
    'alien_scout', 'xenomorph_hunter', 'predator_elite', 'invader_commander', 'colonist_mutant',
    'mutant_beast', 'aberration_horror', 'abomination_flesh', 'monstrosity_chaos', 'nightmare_spawn',
    'cultist_fanatic', 'zealot_mad', 'heretic_dark', 'apostate_fallen', 'blasphemer_cursed',
    'angel_fallen', 'seraph_corrupted', 'cherub_twisted', 'archangel_dark', 'deity_false',
    'titan_ancient', 'colossus_stone', 'behemoth_massive', 'leviathan_deep', 'kraken_tentacle',
    'serpent_world', 'worm_sand', 'centipede_giant', 'spider_queen', 'scorpion_emperor',
    'bee_queen', 'wasp_swarm', 'hornet_nest', 'ant_colony', 'termite_mound'
];

// 100 NOVOS EVENTOS ALEATÓRIOS
const randomEvents = [
    'meteor_rain', 'solar_eclipse', 'blood_moon', 'aurora_borealis', 'comet_passing',
    'earthquake_tremor', 'volcanic_eruption', 'tsunami_warning', 'tornado_outbreak', 'hurricane_force',
    'blizzard_storm', 'sandstorm_fury', 'thunderstorm_rage', 'hailstorm_ice', 'fog_dense',
    'mist_mystical', 'mirage_desert', 'rainbow_double', 'lightning_storm', 'acid_rain',
    'meteor_shower', 'star_fall', 'moon_crash', 'sun_flare', 'cosmic_radiation',
    'time_distortion', 'space_rift', 'dimension_tear', 'reality_glitch', 'quantum_flux',
    'gravity_reverse', 'physics_chaos', 'magic_surge', 'mana_storm', 'arcane_overflow',
    'holy_blessing', 'divine_intervention', 'angelic_descent', 'demonic_invasion', 'hellgate_open',
    'undead_rising', 'zombie_apocalypse', 'skeleton_army', 'ghost_haunting', 'spirit_awakening',
    'dragon_flight', 'phoenix_rebirth', 'titan_awakening', 'god_appearance', 'deity_wrath',
    'treasure_spawn', 'loot_explosion', 'coin_rain', 'gem_shower', 'gold_rush',
    'enemy_horde', 'boss_invasion', 'mini_boss_swarm', 'elite_squad', 'champion_duel',
    'merchant_visit', 'trader_caravan', 'shop_discount', 'sale_event', 'free_upgrade',
    'double_xp', 'triple_coins', 'mega_drop', 'rare_spawn', 'legendary_encounter',
    'secret_reveal', 'hidden_path', 'treasure_map', 'ancient_relic', 'mystical_artifact',
    'curse_affliction', 'blessing_buff', 'hex_debuff', 'charm_effect', 'enchantment_aura',
    'poison_spread', 'disease_outbreak', 'plague_pandemic', 'infection_zombie', 'corruption_void',
    'purification_wave', 'cleansing_light', 'healing_rain', 'restoration_aura', 'revival_miracle',
    'speed_boost_global', 'slow_motion_world', 'freeze_time', 'fast_forward', 'rewind_time',
    'low_gravity_planet', 'high_gravity_crush', 'zero_gravity_space', 'reverse_gravity_flip', 'random_gravity_chaos'
];

// 100 NOVOS ITENS COLECIONÁVEIS
const collectibleItems = [
    'ruby_red', 'sapphire_blue', 'emerald_green', 'diamond_white', 'amethyst_purple',
    'topaz_yellow', 'opal_rainbow', 'pearl_white', 'jade_green', 'onyx_black',
    'crystal_clear', 'obsidian_dark', 'quartz_pink', 'amber_gold', 'turquoise_cyan',
    'coin_copper', 'coin_silver', 'coin_gold', 'coin_platinum', 'coin_diamond',
    'key_bronze', 'key_silver', 'key_gold', 'key_master', 'key_skeleton',
    'scroll_ancient', 'tome_forbidden', 'book_spell', 'grimoire_dark', 'codex_holy',
    'potion_health', 'potion_mana', 'potion_stamina', 'potion_strength', 'potion_speed',
    'elixir_life', 'elixir_mana', 'elixir_power', 'elixir_wisdom', 'elixir_luck',
    'herb_healing', 'herb_poison', 'herb_magic', 'herb_rare', 'herb_legendary',
    'ore_iron', 'ore_copper', 'ore_silver', 'ore_gold', 'ore_mithril',
    'ore_adamantite', 'ore_orichalcum', 'ore_meteorite', 'ore_stardust', 'ore_voidstone',
    'wood_oak', 'wood_pine', 'wood_birch', 'wood_mahogany', 'wood_ebony',
    'leather_normal', 'leather_tough', 'leather_dragon', 'leather_demon', 'leather_angel',
    'cloth_linen', 'cloth_silk', 'cloth_wool', 'cloth_cotton', 'cloth_magical',
    'feather_bird', 'feather_phoenix', 'feather_angel', 'feather_demon', 'feather_dragon',
    'scale_fish', 'scale_dragon', 'scale_serpent', 'scale_basilisk', 'scale_hydra',
    'bone_normal', 'bone_dragon', 'bone_demon', 'bone_ancient', 'bone_cursed',
    'tooth_wolf', 'tooth_shark', 'tooth_dragon', 'tooth_demon', 'tooth_vampire',
    'claw_bear', 'claw_tiger', 'claw_dragon', 'claw_demon', 'claw_griffin',
    'horn_unicorn', 'horn_demon', 'horn_dragon', 'horn_minotaur', 'horn_rhino'
];

// 100 NOVOS BIOMAS/AMBIENTES
const biomeTypes = [
    'forest_enchanted', 'jungle_wild', 'swamp_murky', 'marsh_foggy', 'bog_cursed',
    'desert_scorching', 'dunes_shifting', 'oasis_hidden', 'badlands_barren', 'wasteland_nuclear',
    'tundra_frozen', 'glacier_ancient', 'iceberg_floating', 'snowfield_endless', 'blizzard_eternal',
    'volcano_active', 'lava_fields', 'magma_chamber', 'inferno_pit', 'hellscape_burning',
    'ocean_deep', 'reef_coral', 'trench_abyssal', 'kelp_forest', 'shipwreck_graveyard',
    'mountain_peak', 'cliff_sheer', 'canyon_grand', 'valley_hidden', 'plateau_high',
    'cave_dark', 'cavern_crystal', 'grotto_underwater', 'mine_abandoned', 'dungeon_ancient',
    'ruins_ancient', 'temple_lost', 'pyramid_cursed', 'tomb_pharaoh', 'crypt_vampire',
    'castle_haunted', 'fortress_dark', 'tower_wizard', 'palace_royal', 'mansion_abandoned',
    'city_cyberpunk', 'metropolis_neon', 'slums_dystopian', 'factory_industrial', 'laboratory_secret',
    'space_station', 'asteroid_field', 'nebula_colorful', 'black_hole_edge', 'wormhole_portal',
    'dimension_void', 'realm_shadow', 'plane_ethereal', 'world_mirror', 'universe_parallel',
    'heaven_celestial', 'hell_infernal', 'purgatory_limbo', 'abyss_endless', 'void_empty',
    'garden_zen', 'grove_sacred', 'meadow_peaceful', 'field_flower', 'orchard_fruit',
    'beach_tropical', 'island_paradise', 'atoll_coral', 'lagoon_blue', 'bay_hidden',
    'river_flowing', 'waterfall_majestic', 'lake_serene', 'pond_koi', 'stream_babbling',
    'bridge_ancient', 'road_forgotten', 'path_hidden', 'trail_mountain', 'highway_abandoned',
    'village_peaceful', 'town_bustling', 'city_grand', 'capital_royal', 'metropolis_mega',
    'farm_pastoral', 'ranch_wild', 'plantation_vast', 'vineyard_rolling', 'brewery_dwarven',
    'market_bazaar', 'shop_magic', 'store_weapon', 'tavern_rowdy', 'inn_cozy'
];

// 100 NOVOS MODIFICADORES DE FASE
const phaseModifiers = [
    'speed_run', 'no_damage', 'one_hit_kill', 'infinite_ammo', 'no_jumping',
    'low_gravity', 'high_gravity', 'reverse_gravity', 'random_gravity', 'no_gravity',
    'double_enemies', 'triple_enemies', 'boss_rush', 'mini_boss_swarm', 'elite_only',
    'no_coins', 'double_coins', 'triple_coins', 'mega_coins', 'coin_magnet',
    'no_powerups', 'all_powerups', 'random_powerups', 'legendary_only', 'cursed_items',
    'time_limit', 'move_limit', 'jump_limit', 'shot_limit', 'skill_limit',
    'darkness_mode', 'fog_war', 'mirror_world', 'upside_down', 'backwards_level',
    'ice_physics', 'slippery_floor', 'sticky_ground', 'bouncy_platforms', 'moving_platforms',
    'disappearing_platforms', 'crumbling_platforms', 'spike_platforms', 'lava_rising', 'water_flooding',
    'wind_strong', 'storm_raging', 'earthquake_constant', 'meteor_shower', 'lightning_strikes',
    'poison_air', 'toxic_gas', 'radiation_zone', 'curse_field', 'blessing_aura',
    'double_size', 'half_size', 'giant_mode', 'tiny_mode', 'random_size',
    'slow_motion', 'fast_forward', 'time_freeze', 'time_reverse', 'time_loop',
    'permadeath', 'hardcore', 'ironman', 'pacifist', 'genocide',
    'stealth_mode', 'loud_mode', 'chaos_mode', 'order_mode', 'random_mode',
    'solo_mode', 'duo_mode', 'squad_mode', 'army_mode', 'war_mode',
    'puzzle_mode', 'platformer_mode', 'shooter_mode', 'rpg_mode', 'strategy_mode',
    'survival_mode', 'wave_defense', 'tower_defense', 'base_building', 'resource_gathering',
    'crafting_mode', 'trading_mode', 'economy_mode', 'politics_mode', 'diplomacy_mode',
    'exploration_mode', 'discovery_mode', 'adventure_mode', 'quest_mode', 'story_mode'
];

// 100 NOVOS ACHIEVEMENTS/CONQUISTAS
const achievementsList = [
    'first_blood', 'double_kill', 'triple_kill', 'mega_kill', 'ultra_kill',
    'rampage', 'unstoppable', 'godlike', 'legendary', 'immortal',
    'speed_demon', 'slow_poke', 'pacifist_run', 'genocide_route', 'neutral_path',
    'no_damage_run', 'one_hp_victory', 'flawless_victory', 'perfect_score', 'max_combo',
    'coin_collector', 'treasure_hunter', 'hoarder', 'minimalist', 'ascetic',
    'all_powerups', 'all_characters', 'all_weapons', 'all_items', 'all_achievements',
    'world_1_complete', 'world_5_complete', 'world_10_complete', 'world_20_complete', 'all_worlds',
    'boss_slayer', 'mini_boss_hunter', 'elite_killer', 'champion_defeater', 'god_slayer',
    'jump_master', 'dash_expert', 'shoot_pro', 'skill_virtuoso', 'combo_king',
    'explorer', 'discoverer', 'adventurer', 'pioneer', 'trailblazer',
    'survivor', 'veteran', 'elite', 'master', 'grandmaster',
    'bronze_rank', 'silver_rank', 'gold_rank', 'platinum_rank', 'diamond_rank',
    'speed_run_1min', 'speed_run_30sec', 'speed_run_10sec', 'speed_run_5sec', 'speed_run_instant',
    'no_jump_run', 'no_shoot_run', 'no_skill_run', 'no_dash_run', 'no_move_run',
    'backwards_run', 'blindfolded_run', 'one_hand_run', 'no_hands_run', 'voice_control',
    'first_death', 'die_100_times', 'die_1000_times', 'die_10000_times', 'immortal_soul',
    'rich_player', 'poor_player', 'balanced_player', 'lucky_player', 'unlucky_player',
    'social_butterfly', 'lone_wolf', 'team_player', 'leader', 'follower',
    'creative_mind', 'strategic_thinker', 'tactical_genius', 'master_planner', 'improviser',
    'completionist', 'perfectionist', 'casual_player', 'hardcore_gamer', 'speedrunner'
];

// 100 NOVOS EFEITOS VISUAIS
const newVisualEffects = [
    'particle_explosion', 'particle_spiral', 'particle_wave', 'particle_burst', 'particle_trail',
    'glow_pulse', 'glow_fade', 'glow_flash', 'glow_shimmer', 'glow_sparkle',
    'shake_screen', 'shake_object', 'shake_camera', 'shake_world', 'shake_reality',
    'blur_motion', 'blur_radial', 'blur_zoom', 'blur_gaussian', 'blur_directional',
    'distortion_wave', 'distortion_ripple', 'distortion_twist', 'distortion_warp', 'distortion_glitch',
    'color_shift', 'color_invert', 'color_grayscale', 'color_sepia', 'color_rainbow',
    'light_ray', 'light_beam', 'light_flash', 'light_glow', 'light_aura',
    'shadow_cast', 'shadow_fade', 'shadow_grow', 'shadow_shrink', 'shadow_dance',
    'fire_flame', 'fire_ember', 'fire_spark', 'fire_explosion', 'fire_trail',
    'ice_crystal', 'ice_shard', 'ice_freeze', 'ice_shatter', 'ice_mist',
    'water_splash', 'water_ripple', 'water_wave', 'water_bubble', 'water_steam',
    'earth_rock', 'earth_dust', 'earth_crack', 'earth_quake', 'earth_debris',
    'wind_gust', 'wind_swirl', 'wind_tornado', 'wind_breeze', 'wind_storm',
    'lightning_bolt', 'lightning_arc', 'lightning_chain', 'lightning_strike', 'lightning_field',
    'magic_circle', 'magic_rune', 'magic_sigil', 'magic_glyph', 'magic_symbol',
    'holy_light', 'holy_beam', 'holy_aura', 'holy_blessing', 'holy_miracle',
    'dark_shadow', 'dark_void', 'dark_curse', 'dark_corruption', 'dark_abyss',
    'void_portal', 'void_rift', 'void_tear', 'void_hole', 'void_collapse',
    'time_slow', 'time_stop', 'time_reverse', 'time_fast', 'time_loop',
    'space_warp', 'space_fold', 'space_tear', 'space_rift', 'space_collapse'
];

// 100 NOVOS SONS/MÚSICA (referências)
const newSoundEffects = [
    'sfx_jump', 'sfx_land', 'sfx_dash', 'sfx_shoot', 'sfx_hit',
    'sfx_kill', 'sfx_death', 'sfx_coin', 'sfx_powerup', 'sfx_levelup',
    'sfx_explosion', 'sfx_laser', 'sfx_sword', 'sfx_magic', 'sfx_heal',
    'sfx_damage', 'sfx_block', 'sfx_parry', 'sfx_dodge', 'sfx_critical',
    'sfx_fire', 'sfx_ice', 'sfx_lightning', 'sfx_earth', 'sfx_wind',
    'sfx_water', 'sfx_light', 'sfx_dark', 'sfx_void', 'sfx_time',
    'sfx_portal', 'sfx_teleport', 'sfx_warp', 'sfx_phase', 'sfx_dimension',
    'sfx_roar', 'sfx_growl', 'sfx_screech', 'sfx_howl', 'sfx_cry',
    'sfx_laugh', 'sfx_taunt', 'sfx_cheer', 'sfx_victory', 'sfx_defeat',
    'music_menu', 'music_world1', 'music_world2', 'music_world3', 'music_world4',
    'music_boss', 'music_miniboss', 'music_elite', 'music_champion', 'music_final',
    'music_peaceful', 'music_tense', 'music_action', 'music_epic', 'music_dramatic',
    'music_happy', 'music_sad', 'music_angry', 'music_calm', 'music_chaotic',
    'music_mysterious', 'music_spooky', 'music_heroic', 'music_villainous', 'music_neutral',
    'music_fast', 'music_slow', 'music_intense', 'music_relaxed', 'music_energetic',
    'music_ambient', 'music_orchestral', 'music_electronic', 'music_rock', 'music_jazz',
    'music_classical', 'music_folk', 'music_tribal', 'music_futuristic', 'music_retro',
    'music_8bit', 'music_16bit', 'music_modern', 'music_ancient', 'music_timeless',
    'music_victory', 'music_defeat', 'music_credits', 'music_secret', 'music_bonus',
    'music_shop', 'music_upgrade', 'music_forge', 'music_tavern', 'music_dungeon'
];

// 80 NOVOS MODIFICADORES DE DIFICULDADE
const difficultyModifiers = [
    'enemy_hp_x2', 'enemy_hp_x3', 'enemy_hp_x5', 'enemy_hp_x10', 'enemy_hp_infinite',
    'enemy_damage_x2', 'enemy_damage_x3', 'enemy_damage_x5', 'enemy_damage_instant_kill', 'enemy_damage_percentage',
    'enemy_speed_x2', 'enemy_speed_x3', 'enemy_speed_sonic', 'enemy_speed_teleport', 'enemy_speed_omnipresent',
    'player_hp_half', 'player_hp_one', 'player_hp_percentage', 'player_hp_drain', 'player_hp_fragile',
    'player_damage_half', 'player_damage_quarter', 'player_damage_minimal', 'player_damage_none', 'player_damage_heal_enemy',
    'player_speed_half', 'player_speed_quarter', 'player_speed_crawl', 'player_speed_frozen', 'player_speed_backwards',
    'no_checkpoints', 'no_saves', 'no_continues', 'no_retries', 'permadeath_account',
    'time_pressure', 'move_pressure', 'resource_pressure', 'enemy_pressure', 'boss_pressure',
    'random_chaos', 'pure_rng', 'luck_based', 'skill_based', 'knowledge_based',
    'memory_test', 'reflex_test', 'strategy_test', 'endurance_test', 'patience_test',
    'blind_mode', 'deaf_mode', 'mute_mode', 'colorblind_mode', 'inverted_controls',
    'delayed_input', 'random_input', 'reversed_input', 'scrambled_input', 'no_input',
    'auto_scroll', 'forced_movement', 'limited_vision', 'fog_of_war', 'darkness_total',
    'one_life_only', 'three_lives_max', 'lives_limited', 'lives_shared', 'lives_stolen',
    'ammo_limited', 'ammo_scarce', 'ammo_none', 'ammo_expensive', 'ammo_cursed',
    'powerups_disabled', 'powerups_cursed', 'powerups_random', 'powerups_temporary', 'powerups_permanent'
];

// Variáveis para rastrear implementações ativas
let activeEvents = [];
let activeModifiers = [];
let activeBiome = 'normal';
let collectedItems = {};
let unlockedAchievements = [];

// --- INPUTS ---
window.addEventListener("keydown", e => {
    keys[e.key] = true;
    
    // ===== SAIR DA CIDADE =====
    if(inCity && (e.key === "Escape" || e.key === "p" || e.key === "P")) {
        exitCity();
        return;
    }
    
    if((e.key === "p" || e.key === "P" || e.key === "Escape")) {
        if(gameState === "PLAYING") togglePause();
        else if (gameState === "EDITOR") selectedObj = null;
    }
    if(gameState === "EDITOR" && (e.key === "Delete" || e.key === "Backspace")) deleteSelected();

    if(gameState === "PLAYING" && !isPaused && player.trappedTimer <= 0){
        if((e.key==="ArrowUp" || e.key===" ")) {
            if(player.jumps < player.maxJumps) performJump();
            else player.jumpBuffer = 10;
        }
        if(e.key==="Shift" && skills.dash) performDash();
        if(e.key.toLowerCase() === "f") shoot();
        if(e.key.toLowerCase() === "e") activateSkill();
        
        // CHEATS (GOD MODE EXTRAS / "1000 THINGS")
        if(e.key === "m" || e.key === "M") { coinsTotal += 1000; addFloatingText(player.x, player.y-50, "+$1000", "#ff0"); }
        if(e.key === "h" || e.key === "H") { 
            // Toggle imortalidade
            player.invincible = !player.invincible;
            if(player.invincible) {
                addFloatingText(player.x, player.y-50, "IMORTAL ON!", "#0ff");
                spawnParticles(player.x, player.y, 30, "#0ff");
            } else {
                addFloatingText(player.x, player.y-50, "IMORTAL OFF", "#f00");
                spawnParticles(player.x, player.y, 20, "#f00");
            }
        }
        if(e.key === "k" || e.key === "K") { enemies.forEach(en => { en.hp = 0; spawnParticles(en.x, en.y, 10, "#f00"); }); addFloatingText(player.x, player.y-50, "NUKE!", "#f00"); screenShake=20; }
    }
});
window.addEventListener("keyup", e => keys[e.key] = false);

// ===== UPDATE 18.0: RASTREAR POSIÇÃO DO MOUSE PARA ARMAS =====
canvas.addEventListener("mousemove", e => {
    const rect = canvas.getBoundingClientRect();
    mouseX = (e.clientX - rect.left) * (canvas.width / rect.width) + cameraX;
    mouseY = (e.clientY - rect.top) * (canvas.height / rect.height);
    
    // Editor
    if(gameState !== "EDITOR") return;
    if(isDragging) { cameraX -= (e.clientX - lastMouseX); lastMouseX = e.clientX; }
});

// MOUSE EDITOR
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener("mousedown", e => {
    if(gameState !== "EDITOR") return;
    if(e.button === 2 || e.button === 1) { isDragging = true; lastMouseX = e.clientX; canvas.style.cursor = "grabbing"; }
    else if (e.button === 0) handleEditorClick(e);
});
window.addEventListener("mouseup", () => { isDragging = false; if(gameState==="EDITOR") canvas.style.cursor = "crosshair"; });

// --- LOOP ---
function stopLoop() { if(gameLoopId) { cancelAnimationFrame(gameLoopId); gameLoopId = null; } }
function startLoop() { stopLoop(); loop(); }

function loop() {
    try {
        if(gameState === "PLAYING") {
            if(!isPaused) update();
            draw();
        } else if (gameState === "EDITOR") {
            if(keys["ArrowRight"]) cameraX += 20;
            if(keys["ArrowLeft"]) cameraX -= 20;
            draw();
            drawEditorOverlay();
        }
        gameLoopId = requestAnimationFrame(loop);
    } catch (e) {
        console.error("Game Loop Error:", e);
        // Previne crash total silencioso
    }
}

// --- LÓGICA DO JOGO ---
function setDifficulty(mode) {
    difficultyMode = mode;
    document.getElementById("ui-mode").innerText = mode;
    if(mode==="GOD") document.getElementById("ui-mode").style.color = "#a0f";
    else document.getElementById("ui-mode").style.color = mode === "HARDCORE" ? "#f00" : "#aaa";
}

function shoot() {
    // ===== UPDATE 18.0: USAR SISTEMA DE ARMAS =====
    if(typeof shootWeapon === 'function') {
        shootWeapon();
        return;
    }
    
    // Fallback para sistema antigo
    let type = 'normal';
    let speed = 12;
    let life = 50;
    
    if(selectedCharacter === 'freezer') type = 'ice';
    if(selectedCharacter === 'pyro') type = 'fire';
    if(selectedCharacter === 'sniper') { type = 'sniper'; speed = 20; life = 100; }
    
    bullets.push({x:player.x+15, y:player.y+10, w:8, h:4, dx:player.facing*speed, fromPlayer:true, life:life, type:type});
}

function spawnParticles(x, y, count, color) {
    // Otimização mobile: reduz quantidade de partículas
    const adjustedCount = isMobileDevice ? Math.ceil(count / 3) : count;
    // Limita total de partículas
    if(particles.length >= particleLimit) return;
    const maxToAdd = Math.min(adjustedCount, particleLimit - particles.length);
    for(let i=0; i<maxToAdd; i++) particles.push({x:x, y:y, dx:(Math.random()-0.5)*8, dy:(Math.random()-0.5)*8, life:20+Math.random()*20, color:color});
}

function addFloatingText(x, y, text, color) {
    floatingTexts.push({x:x, y:y, text:text, color:color, life:60, dy:-1});
}

function activateSkill() {
    if(player.skillCooldown > 0) return;
    if(navigator.vibrate) navigator.vibrate(30);
    
    let c = selectedCharacter;
    let used = true;
    
    if(c === 'ghost') { player.skillActive = 120; player.skillCooldown = 600; } 
    else if(c === 'bomber') { hazards.push({type:'mine', x:player.x, y:player.y, w:20, h:20, active:true}); player.skillCooldown = 300; }
    else if(c === 'newton') { gravity *= -1; player.skillCooldown = 60; }
    else if(c === 'tracer') { player.dx = player.facing * 25; player.invincible = true; player.skillActive = 10; player.skillCooldown = 180; }
    else if(c === 'paladin') { player.hasShield = true; player.skillCooldown = 600; }
    else if(c === 'necro') { minions.push({x:player.x, y:player.y, w:20, h:20, dx:player.facing*2, hp:3}); player.skillCooldown = 600; }
    else if(c === 'chrono') { player.skillActive = 180; player.skillCooldown = 900; }
    else if(c === 'cupid') { player.skillActive = 180; player.skillCooldown = 600; }
    else used = false;
    
    if(used) {
        addFloatingText(player.x, player.y, "SKILL!", "#fff");
        let btn = document.getElementById("btnSkill");
        if(btn) { btn.style.opacity = 0.5; setTimeout(()=>btn.style.opacity=1, player.skillCooldown * 16); }
    }
}

function update() {
    frameCount++;
    
    // ===== SISTEMA DE CIDADE =====
    if(inCity) {
        checkNPCInteraction();
        return; // Não processar lógica de jogo normal na cidade
    }
    
    // ===== CASA DO JOGADOR =====
    if(currentBuilding === "playerHouse") {
        // Teclas para interagir na casa
        if(keys["f"] || keys["F"]) {
            buyFurniture();
            keys["f"] = false;
            keys["F"] = false;
        }
        if(keys["r"] || keys["R"]) {
            restInBed();
            keys["r"] = false;
            keys["R"] = false;
        }
        if(keys["Escape"]) {
            currentBuilding = null;
            inCity = true;
            keys["Escape"] = false;
        }
        return; // Não processar lógica de jogo normal na casa
    }
    
    // ===== UPDATE 18.0: SISTEMA DE ARMAS =====
    if(typeof updateWeaponBullets === 'function') {
        updateWeaponBullets();
    }
    
    // ===== VERIFICAR BUFF DE DESCANSO =====
    if(playerHouse.wellRestedBuff && Date.now() >= playerHouse.wellRestedExpiry) {
        playerHouse.wellRestedBuff = false;
        player.maxLife = Math.floor(player.maxLife / 1.1);
        savePlayerHouse();
        addFloatingText(player.x, player.y - 50, "Buff expirou", "#aaa");
    }
    
    // ===== VERIFICAR PAREDES FALSAS E PORTAIS =====
    if(!inCity && currentBuilding === null) {
        checkFakeWallCollision();
        checkPortalCollision();
    }
    
    // ===== VERIFICAR CONQUISTAS A CADA FRAME =====
    if(frameCount % 60 === 0) checkAchievements();
    
    // ===== LÓGICA DOS MODOS ESPECIAIS =====
    if(roguelikeMode) updateRoguelikeMode();
    if(towerDefenseMode) updateTowerDefenseMode();
    if(puzzleMode) updatePuzzleMode();
    if(raceMode) updateRaceMode();
    
    // --- SISTEMA DE EVENTOS ALEATÓRIOS ---
    if(frameCount % 1800 === 0 && currentEvent === "none") {
        let r = Math.random();
        if(r < 0.12) { 
            currentEvent = "electric_storm"; 
            eventTimer = 600; 
            addFloatingText(player.x, player.y, "TEMPESTADE ELÉTRICA!", "#ff0"); 
            screenShake = 10;
        }
        else if(r < 0.24) { 
            currentEvent = "slippery_rain"; 
            eventTimer = 600; 
            addFloatingText(player.x, player.y, "CHUVA ESCORREGADIA!", "#08f"); 
        }
        else if(r < 0.36) { 
            currentEvent = "fog"; 
            eventTimer = 600; 
            addFloatingText(player.x, player.y, "NEBLINA DENSA!", "#aaa"); 
        }
        else if(r < 0.48) { 
            currentEvent = "meteor_shower"; 
            eventTimer = 600; 
            addFloatingText(player.x, player.y, "CHUVA DE METEOROS!", "#f80"); 
            screenShake = 15;
        }
        else if(r < 0.53) { 
            currentEvent = "eclipse"; 
            eventTimer = 600; 
            addFloatingText(player.x, player.y, "ECLIPSE!", "#505"); 
        }
        else if(r < 0.56) { 
            currentEvent = "low_gravity"; 
            eventTimer = 600; 
            gravity = 0.2; 
            addFloatingText(player.x, player.y, "GRAVIDADE BAIXA!", "#0ff"); 
        }
        else if(r < 0.57) { 
            currentEvent = "inverted_world"; 
            eventTimer = 600; 
            addFloatingText(player.x, player.y, "MUNDO INVERTIDO!", "#f0f"); 
        }
    }
    
    // Lógica dos eventos
    if(currentEvent !== "none") {
        eventTimer--;
        
        // ⚡ TEMPESTADE ELÉTRICA
        if(currentEvent === "electric_storm") {
            // Raios aleatórios
            if(frameCount % 60 === 0) {
                const lightningX = cameraX + Math.random() * canvas.width;
                const lightningY = 0;
                
                // Criar raio visual
                if(!window.lightningBolts) window.lightningBolts = [];
                window.lightningBolts.push({
                    x: lightningX,
                    y: lightningY,
                    life: 10,
                    width: 3 + Math.random() * 5
                });
                
                // Dano se acertar o jogador
                if(Math.abs(player.x - lightningX) < 50) {
                    takeDamage();
                    addFloatingText(player.x, player.y, "RAIO!", "#ff0");
                    screenShake = 8;
                }
                
                // Dano em inimigos próximos
                enemies.forEach(e => {
                    if(Math.abs(e.x - lightningX) < 50) {
                        e.hp -= 2;
                        addFloatingText(e.x, e.y, "-2", "#ff0");
                    }
                });
            }
        }
        
        // 🌧️ CHUVA ESCORREGADIA
        if(currentEvent === "slippery_rain") {
            // Reduzir fricção do jogador
            if(player.dx !== 0) {
                player.dx *= 0.95; // Menos fricção = mais escorregadio
            }
            
            // Efeito visual de chuva mais intensa
            if(frameCount % 2 === 0) {
                spawnParticles(
                    cameraX + Math.random() * canvas.width, 
                    Math.random() * 100, 
                    1, 
                    "#08f"
                );
            }
        }
        
        // 🌫️ NEBLINA
        if(currentEvent === "fog") {
            // A neblina será renderizada na função draw()
            // Aqui apenas mantemos o evento ativo
        }
        
        // ☄️ CHUVA DE METEOROS
        if(currentEvent === "meteor_shower") {
            // Spawnar meteoros aleatórios
            if(frameCount % 30 === 0) {
                const meteorX = cameraX + Math.random() * canvas.width;
                const meteorY = -50;
                
                if(!window.meteors) window.meteors = [];
                window.meteors.push({
                    x: meteorX,
                    y: meteorY,
                    dx: (Math.random() - 0.5) * 4,
                    dy: 8 + Math.random() * 4,
                    size: 15 + Math.random() * 15,
                    rotation: Math.random() * Math.PI * 2,
                    rotationSpeed: (Math.random() - 0.5) * 0.3,
                    life: 200
                });
            }
            
            // Atualizar meteoros
            if(window.meteors) {
                window.meteors.forEach((meteor, index) => {
                    meteor.x += meteor.dx;
                    meteor.y += meteor.dy;
                    meteor.rotation += meteor.rotationSpeed;
                    meteor.life--;
                    
                    // Colisão com jogador
                    if(rectIntersect(
                        meteor.x - meteor.size/2, meteor.y - meteor.size/2, meteor.size, meteor.size,
                        player.x, player.y, player.w, player.h
                    )) {
                        takeDamage();
                        addFloatingText(player.x, player.y, "METEORO!", "#f80");
                        screenShake = 10;
                        
                        // Criar explosão
                        explosions.push({x: meteor.x, y: meteor.y, r: 40, timer: 10});
                        window.meteors.splice(index, 1);
                    }
                    
                    // Colisão com chão ou sair da tela
                    if(meteor.y > canvas.height || meteor.life <= 0) {
                        // Criar explosão
                        explosions.push({x: meteor.x, y: meteor.y, r: 30, timer: 8});
                        window.meteors.splice(index, 1);
                    }
                    
                    // Dano em inimigos
                    enemies.forEach((e, eIndex) => {
                        if(rectIntersect(
                            meteor.x - meteor.size/2, meteor.y - meteor.size/2, meteor.size, meteor.size,
                            e.x, e.y, e.w, e.h
                        )) {
                            e.hp -= 5;
                            addFloatingText(e.x, e.y, "-5", "#f80");
                            if(e.hp <= 0) {
                                enemies.splice(eIndex, 1);
                                coinsTotal += 5;
                            }
                            window.meteors.splice(index, 1);
                        }
                    });
                });
            }
        }
        
        // Finalizar eventos
        if(eventTimer <= 0) {
            if(currentEvent === "low_gravity") gravity = 0.6;
            if(currentEvent === "electric_storm" && window.lightningBolts) window.lightningBolts = [];
            if(currentEvent === "meteor_shower" && window.meteors) window.meteors = [];
            currentEvent = "none";
        }
    }

    // --- STATS DA FASE ---
    phaseStats.time++;

    // Character Logic
    if(player.skillCooldown > 0) player.skillCooldown--;
    if(player.skillActive > 0) player.skillActive--;

    // Passives
    if(selectedCharacter === 'healer' && frameCount % 600 === 0 && player.life < player.maxLife) {
        player.life++;
        addFloatingText(player.x, player.y, "+1 HP", "#0f0");
    }
    if(selectedCharacter === 'hulk' && player.life <= player.maxLife/2) player.speedBoost = 2;

    // Active Skill Effects
    if(selectedCharacter === 'ghost') {
        player.invincible = (player.skillActive > 0);
    }
    if(selectedCharacter === 'chrono') gameSpeed = (player.skillActive > 0) ? 0.5 : 1;

    if(screenShake > 0) screenShake *= 0.9;
    if(player.comboTimer > 0) player.comboTimer--;
    else player.combo = 0;
    
    // GLOBAL LASER
    if(mapLaser) {
        mapLaser.timer++;
        if(mapLaser.state === 'warning' && mapLaser.timer > 90) { 
            mapLaser.state = 'firing';
            mapLaser.timer = 0;
            mapLaser.life = 60; 
            screenShake = 10;
        } else if (mapLaser.state === 'firing') {
            if(mapLaser.timer > mapLaser.life) {
                mapLaser = null;
            } else if (mapLaser.timer < mapLaser.life - 10) { 
                let lx = mapLaser.x;
                if(rectIntersect(lx-2, 0, 4, canvas.height, player.x, player.y, player.w, player.h)) takeDamage();
            }
        }
    } else {
        let world = Math.floor((currentPhase-1)/10) + 1;
        let baseChance = 0.006;
        if(world >= 4 && !isCustomLevel && Math.random() < baseChance) {
            mapLaser = { x: cameraX + canvas.width + 200, timer:0, state:'warning' };
        }
    }

    // DRAGON
    if(dragon) {
        dragon.x += dragon.dx;
        dragon.y = dragon.startY + Math.sin(frameCount * 0.05) * 100; 
        dragon.timer++;
        if(dragon.timer % 60 === 0) {
            bullets.push({x:dragon.x, y:dragon.y+40, w:40, h:20, dx:-10, dy:0, fromPlayer:false, life:60, type:'dragon_fire'});
        }

        if(collide(player, dragon)) takeDamage();

        if(dragon.x < cameraX - 500) dragon = null;
    } else {
        let world = Math.floor((currentPhase-1)/10) + 1;
        // Dragon só aparece no Mundo 5+
        let dChance = 0.003;
        if(world >= 5 && !isCustomLevel && Math.random() < dChance && !dragon) {
            dragon = { x: cameraX + canvas.width + 100, y: 50 + Math.random()*300, dx: -(4 + Math.random()*3), startY: 200, timer:0, w: 120, h: 60 };
        }
    }

    // PLAYER
    if(player.trappedTimer > 0) {
        player.trappedTimer--;
        player.dx = 0; player.dy = 0; player.canMove = false;
        document.getElementById("status-effect").classList.remove("hidden");
    } else {
        player.canMove = true;
        document.getElementById("status-effect").classList.add("hidden");
        
        if(player.dashTimer > 0) { 
            player.dashTimer--; 
            player.dy = 0;
            dashActive = true; // Manter dash ativo
        }
        else {
            dashActive = false; // Desativar dash quando terminar
            let charSpeed = characters[selectedCharacter] ? characters[selectedCharacter].speed : 1;
            let baseSpeed = (difficultyMode === "HARDCORE" || difficultyMode === "GOD" ? 7 : 5) * charSpeed;
            let speed = (baseSpeed + player.speedBoost) * (skills.speedBoost ? 1.2 : 1.0) * (player.mobileSpeed || 1);
            
            // Speed boost from relics shouldn't decay. Only temporary boosts.
            // Let's assume boosts > (relics.speed * 0.2) are temporary.
            let permBoost = (relics.speed * 0.2) || 0;
            if(player.speedBoost > permBoost) player.speedBoost -= 0.05; 
            else if(player.speedBoost < permBoost) player.speedBoost += 0.05;
            if(Math.abs(player.speedBoost - permBoost) < 0.05) player.speedBoost = permBoost;

            if(keys["ArrowLeft"]) { player.dx = -speed; player.facing = -1; }
            else if(keys["ArrowRight"]) { player.dx = speed; player.facing = 1; }
            else player.dx *= 0.8;
            
            let onGeyser = false;
            geysers.forEach(g => {
                if(rectIntersect(player.x, player.y, player.w, player.h, g.x, g.y, g.w, g.h)) {
                    player.dy -= 1.5; 
                    if(player.dy < -10) player.dy = -10;
                    player.jumps = 0;
                    onGeyser = true;
                    if(frameCount%5===0) spawnParticles(g.x+Math.random()*g.w, g.y+g.h, 1, "#adf");
                }
            });

            let onLadder = false;
            ladders.forEach(l => {
                if(rectIntersect(player.x, player.y, player.w, player.h, l.x, l.y, l.w, l.h)) {
                     if(keys["ArrowUp"] || keys["ArrowDown"] || keys["w"] || keys["s"]) {
                         onLadder = true;
                         player.dx = 0;
                         player.dy = 0;
                         if(keys["ArrowUp"] || keys["w"]) player.y -= 4;
                         if(keys["ArrowDown"] || keys["s"]) player.y += 4;
                         player.jumps = 0;
                     }
                }
            });

            if(!onGeyser && !onLadder) {
                if(difficultyMode === "GOD") {
                     // GOD MODE FLIGHT
                     if(keys["ArrowUp"] || keys[" "]) player.dy = -5;
                     else if(keys["ArrowDown"]) player.dy = 5;
            else player.dy *= 0.9;
        } else {
            if((skills.float || selectedCharacter === 'mage' || (selectedCharacter === 'cupid' && player.skillActive > 0)) && (keys["ArrowUp"] || keys[" "]) && player.dy > 0) player.dy = 1.5;
            else player.dy += gravity;
        }
    }
        }
        if(player.dashCooldown > 0) player.dashCooldown--;
        
        // ===== UPDATE 16.0: MECÂNICAS DE GAMEPLAY =====
        
        // 1. DASH SYSTEM
        if(dashCooldown > 0) dashCooldown--;
        if((keys['Shift'] || keys['shift']) && dashCooldown === 0) {
            player.dx = (player.facing || 1) * dashSpeed;
            dashCooldown = 60;
            spawnParticles(player.x, player.y, 20, '#0ff');
            addFloatingText(player.x, player.y, 'DASH!', '#0ff');
        }
        
        // 2. SLIDE
        if((keys['Control'] || keys['c'] || keys['C']) && player.onGround && !isSliding) {
            isSliding = true;
            player.h = 15;
            player.dx = (player.facing || 1) * 10;
            setTimeout(() => { isSliding = false; player.h = 30; }, 500);
        }
        
        // 3. GROUND POUND
        if((keys['s'] || keys['S']) && !player.onGround && !isGroundPounding) {
            isGroundPounding = true;
            player.dy = 20;
        }
        if(isGroundPounding && player.onGround) {
            isGroundPounding = false;
            screenShake = 10;
            spawnParticles(player.x, player.y + player.h, 30, '#f80');
            enemies.forEach(e => {
                if(Math.hypot(e.x - player.x, e.y - player.y) < 100) {
                    e.hp -= 5;
                    e.dy = -10;
                }
            });
        }
        
        // 4. CHARGE SHOT
        if(keys[' '] && !isCharging && player.onGround) {
            isCharging = true;
            chargeLevel = 0;
        }
        if(isCharging) {
            chargeLevel = Math.min(chargeLevel + 1, 60);
        }
        
        // 5. RAGE MODE
        if(player.life < player.maxLife * 0.3 && !rageMode) {
            rageMode = true;
            player.bulletDmg *= 2;
            addFloatingText(player.x, player.y, 'RAGE MODE!', '#f00');
        }
        if(player.life > player.maxLife * 0.5 && rageMode) {
            rageMode = false;
            player.bulletDmg /= 2;
        }
        
        // 6. STEALTH MODE
        if((keys['v'] || keys['V']) && !stealthMode && stealthTimer === 0) {
            stealthMode = true;
            stealthTimer = 300;
            addFloatingText(player.x, player.y, 'STEALTH!', '#808');
        }
        if(stealthMode) {
            stealthTimer--;
            if(stealthTimer <= 0) stealthMode = false;
        }
        
        // 7. SPIN ATTACK
        if((keys['q'] || keys['Q']) && spinAttackCooldown === 0) {
            spinAttackCooldown = 120;
            for(let i = 0; i < 8; i++) {
                let angle = (i / 8) * Math.PI * 2;
                bullets.push({
                    x: player.x + player.w/2,
                    y: player.y + player.h/2,
                    w: 15, h: 15,
                    dx: Math.cos(angle) * 8,
                    dy: Math.sin(angle) * 8,
                    fromPlayer: true,
                    life: 30,
                    type: 'spin_blade'
                });
            }
            spawnParticles(player.x, player.y, 40, '#ff0');
        }
        if(spinAttackCooldown > 0) spinAttackCooldown--;
        
        // 8. MAGNETISM
        if(magnetismActive) {
            coins.forEach(c => {
                let dx = player.x - c.x;
                let dy = player.y - c.y;
                let dist = Math.hypot(dx, dy);
                if(dist < 200) {
                    c.x += (dx / dist) * 5;
                    c.y += (dy / dist) * 5;
                }
            });
        }
        
        // 9. FIRE AURA
        if(fireAuraActive) {
            enemies.forEach(e => {
                if(Math.hypot(e.x - player.x, e.y - player.y) < 80) {
                    e.hp -= 0.1;
                    if(frameCount % 10 === 0) spawnParticles(e.x, e.y, 3, '#f80');
                }
            });
        }
        
        // 10. LIGHTNING CHAIN
        if(lightningChainActive && frameCount % 30 === 0) {
            let nearestEnemy = null;
            let minDist = 300;
            enemies.forEach(e => {
                let dist = Math.hypot(e.x - player.x, e.y - player.y);
                if(dist < minDist) {
                    minDist = dist;
                    nearestEnemy = e;
                }
            });
            if(nearestEnemy) {
                nearestEnemy.hp -= 2;
                spawnParticles(nearestEnemy.x, nearestEnemy.y, 10, '#ff0');
                let nextEnemy = null;
                let nextDist = 200;
                enemies.forEach(e => {
                    if(e !== nearestEnemy) {
                        let dist = Math.hypot(e.x - nearestEnemy.x, e.y - nearestEnemy.y);
                        if(dist < nextDist) {
                            nextDist = dist;
                            nextEnemy = e;
                        }
                    }
                });
                if(nextEnemy) {
                    nextEnemy.hp -= 1;
                    spawnParticles(nextEnemy.x, nextEnemy.y, 5, '#ff0');
                }
            }
        }
        
        // 11. CLONE ARMY
        cloneArmy.forEach((clone, index) => {
            clone.life--;
            if(clone.life <= 0) {
                cloneArmy.splice(index, 1);
                return;
            }
            clone.x += clone.dx;
            clone.y += clone.dy;
            if(clone.timer % 20 === 0) {
                bullets.push({
                    x: clone.x, y: clone.y, w: 8, h: 8,
                    dx: clone.facing * 10, dy: 0,
                    fromPlayer: true, life: 100, type: 'normal'
                });
            }
            clone.timer++;
        });
        
        // 12. LASER EYES
        if(laserEyesActive && frameCount % 5 === 0) {
            bullets.push({
                x: player.x + player.w/2,
                y: player.y + 5,
                w: 20, h: 4,
                dx: (player.facing || 1) * 15,
                dy: 0,
                fromPlayer: true,
                life: 50,
                type: 'laser_eye'
            });
        }
        
        // 13. GHOST MODE (atravessar paredes)
        if(ghostModeActive) {
            player.canPassWalls = true;
        } else {
            player.canPassWalls = false;
        }
        
        // 14. FLIGHT MODE
        if(flightMode) {
            if(keys['ArrowUp'] || keys['w'] || keys['W']) player.dy = -5;
            else if(keys['ArrowDown'] || keys['s'] || keys['S']) player.dy = 5;
            else player.dy *= 0.9;
        }
        
        // 15. POISON TOUCH
        if(poisonTouchActive) {
            enemies.forEach(e => {
                if(collide(player, e) && !e.poisoned) {
                    e.poisoned = true;
                    e.poisonTimer = 300;
                }
                if(e.poisoned) {
                    e.poisonTimer--;
                    if(e.poisonTimer % 30 === 0) {
                        e.hp -= 1;
                        spawnParticles(e.x, e.y, 3, '#0f0');
                    }
                    if(e.poisonTimer <= 0) e.poisoned = false;
                }
            });
        }
        
        // 16. ICE TOUCH
        if(iceTouchActive) {
            enemies.forEach(e => {
                if(collide(player, e) && !e.frozen) {
                    e.frozen = true;
                    e.frozenTimer = 120;
                    e.originalDx = e.dx;
                    e.dx = 0;
                }
                if(e.frozen) {
                    e.frozenTimer--;
                    if(e.frozenTimer <= 0) {
                        e.frozen = false;
                        e.dx = e.originalDx || 2;
                    }
                }
            });
        }
        
        // Coyote Time & Jump Buffer (UPDATE 8.0)
        if(player.coyoteTimer > 0) player.coyoteTimer--;
        if(player.jumpBuffer > 0) {
            player.jumpBuffer--;
            if(player.jumps < player.maxJumps && (player.coyoteTimer > 0 || player.jumps > 0)) {
                performJump();
                player.jumpBuffer = 0;
            }
        }
        
        // Auto Shoot
        if(player.isAutoShooting && frameCount % 15 === 0) shoot();

        player.x += player.dx; player.y += player.dy;
        if(skills.trailFire && frameCount%2===0) spawnParticles(player.x, player.y+player.h/2, 1, "#f80");
        if(skills.trailStars && frameCount%3===0) spawnParticles(player.x, player.y+player.h/2, 1, "#fff");
    }

    // ENTRANCES (Cave/Ladder)
    entrances.forEach(e => {
        if(rectIntersect(player.x, player.y, player.w, player.h, e.x, e.y, e.w, e.h)) {
             if(e.type === 'cave_down' && (keys["ArrowDown"] || keys["s"])) {
                 isUnderground = true;
                 isTransitioning = true;
                 setTimeout(() => loadPhase(currentPhase), 200);
             }
             if(e.type === 'ladder_up' && (keys["ArrowUp"] || keys["w"])) {
                 isUnderground = false;
                 isTransitioning = true;
                 setTimeout(() => loadPhase(currentPhase), 200);
             }
             if(e.type === 'minigame' && (keys["ArrowUp"] || keys["w"])) {
                 minigameActive = true;
                 minigameTimer = 600;
                 for(let i=0;i<30;i++) coins.push({x:player.x + Math.random()*200 - 100, y:player.y + Math.random()*120 - 60, collected:false});
             }
        }
    });

    // PLATAFORMAS
    platforms.forEach(p => {
        // Movimento
        if(p.mx) { p.x += p.mx; if(p.x > p.startX + p.range || p.x < p.startX) p.mx *= -1; }
        if(p.dx && p.dy) { // Diagonal
            p.x += p.dx; p.y += p.dy;
            if(p.x > p.startX + p.range || p.x < p.startX) p.dx *= -1;
            if(p.y > p.startY + p.rangeV || p.y < p.startY) p.dy *= -1;
        }

        // Lógica de Blink
        if(p.type === 'blink') {
            p.active = (Math.floor(frameCount / 60) % 2 === 0);
        } else if (p.type === 'fragile') {
            if(p.falling) {
                p.y += 3;
            }
            p.active = true;
        } else {
            p.active = true;
        }

        // Colisão
        if(p.active && p.type !== 'ghost') {
            if(rectIntersect(player.x, player.y, player.w, player.h, p.x, p.y, p.w, p.h)) {
                if(player.dy > 0 && player.y + player.h < p.y + player.dy + 15) {
                    player.y = p.y - player.h; player.dy = 0; player.jumps = 0;
                    player.coyoteTimer = 10; // Reset Coyote Time when touching ground
                    if(p.isGoal && !isTransitioning) { isTransitioning = true; nextLevel(); }
                    
                    // Frágil Logic
                    if(p.type === 'fragile') {
                        if(!p.touched) { p.touched = true; setTimeout(()=>{p.falling=true}, 500); }
                    }
                    // Mola Logic
                    if(p.type === 'spring') {
                        player.dy = -18;
                        spawnParticles(p.x+p.w/2, p.y, 10, "#0f0");
                    }
                    if(p.type === 'conveyorR') { player.x += 3; }
                    if(p.type === 'conveyorL') { player.x -= 3; }
                    if(p.type === 'ice') { player.dx *= 1.05; }
                    if(p.type === 'sticky') { player.dx *= 0.5; }
                    if(p.type === 'bouncer') { player.dy = -22; spawnParticles(p.x+p.w/2, p.y, 8, "#0f0"); }
                }
                else if(player.dy < 0 && player.y > p.y + p.h + player.dy - 10) { player.y = p.y + p.h; player.dy = 0; }
            }
        }
    });
    
    // ITENS
    for(let i=items.length-1; i>=0; i--) {
        let it = items[i];
        if(collide(player, it)) {
            if(it.type === 'shield') { player.hasShield = true; addFloatingText(player.x, player.y, "ESCUDO!", "#0ff"); }
            if(it.type === 'speed') { player.speedBoost = 5; addFloatingText(player.x, player.y, "VELOCIDADE!", "#ff0"); }
            
            // UPDATE 14.0: Power-ups do Sistema Novo
            if(it.type === 'powerup_14' && it.powerUpType && typeof applyPowerUp !== 'undefined') {
                applyPowerUp(it.powerUpType);
                items.splice(i, 1);
                continue;
            }
            
            // ===== UPDATE 16.0: NOVOS ITENS COLECIONÁVEIS =====
            if(it.type === 'collectible_16' && it.collectibleType) {
                const ct = it.collectibleType;
                if(ct === 'relic_shard') {
                    relicShards++;
                    addFloatingText(player.x, player.y, "+1 Relic Shard", "#fa0");
                } else if(ct === 'skill_book') {
                    skillBooks.push('skill_' + skillBooks.length);
                    addFloatingText(player.x, player.y, "Skill Book!", "#0af");
                } else if(ct === 'blueprint') {
                    blueprints.push('blueprint_' + blueprints.length);
                    addFloatingText(player.x, player.y, "Blueprint!", "#888");
                } else if(ct === 'essence_orb') {
                    const elements = ['fire', 'ice', 'lightning', 'poison'];
                    const elem = elements[Math.floor(Math.random() * elements.length)];
                    essenceOrbs[elem]++;
                    addFloatingText(player.x, player.y, `+1 ${elem} Orb`, "#f0f");
                } else if(ct === 'memory_crystal') {
                    memoryCrystals.push('memory_' + memoryCrystals.length);
                    addFloatingText(player.x, player.y, "Memory Crystal!", "#0ff");
                } else if(ct === 'ancient_coin') {
                    ancientCoins++;
                    addFloatingText(player.x, player.y, "+1 Ancient Coin", "#ff0");
                } else if(ct === 'star_fragment') {
                    starFragments++;
                    addFloatingText(player.x, player.y, "+1 Star Fragment", "#fff");
                } else if(ct === 'soul_gem') {
                    soulGems++;
                    addFloatingText(player.x, player.y, "+1 Soul Gem", "#a0f");
                } else if(ct === 'time_shard') {
                    timeShards++;
                    addFloatingText(player.x, player.y, "+1 Time Shard", "#0af");
                } else if(ct === 'chaos_core') {
                    chaosCores++;
                    addFloatingText(player.x, player.y, "+1 Chaos Core", "#f00");
                }
                spawnParticles(it.x, it.y, 15, "#ff0");
                items.splice(i, 1);
                continue;
            }
            
            // UPDATE 11.0: Power-ups Lendários
            if(it.type === 'powerup' && it.powerupType) {
                let pt = it.powerupType;
                if(pt === 'god_mode') {
                    player.invincible = true;
                    player.infiniteAmmo = true;
                    player.oneHitKill = true;
                    setTimeout(() => {
                        player.invincible = false;
                        player.infiniteAmmo = false;
                        player.oneHitKill = false;
                    }, 10000);
                    addFloatingText(player.x, player.y, "GOD MODE!", "#fff");
                }
                else if(pt === 'time_master') {
                    gameSpeed = 0.1;
                    setTimeout(() => gameSpeed = 1, 5000);
                    addFloatingText(player.x, player.y, "TIME MASTER!", "#0ff");
                }
                else if(pt === 'berserker_rage') {
                    player.damageMultiplier = 3;
                    player.lifesteal = 0.3;
                    setTimeout(() => {
                        player.damageMultiplier = 1;
                        player.lifesteal = 0;
                    }, 7000);
                    addFloatingText(player.x, player.y, "BERSERKER!", "#f00");
                }
                else if(pt === 'guardian_angel') {
                    player.guardianAngel = true;
                    addFloatingText(player.x, player.y, "GUARDIAN ANGEL!", "#fff");
                }
                else if(pt === 'speed_demon') {
                    player.speedBoost = 15;
                    setTimeout(() => player.speedBoost = 0, 5000);
                    addFloatingText(player.x, player.y, "SPEED DEMON!", "#ff0");
                }
            }
            
            items.splice(i, 1);
        }
    }
    
    // ===== UPDATE 11.0: OBJETOS INTERATIVOS =====
    for(let i=interactiveObjects.length-1; i>=0; i--) {
        let obj = interactiveObjects[i];
        if(collide(player, obj)) {
            if(obj.type === 'bounce_pad') {
                player.dy = -18 * (obj.power || 1);
                spawnParticles(obj.x + obj.w/2, obj.y, 15, "#0f0");
            }
            else if(obj.type === 'speed_boost') {
                player.speedBoost = 10;
                setTimeout(() => player.speedBoost = 0, obj.duration || 180);
                addFloatingText(player.x, player.y, "SPEED BOOST!", "#ff0");
                interactiveObjects.splice(i, 1);
            }
            else if(obj.type === 'healing_fountain') {
                if(frameCount % 60 === 0 && player.life < player.maxLife) {
                    player.life += obj.rate || 1;
                    spawnParticles(player.x, player.y, 5, "#0af");
                }
            }
            else if(obj.type === 'checkpoint') {
                if(!obj.activated) {
                    obj.activated = true;
                    addFloatingText(obj.x, obj.y, "CHECKPOINT!", "#0f0");
                    spawnParticles(obj.x, obj.y, 30, "#0f0");
                }
            }
            else if(obj.type === 'gravity_inverter') {
                gravity *= -1;
                setTimeout(() => gravity *= -1, obj.duration || 300);
                addFloatingText(player.x, player.y, "GRAVITY FLIP!", "#f0f");
                interactiveObjects.splice(i, 1);
            }
            else if(obj.type === 'time_slow') {
                if(Math.hypot(player.x - obj.x, player.y - obj.y) < obj.w) {
                    gameSpeed = obj.factor || 0.5;
                } else if(gameSpeed < 1) {
                    gameSpeed = 1;
                }
            }
            else if(obj.type === 'shield_gen') {
                player.hasShield = true;
                setTimeout(() => player.hasShield = false, obj.duration || 600);
                addFloatingText(player.x, player.y, "SHIELD!", "#08f");
                interactiveObjects.splice(i, 1);
            }
            else if(obj.type === 'coin_multiplier') {
                player.coinMultiplier = 2;
                setTimeout(() => player.coinMultiplier = 1, obj.duration || 300);
                addFloatingText(player.x, player.y, "COIN x2!", "#ff0");
                interactiveObjects.splice(i, 1);
            }
            else if(obj.type === 'teleporter') {
                // Encontra o par
                let pair = interactiveObjects.find(o => o.type === 'teleporter' && o.pairId === obj.pairId && o !== obj);
                if(pair) {
                    player.x = pair.x;
                    player.y = pair.y;
                    spawnParticles(player.x, player.y, 20, "#0ff");
                    addFloatingText(player.x, player.y, "TELEPORT!", "#0ff");
                }
            }
        }
    }

    // LAVA
    lavas.forEach(l => {
        if(rectIntersect(player.x, player.y, player.w, player.h, l.x, l.y, l.w, l.h)) takeDamage();
        if(frameCount % 10 === 0 && Math.abs(cameraX - l.x) < 900) {
             particles.push({x: l.x + Math.random()*l.w, y: l.y, dx:(Math.random()-0.5)*2, dy:-(Math.random()*2+1), life:30, color:'#f50'});
        }
    });
    // INIMIGOS - OTIMIZADO PARA MOBILE
    // Limita quantidade de inimigos processados
    if(isMobileDevice && enemies.length > maxEnemiesOnScreen) {
        // Remove inimigos mais distantes
        enemies.sort((a, b) => {
            let distA = Math.abs(a.x - player.x);
            let distB = Math.abs(b.x - player.x);
            return distA - distB;
        });
        enemies = enemies.slice(0, maxEnemiesOnScreen);
    }
    
    enemies.forEach((e, index) => {
        if(e.freezeTimer > 0) {
            e.freezeTimer--;
            if(e.freezeTimer % 20 === 0) spawnParticles(e.x+e.w/2, e.y, 1, "#0ff");
            return; 
        }
        if(e.burnTimer > 0) {
            e.burnTimer--;
            if(e.burnTimer % 60 === 0) {
                e.hp--;
                addFloatingText(e.x, e.y, "BURN", "#f50");
                if(e.hp <= 0) {
                    enemies.splice(index, 1);
                    coinsTotal += 5;
                    // UPDATE 13.0: XP e Drops
                    progressionSystem.addXP(10);
                    if(Math.random() < 0.1) {
                        const materials = ['wood', 'stone', 'iron', 'copper'];
                        const mat = materials[Math.floor(Math.random() * materials.length)];
                        craftingSystem.addMaterial(mat, 1);
                    }
                    if(Math.random() < 0.05) {
                        const charKeys = Object.keys(characters);
                        const charId = charKeys[Math.floor(Math.random() * charKeys.length)];
                        fusionSystem.addFragment(charId, 1);
                    }
                    return;
                }
            }
            if(frameCount % 10 === 0) spawnParticles(e.x+e.w/2, e.y, 1, "#f50");
        }
        
        if(e.type === 'megazord') {
            e.timer++;
            // Movimento lento para frente e para trás
            e.x += e.dx;
            if(e.x > e.startX + 300 || e.x < e.startX - 300) e.dx *= -1;
            // Disparo de laser a cada 150 frames
            if(e.timer % 150 === 0) {
                let dir = (player.x > e.x) ? 1 : -1;
                bullets.push({x: e.x + e.w / 2, y: e.y + 20, w: 20, h: 6, dx: dir * 15, fromPlayer: false, life: 50, type: 'megazord_laser'});
            }
            // Disparo de bola de energia a cada 200 frames
            if(e.timer % 200 === 0) {
                let dir = (player.x > e.x) ? 1 : -1;
                bullets.push({x: e.x + e.w / 2, y: e.y + 40, w: 15, h: 15, dx: dir * 8, dy: -2, fromPlayer: false, life: 80, type: 'megazord_energy_ball'});
            }
        }
        
        if(Math.abs(player.x - e.x) < 800) { 
            // GRUPOS DE COMPORTAMENTO
            let flyers = ['ghost','bat','drone','phantom','prism_flyer','wisp','harpy','griffin','angel_warrior','glitch_mob','pac_ghost','zeus_bolt','siren',
                          'plasma_wisp', 'frost_wraith', 'void_floater', 'steam_drone', 'inferno_dragon', 'frost_wyrm', 'storm_cloud', 'storm_elemental', 'void_swarm'];
            
            let jumpers = ['slime','magma_slime','grid_bug','spider', 'mutant_rat', 'mutant_beast', 'cyber_wolf', 'void_crawler', 'mutant', 'hydra', 'hydra_mini'];
            
            let dashers = ['saber','cyborg','xenomorph','chaos_knight','ninja_master','samurai_lord','valkyrie','wraith',
                           'cyber_ninja', 'shadow_assassin', 'shadow_stalker', 'plasma_guard', 'inferno_knight', 'kamikaze', 'void_stalker', 'gravity_reaper'];
            
            let shooters = ['shooter', 'triple', 'laser', 'hunter', 'turret', 'turret_v2', 'saw_bot', 'mecha_suit', 'agent', 'tank', 'plasma_cannon', 'ancient_turret', 'tesla_coil', 'plasma_juggernaut', 'oblivion_sentinel'];
            let specialShooters = ['machinegunner','scientist','zigzag_shooter','engineer','mirror', 'chaos_architect', 'mirror_revenant', 'storm_colossus'];
            
            let teleport = ['enderman', 'void_lord', 'ancient_lich', 'shadow_master', 'time_keeper', 'time_warden', 'mind_hacker', 'time_devourer'];
            let boss_like = ['inferno_king', 'frost_queen', 'storm_god', 'shadow_god', 'mech_titan', 'ancient_guardian', 'cyber_demon', 'plasma_titan', 'void_construct', 'necro_titan'];

            // MOVIMENTOS
            if(e.type === 'flyer' || flyers.includes(e.type)) {
                if(e.type === 'flyer') {
                     e.y += e.dy;
                     if(e.y > e.startY + e.range || e.y < e.startY) e.dy *= -1;
                } else {
                     let speed = 0.02;
                     if(e.type === 'plasma_wisp' || e.type === 'void_floater') speed = 0.04;
                     if(e.type === 'storm_elemental') { e.x += (Math.random()-0.5)*10; }
                     
                     e.x += (player.x - e.x) * speed;
                     e.y += (player.y - e.y) * speed;
                }
            }
            else if(teleport.includes(e.type)) {
                e.timer++;
                if(e.timer > 120) {
                    e.x = player.x + (Math.random() > 0.5 ? 100 : -100);
                    e.y = player.y - 50;
                    e.timer = 0;
                    spawnParticles(e.x, e.y, 20, "#808");
                }
            }
            else if(boss_like.includes(e.type)) {
                // Boss behaviors in normal mob form
                e.timer++;
                let attackRate = 100;
                if(e.type === 'storm_god') attackRate = 80;
                
                if(e.timer % attackRate === 0) {
                    if(e.type === 'storm_god' || e.type === 'storm_colossus') {
                        // Lightning Strike
                        hazards.push({type:'laser_v', x:player.x, y:player.y-200, w:20, h:250, alwaysOn:false, timer:0, active:true});
                    } else if(e.type === 'inferno_king') {
                        // Fireball spread
                        [-0.5, 0, 0.5].forEach(d => {
                            bullets.push({x:e.x, y:e.y, w:15, h:15, dx:dir*6, dy:d*3, fromPlayer:false, life:100, type:'grenade'}); // Reuse grenade for arc
                        });
                    } else if(e.type === 'necro_titan') {
                        // Summon Void Crawlers
                        for(let i=0; i<2; i++) {
                            enemies.push({x:e.x+(Math.random()-0.5)*100, y:e.y-50, w:30, h:30, type:'void_crawler', hp:2, timer:0, startX:e.x, range:100, dx:2, startY:e.y-50, dy:0, state:'ground'});
                        }
                    } else if(e.type === 'frost_queen') {
                        // Ice Shards (Fast, straight)
                        bullets.push({x:e.x, y:e.y, w:10, h:10, dx:dir*10, dy:0, fromPlayer:false, life:80, type:'normal'}); // Need ice type? 'normal' is fine for now
                    } else {
                         // Default projectile
                        let angle = Math.atan2(player.y - e.y, player.x - e.x);
                        bullets.push({x:e.x, y:e.y, w:10, h:10, dx:Math.cos(angle)*5, dy:Math.sin(angle)*5, life:100, type:'boss_laser', fromPlayer:false});
                    }
                }
                // Slow walk
                if(player.x > e.x) e.x += 0.5; else e.x -= 0.5;
                e.y += e.dy; e.dy += gravity;
            }
            else if(e.type === 'jumper' || jumpers.includes(e.type)) {
                if(e.state === 'ground') {
                    if(e.type === 'jumper') { e.dy = -15; e.state = 'air'; }
                    else if(Math.random() < 0.05) { e.dy = -10; e.dx = (Math.random()-0.5)*10; e.state = 'air'; }
                } else {
                    e.dy += gravity; e.y += e.dy; 
                    if(e.type !== 'jumper') e.x += e.dx;
                    if(e.y > e.startY) { e.y = e.startY; e.state = 'ground'; e.dx = 0; if(e.type==='jumper') e.dy=-15; }
                }
            }
            else if(e.type === 'turret' || e.type === 'turret_v2') {
                // Static
            }
            // MOVIMENTOS PADRÃO (Chão)
            else if(['patrol','shooter','grenade','laser','triple','pusher','hunter','summoner','tank','robot_grunt','alien_gray','shard_thrower','dark_mage','skeleton','agent','pixel_invader','monk','freddy_clone','missing_no','time_keeper'].includes(e.type)) {
                e.x += e.dx || 0; 
                if(e.x > e.startX + e.range || e.x < e.startX) e.dx *= -1;
            } 
            else if (dashers.includes(e.type)) {
                e.dy += gravity;
                e.y += e.dy;
                if(e.y >= e.startY) { e.y = e.startY; e.dy = 0; e.dx = 0; } 
                e.x += e.dx;
                if(Math.abs(player.x - e.x) < 250 && Math.abs(player.y - e.y) < 100 && e.dy === 0) {
                   e.dy = -12;
                   e.dx = (player.x > e.x ? 1 : -1) * (e.type==='valkyrie'?12:8);
                }
                
                // UPDATE 8.0: Gravity Reaper Pull
                if(e.type === 'gravity_reaper' && Math.abs(player.x - e.x) < 300) {
                    player.x += (e.x - player.x) * 0.02;
                    player.y += (e.y - player.y) * 0.02;
                }
            } else if (e.type === 'slammer' || e.type === 'mecha_suit' || e.type === 'titan') {
                if(e.state === 'ground') {
                    e.timer++;
                    if(e.timer > 100) { e.dy = -18; e.state = 'air'; e.timer=0; }
                } else if (e.state === 'air') {
                    e.dy += 0.8;
                    e.y += e.dy;
                    if(e.y > e.startY) {
                        e.y = e.startY;
                        e.dy = 0; e.state = 'ground';
                        spawnParticles(e.x+e.w/2, e.y+e.h, 15, "#fff");
                        if(Math.abs((player.x+player.w/2) - (e.x+e.w/2)) < 150 && Math.abs(player.y - e.y) < 100) takeDamage();
                    }
                }
            }

            // ATAQUES
            e.timer++;
            let fireRate = difficultyMode === "HARDCORE" || difficultyMode === "GOD" ? 0.7 : 1;
            let dir = (player.x > e.x) ? 1 : -1;
            
            if((e.type === 'turret' || e.type === 'turret_v2') && e.timer > 80 * fireRate) {
                let angle = Math.atan2((player.y+15)-e.y, (player.x+15)-e.x);
                bullets.push({x:e.x+15, y:e.y+15, w:8, h:8, dx:Math.cos(angle)*6, dy:Math.sin(angle)*6, fromPlayer:false, life:120, type:'normal'});
                e.timer = 0;
            }

            if((e.type === 'hunter' || e.type === 'spider') && e.timer > 180 * fireRate) {
                let dist = Math.abs(player.x - e.x);
                if(dist < 400) {
                    bullets.push({x:e.x+15, y:e.y+15, w:10, h:10, dx:dir*8, dy:-4, fromPlayer:false, life:60, type:'net'});
                    e.timer = 0;
                }
            }

            if((e.type === 'summoner' || e.type === 'alien_reptile') && e.timer > 200 * fireRate) {
                minions.push({x:e.x, y:e.y, w:15, h:15, dx: (Math.random()>0.5?1:-1)*4, dy:0, hp:1, life:300, timer:0, startY: e.y});
                e.timer = 0;
            }

            let normalShooters = ['shooter','robot_grunt','alien_gray','skeleton','agent','pixel_invader', 'tank', 'ancient_turret', 'saw_bot', 'mecha_suit', 'oblivion_sentinel'];
            if(normalShooters.includes(e.type) && e.timer > 100 * fireRate) {
                let bType = (e.type === 'oblivion_sentinel') ? 'slow_energy' : 'normal';
                bullets.push({x:e.x+15, y:e.y+15, w:10, h:10, dx:dir*6, fromPlayer:false, life:100, type:bType});
                e.timer = 0;
            }
            
            let tripleShooters = ['triple','shard_thrower','dark_mage', 'plasma_cannon', 'ancient_lich'];
            if(tripleShooters.includes(e.type) && e.timer > 120 * fireRate) {
                [-1,0,1].forEach(off => bullets.push({x:e.x+15, y:e.y+15, w:10, h:10, dx:dir*6, dy:off*2, fromPlayer:false, life:100, type:'normal'}));
                e.timer = 0;
            }
            
            let grenadeShooters = ['grenade','mimic','piston_crusher', 'inferno_knight', 'cyber_demon'];
            if(grenadeShooters.includes(e.type) && e.timer > 120 * fireRate) {
                bullets.push({x:e.x, y:e.y, w:12, h:12, dx:dir*5, dy:-8, fromPlayer:false, life:100, type:'grenade'});
                e.timer = 0;
            }
            
            let laserShooters = ['laser','laser_shark','neon_rider', 'tesla_coil', 'plasma_guard', 'void_lord', 'storm_god'];
            if(laserShooters.includes(e.type) && e.timer > 90 * fireRate) {
                bullets.push({x:e.x+15, y:e.y+15, w:20, h:4, dx:dir*12, fromPlayer:false, life:60, type:'laser_beam'});
                e.timer = 0;
            }
            if(e.type === 'machinegunner' && e.timer % 5 === 0) {
                bullets.push({x:e.x+15, y:e.y+15, w:6, h:4, dx:dir*10, dy:(Math.random()-0.5)*2, fromPlayer:false, life:60, type:'normal'});
            }
            if(e.type === 'scientist') {
                let dist = Math.hypot(player.x - e.x, player.y - e.y);
                if(dist < 150) player.speedBoost = Math.min(player.speedBoost, -3);
                if(e.timer > 140 * fireRate) {
                    bullets.push({x:e.x+15, y:e.y+15, w:12, h:12, dx:dir*3, dy:0, fromPlayer:false, life:120, type:'slow_energy'});
                    e.timer = 0;
                }
            }
            if(e.type === 'zigzag_shooter' && e.timer > 120 * fireRate) {
        [0,1,2].forEach(k => bullets.push({x:e.x+15, y:e.y+15, w:8, h:8, dx:dir*6, dy:0, fromPlayer:false, life:120, type:'zigzag', phase:k}));
        e.timer = 0;
    }

    // --- NOVOS INIMIGOS (TIME WARDEN, PARASITA, ENGENHEIRO, ESPELHO, BURACO NEGRO) ---
    if(e.type === 'time_warden') {
        if(e.timer > 300) {
            if(Math.random() > 0.5) {
                gameSpeed = 0.5; setTimeout(() => gameSpeed = 1, 2000);
                addFloatingText(e.x, e.y, "TIME SLOW", "#0ff");
            } else {
                e.dx *= 2; setTimeout(() => e.dx /= 2, 2000);
                addFloatingText(e.x, e.y, "TIME ACCEL", "#0ff");
            }
            e.timer = 0;
        }
        if(frameCount % 120 === 0) { e.x += (Math.random()-0.5)*100; spawnParticles(e.x, e.y, 5, "#0ff"); }
        if(Math.abs(player.x - e.x) < 100 && e.timer % 180 === 0) {
            player.trappedTimer = 60; addFloatingText(player.x, player.y, "STUN!", "#0ff");
        }
    }
    if(e.type === 'parasite') {
        if(collide(player, e) && !player.parasite) {
            player.parasite = { timer: 180 }; e.hp = 0;
            addFloatingText(player.x, player.y, "POSSESSED!", "#a0f");
        }
    }
    if(e.type === 'engineer') {
        if(e.timer > 240) {
            let r = Math.random();
            if(r < 0.4) enemies.push({x:e.x, y:e.y, w:30, h:30, type:'turret', hp:3, timer:0});
            else if(r < 0.7) hazards.push({type:'mine', x:e.x, y:e.y, w:20, h:20, active:true});
            else enemies.forEach(en => { if(Math.hypot(en.x-e.x, en.y-e.y) < 200) en.hp = Math.min(en.hp+1, 10); });
            e.timer = 0;
        }
    }
    if(e.type === 'mirror') {
        e.dx = player.dx;
        if(frameCount % 60 === 0 && Math.abs(player.x - e.x) < 400) {
            bullets.push({x:e.x+15, y:e.y+15, w:10, h:10, dx:dir*10, fromPlayer:false, life:100, type:'normal'});
        }
    }
    if(e.type === 'black_hole') {
        e.dx = 0;
        let dist = Math.hypot(player.x - e.x, player.y - e.y);
        if(dist < 300) {
            player.dx += (e.x - player.x) * 0.01;
            player.dy += (e.y - player.y) * 0.01;
        }
        coins.forEach(c => {
            if(!c.collected && Math.hypot(c.x-e.x, c.y-e.y) < 200) {
                c.x += (e.x-c.x)*0.05; c.y += (e.y-c.y)*0.05;
            }
        });
        bullets.forEach(b => {
            if(Math.hypot(b.x-e.x, b.y-e.y) < 150) {
                b.dx += (e.x-b.x)*0.02; b.dy += (e.y-b.y)*0.02;
            }
        });
    }

    // --- INIMIGOS ELITE (MUTANTE, KAMIKAZE, HYDRA, TEMPESTADE, MIND HACKER) ---
    if(e.type === 'mutant') {
        if(e.hp < e.lastHp) { e.dx *= 1.2; e.dy -= 2; e.lastHp = e.hp; addFloatingText(e.x, e.y, "EVOLVE!", "#f0f"); }
    }
    if(e.type === 'kamikaze') {
        e.alpha = (Math.sin(frameCount/20) > 0) ? 1 : 0.2;
        if(e.timer > 100) {
            for(let i=0; i<8; i++) {
                let ang = (i/8)*Math.PI*2 + frameCount/10;
                bullets.push({x:e.x+15, y:e.y+15, w:10, h:10, dx:Math.cos(ang)*5, dy:Math.sin(ang)*5, fromPlayer:false, life:100, type:'zigzag'});
            }
            e.timer = 0;
        }
        if(Math.hypot(player.x-e.x, player.y-e.y) < 50) { takeDamage(); e.hp = 0; spawnParticles(e.x, e.y, 20, "#f50"); }
    }
    if(e.type === 'hydra' && e.hp <= 0 && !e.split) {
        e.split = true;
        enemies.push({x:e.x-20, y:e.y, w:20, h:20, type:'hydra_mini', dx:-3, hp:1, timer:0});
        enemies.push({x:e.x+20, y:e.y, w:20, h:20, type:'hydra_mini', dx:3, hp:1, timer:0});
    }
    if(e.type === 'hydra_mini') { e.dy = Math.sin(frameCount/10)*5; }
    if(e.type === 'storm') {
        e.x += Math.sin(frameCount/30)*4;
        if(frameCount % 60 === 0) spawnParticles(e.x, e.y, 10, "#aaa");
        if(Math.hypot(player.x-e.x, player.y-e.y) < 150) { player.dx += (Math.random()-0.5)*5; player.dy -= 0.5; }
    }
    if(e.type === 'mind_hacker') {
            if(Math.hypot(player.x-e.x, player.y-e.y) < 150 && e.timer > 300) {
                let tx = player.x, ty = player.y;
                player.x = e.x; player.y = e.y;
                e.x = tx; e.y = ty;
                addFloatingText(player.x, player.y, "HACKED!", "#f0f");
                e.timer = 0;
            }
        }

        // --- UPDATE 8.0: NOVAS MECÂNICAS DE INIMIGOS ---
        if(e.type === 'void_stalker') {
            // Aparece atrás do player
            if(e.timer % 200 === 0) {
                e.x = player.x + (player.dx > 0 ? -100 : 100);
                e.y = player.y;
                spawnParticles(e.x, e.y, 10, "#102");
            }
        }
        
        // ===== UPDATE 15.5: NOVOS INIMIGOS NÍVEL 200+ =====
        if(e.type === 'void_reaper') {
            e.w = 35; e.h = 45;
            if(e.timer % 120 === 0) {
                e.x = player.x + (Math.random() - 0.5) * 200;
                e.y = player.y + (Math.random() - 0.5) * 100;
                spawnParticles(e.x, e.y, 15, '#000');
                screenShake = 5;
            }
            if(e.timer % 90 === 0) {
                for(let i = 0; i < 3; i++) {
                    let angle = Math.atan2(player.y - e.y, player.x - e.x) + (i - 1) * 0.3;
                    bullets.push({x: e.x, y: e.y, w: 15, h: 15, dx: Math.cos(angle) * 6, dy: Math.sin(angle) * 6, fromPlayer: false, life: 150, type: 'void_scythe'});
                }
            }
        }
        if(e.type === 'quantum_shifter') {
            e.w = 30; e.h = 30;
            if(e.timer % 180 === 0 && enemies.filter(en => en.type === 'quantum_clone').length < 3) {
                for(let i = 0; i < 2; i++) {
                    enemies.push({x: e.x + (i - 0.5) * 80, y: e.y, w: 25, h: 25, type: 'quantum_clone', hp: 1, timer: 0, startX: e.x, range: 150, dx: 3, parent: e, life: 300});
                }
                spawnParticles(e.x, e.y, 20, '#0ff');
            }
            if(e.timer % 60 === 0) {
                e.x += (Math.random() - 0.5) * 100;
                e.y += (Math.random() - 0.5) * 60;
                spawnParticles(e.x, e.y, 8, '#0ff');
            }
        }
        if(e.type === 'quantum_clone') {
            if(!e.life) e.life = 300;
            e.life--;
            if(e.life <= 0) e.hp = 0;
            if(e.timer % 45 === 0) {
                let angle = Math.atan2(player.y - e.y, player.x - e.x);
                bullets.push({x: e.x, y: e.y, w: 10, h: 10, dx: Math.cos(angle) * 5, dy: Math.sin(angle) * 5, fromPlayer: false, life: 100, type: 'quantum_bolt'});
            }
        }
        if(e.type === 'reality_bender') {
            e.w = 40; e.h = 40;
            if(e.timer % 240 === 0) {
                player.controlsInverted = true;
                player.invertedTimer = 120;
                addFloatingText(player.x, player.y - 50, "CONTROLES INVERTIDOS!", "#f0f");
            }
            if(e.timer % 150 === 0) {
                hazards.push({type: 'reality_distortion', x: player.x + (Math.random() - 0.5) * 300, y: player.y + (Math.random() - 0.5) * 200, w: 80, h: 80, life: 180, active: true});
            }
            e.y += Math.sin(e.timer * 0.05) * 2;
        }
        if(e.type === 'dimension_walker') {
            e.w = 35; e.h = 50;
            if(e.timer % 200 === 0) {
                let portal1 = {type: 'dimension_portal', x: e.x, y: e.y, w: 40, h: 40, life: 300, active: true, linkedPortal: null};
                let portal2 = {type: 'dimension_portal', x: player.x + (Math.random() > 0.5 ? 400 : -400), y: player.y + (Math.random() - 0.5) * 200, w: 40, h: 40, life: 300, active: true, linkedPortal: portal1};
                portal1.linkedPortal = portal2;
                hazards.push(portal1, portal2);
            }
            if(e.timer % 80 === 0) {
                for(let i = 0; i < 4; i++) {
                    let angle = (i / 4) * Math.PI * 2 + e.timer * 0.1;
                    bullets.push({x: e.x, y: e.y, w: 12, h: 12, dx: Math.cos(angle) * 5, dy: Math.sin(angle) * 5, fromPlayer: false, life: 120, type: 'dimension_blade'});
                }
            }
        }
        if(e.type === 'chaos_spawn') {
            e.w = 45; e.h = 45;
            if(e.timer % 100 === 0) {
                e.chaosForm = Math.floor(Math.random() * 3);
                spawnParticles(e.x, e.y, 15, e.chaosForm === 0 ? '#f80' : e.chaosForm === 1 ? '#0ff' : '#ff0');
            }
            if(e.timer % 70 === 0) {
                if(e.chaosForm === 0) {
                    for(let i = 0; i < 8; i++) {
                        let angle = (i / 8) * Math.PI * 2;
                        bullets.push({x: e.x, y: e.y, w: 15, h: 15, dx: Math.cos(angle) * 4, dy: Math.sin(angle) * 4, fromPlayer: false, life: 100, type: 'chaos_fire'});
                    }
                } else if(e.chaosForm === 1) {
                    hazards.push({type: 'ice_zone', x: player.x - 50, y: player.y - 50, w: 100, h: 100, life: 120, active: true});
                } else {
                    let angle = Math.atan2(player.y - e.y, player.x - e.x);
                    bullets.push({x: e.x, y: e.y, w: 20, h: 8, dx: Math.cos(angle) * 8, dy: Math.sin(angle) * 8, fromPlayer: false, life: 80, type: 'chaos_lightning'});
                }
            }
            if(e.timer % 30 === 0) {
                e.dx = (Math.random() - 0.5) * 8;
                e.dy = (Math.random() - 0.5) * 8;
            }
        }

        if(e.type === 'plasma_juggernaut') {
            // Imune a slow/stun
            e.freezeTimer = 0;
            if(player.speedBoost < 0) player.speedBoost = 0; 
            
            // Rastro de fogo
            if(frameCount % 20 === 0) {
                hazards.push({type:'lava', x:e.x, y:e.y+e.h-10, w:30, h:10, active:true, timer:120});
            }
            
            // Escudo reativo
            if(e.timer % 300 === 0) e.shieldActive = true;
            if(e.timer % 300 === 150) e.shieldActive = false;
        }

        if(e.type === 'mirror_revenant' && !e.isClone) {
            if(e.timer % 300 === 0) {
                // Cria 3 clones
                for(let i=0; i<3; i++) {
                    enemies.push({
                        x: e.x + (Math.random()-0.5)*400,
                        y: e.y,
                        w: e.w, h: e.h,
                        type: 'mirror_revenant',
                        isClone: true,
                        hp: 1,
                        timer: 0,
                        startX: e.x, range: 200, dx: (Math.random()-0.5)*4
                    });
                }
                // Troca posição com um clone aleatório
                let myClones = enemies.filter(en => en.type === 'mirror_revenant' && en.isClone);
                if(myClones.length > 0) {
                    let target = myClones[Math.floor(Math.random()*myClones.length)];
                    let tx = e.x, ty = e.y;
                    e.x = target.x; e.y = target.y;
                    target.x = tx; target.y = ty;
                    addFloatingText(e.x, e.y, "SWAP!", "#0ff");
                }
            }
        }

        // --- COMPLEMENTO DOS 7 INIMIGOS UPDATE 8.0 ---
        if(e.type === 'time_devourer') {
            let dist = Math.hypot(player.x - e.x, player.y - e.y);
            if(dist < 250) {
                gameSpeed = 0.6;
                spawnParticles(player.x, player.y, 1, "#0ff");
            } else if(gameSpeed < 1) gameSpeed = 1;
        }
        if(e.type === 'chaos_architect') {
            if(e.timer % 160 === 0) {
                let r = Math.random();
                if(r < 0.5) hazards.push({type:'mine', x:player.x, y:player.y, w:20, h:20, active:true});
                else hazards.push({type:'laser_v', x:e.x, y:0, w:30, h:canvas.height, alwaysOn:false, timer:0, active:true});
            }
        }
        if(e.type === 'gravity_reaper') {
            let dist = Math.hypot(player.x - e.x, player.y - e.y);
            if(dist < 400) {
                let pull = (e.timer % 200 < 100) ? 0.06 : -0.06;
                player.dx += (e.x - player.x) * pull;
            }
        }
        if(e.type === 'storm_colossus') {
            if(e.timer % 150 === 0) {
                bullets.push({x:e.x, y:e.y, w:15, h:15, dx:(player.x-e.x)*0.05, dy:(player.y-e.y)*0.05, type:'zigzag', fromPlayer:false, life:100});
            }
        }
        if(e.type === 'necro_titan') {
            if(e.timer % 350 === 0) {
                enemies.push({x:e.x + (Math.random()-0.5)*200, y:e.y, w:30, h:30, type:'skeleton', hp:3, timer:0, startX:e.x, range:100, dx:2});
            }
        }
        if(e.type === 'oblivion_sentinel') {
            if(e.timer % 200 === 0) {
                bullets.push({x:e.x, y:0, w:60, h:800, dx:0, dy:0, type:'boss_laser', fromPlayer:false, life:50});
            }
        }
        
        // ===== UPDATE 10.0: MECÂNICAS ÚNICAS DOS 100+ NOVOS INIMIGOS =====
        
        // 🌋 BIOMA VULCÃO
        if(e.type === 'lava_golem') {
            // Mecânica: Deixa rastro de lava e fica mais forte quando perto de lava
            if(frameCount % 30 === 0) {
                lavas.push({x: e.x, y: e.y + e.h - 10, w: 40, h: 10, timer: 180});
            }
            // Fica mais forte perto de lava
            let nearLava = lavas.some(l => Math.hypot(l.x - e.x, l.y - e.y) < 100);
            e.damageMultiplier = nearLava ? 2 : 1;
            // Ataque: Lança bolas de fogo
            if(e.timer % 120 === 0) {
                for(let i = -1; i <= 1; i++) {
                    bullets.push({x: e.x, y: e.y, w: 15, h: 15, dx: dir * 6, dy: i * 3, fromPlayer: false, life: 100, type: 'fire'});
                }
            }
        }
        
        if(e.type === 'fire_elemental') {
            // Mecânica: Teleporta em chamas e queima ao tocar
            if(e.timer % 180 === 0) {
                spawnParticles(e.x, e.y, 20, "#f80");
                e.x = player.x + (Math.random() - 0.5) * 300;
                e.y = player.y + (Math.random() - 0.5) * 200;
                spawnParticles(e.x, e.y, 20, "#f80");
            }
            // Aura de fogo
            if(Math.hypot(player.x - e.x, player.y - e.y) < 80) {
                if(frameCount % 30 === 0) {
                    takeDamage();
                    addFloatingText(player.x, player.y, "QUEIMANDO!", "#f80");
                }
            }
        }
        
        if(e.type === 'magma_worm') {
            // Mecânica: Mergulha no chão e emerge em outro lugar
            if(!e.underground) e.underground = false;
            if(e.timer % 240 === 0) {
                e.underground = !e.underground;
                if(e.underground) {
                    e.alpha = 0.3;
                    e.invulnerable = true;
                } else {
                    e.alpha = 1;
                    e.invulnerable = false;
                    e.x = player.x + (Math.random() - 0.5) * 400;
                    spawnParticles(e.x, e.y, 15, "#f40");
                }
            }
            // Ataque: Erupção de lava ao emergir
            if(e.timer % 240 === 1 && !e.underground) {
                for(let i = 0; i < 8; i++) {
                    let angle = (i / 8) * Math.PI * 2;
                    bullets.push({x: e.x, y: e.y, w: 12, h: 12, dx: Math.cos(angle) * 5, dy: Math.sin(angle) * 5, fromPlayer: false, life: 80, type: 'lava'});
                }
            }
        }
        
        if(e.type === 'ash_wraith') {
            // Mecânica: Invisível quando parado, rápido quando se move
            e.alpha = Math.abs(e.dx) > 0.5 ? 1 : 0.2;
            e.speed = Math.abs(e.dx) > 0.5 ? 4 : 1;
            // Ataque: Nuvem de cinzas que cega
            if(e.timer % 200 === 0) {
                hazards.push({type: 'ash_cloud', x: e.x - 30, y: e.y - 30, w: 100, h: 100, timer: 180, effect: 'blind'});
            }
        }
        
        if(e.type === 'volcano_bat') {
            // Mecânica: Voa em padrão errático e mergulha no player
            e.y += Math.sin(frameCount / 10 + e.timer) * 3;
            if(e.timer % 180 === 0) {
                // Mergulho
                e.diving = true;
                e.diveTarget = {x: player.x, y: player.y};
            }
            if(e.diving) {
                e.dx = (e.diveTarget.x - e.x) * 0.1;
                e.dy = (e.diveTarget.y - e.y) * 0.1;
                if(Math.hypot(e.x - e.diveTarget.x, e.y - e.diveTarget.y) < 20) {
                    e.diving = false;
                }
            }
        }
        
        // ❄️ BIOMA GELO
        if(e.type === 'ice_golem') {
            // Mecânica: Cria paredes de gelo e congela o chão
            if(e.timer % 300 === 0) {
                // Cria parede de gelo
                platforms.push({x: e.x + dir * 100, y: e.y - 100, w: 20, h: 150, type: 'ice_wall', timer: 300, slippery: true});
            }
            // Ataque: Estacas de gelo do chão
            if(e.timer % 150 === 0) {
                for(let i = 0; i < 3; i++) {
                    hazards.push({type: 'ice_spike', x: player.x + (i - 1) * 50, y: player.y + 50, w: 30, h: 80, timer: 60, delay: i * 20});
                }
            }
        }
        
        if(e.type === 'frost_spirit') {
            // Mecânica: Flutua e deixa rastro congelante
            e.y += Math.sin(frameCount / 15) * 2;
            if(frameCount % 20 === 0) {
                hazards.push({type: 'frost_trail', x: e.x, y: e.y, w: 30, h: 30, timer: 120, effect: 'slow'});
            }
            // Ataque: Rajada de gelo em cone
            if(e.timer % 180 === 0) {
                for(let i = -2; i <= 2; i++) {
                    bullets.push({x: e.x, y: e.y, w: 10, h: 10, dx: dir * 7, dy: i * 2, fromPlayer: false, life: 100, type: 'ice'});
                }
            }
        }
        
        if(e.type === 'snow_wolf') {
            // Mecânica: Caça em matilha (chama aliados) e corre rápido
            e.speed = 5;
            if(e.timer % 360 === 0 && enemies.filter(en => en.type === 'snow_wolf').length < 3) {
                enemies.push({x: e.x + 100, y: e.y, w: 30, h: 25, type: 'snow_wolf', hp: 2, timer: 0, startX: e.x, range: 200, dx: 3});
            }
            // Ataque: Mordida congelante
            if(Math.hypot(player.x - e.x, player.y - e.y) < 40 && e.timer % 60 === 0) {
                takeDamage();
                player.speedBoost = -3; // Slow
                addFloatingText(player.x, player.y, "CONGELADO!", "#0af");
            }
        }
        
        if(e.type === 'blizzard_mage') {
            // Mecânica: Invoca tempestade de neve que reduz visibilidade
            if(e.timer % 400 === 0) {
                weatherType = 'blizzard';
                weatherIntensity = 2;
                setTimeout(() => { weatherType = 'none'; }, 5000);
            }
            // Ataque: Bola de neve gigante que rola
            if(e.timer % 200 === 0) {
                bullets.push({x: e.x, y: e.y, w: 40, h: 40, dx: dir * 3, dy: 0, fromPlayer: false, life: 200, type: 'snowball', growing: true});
            }
        }
        
        if(e.type === 'frozen_knight') {
            // Mecânica: Escudo de gelo que reflete projéteis
            e.shieldActive = e.timer % 300 < 150;
            if(e.shieldActive) {
                e.reflectBullets = true;
            }
            // Ataque: Investida congelante
            if(e.timer % 180 === 0) {
                e.charging = true;
                e.chargeSpeed = 15;
                e.chargeDir = dir;
            }
            if(e.charging) {
                e.dx = e.chargeDir * e.chargeSpeed;
                e.chargeSpeed *= 0.95;
                if(e.chargeSpeed < 2) e.charging = false;
            }
        }
        
        // 🌿 BIOMA FLORESTA
        if(e.type === 'treant') {
            // Mecânica: Enraíza e se torna invulnerável, mas não se move
            if(e.timer % 300 === 0) {
                e.rooted = !e.rooted;
                if(e.rooted) {
                    e.invulnerable = true;
                    e.dx = 0;
                    // Cura quando enraizado
                    e.hp = Math.min(e.hp + 1, e.maxHp || 5);
                } else {
                    e.invulnerable = false;
                }
            }
            // Ataque: Lança sementes explosivas
            if(e.timer % 150 === 0 && e.rooted) {
                for(let i = 0; i < 5; i++) {
                    bullets.push({x: e.x, y: e.y, w: 12, h: 12, dx: (Math.random() - 0.5) * 10, dy: -8 - Math.random() * 5, fromPlayer: false, life: 120, type: 'seed', explosive: true});
                }
            }
        }
        
        if(e.type === 'poison_mushroom') {
            // Mecânica: Libera esporos venenosos ao ser atingido
            if(e.justHit) {
                for(let i = 0; i < 6; i++) {
                    let angle = (i / 6) * Math.PI * 2;
                    hazards.push({type: 'poison_spore', x: e.x, y: e.y, w: 15, h: 15, dx: Math.cos(angle) * 3, dy: Math.sin(angle) * 3, timer: 180});
                }
                e.justHit = false;
            }
            // Ataque: Pulsa veneno em área
            if(e.timer % 120 === 0) {
                let dist = Math.hypot(player.x - e.x, player.y - e.y);
                if(dist < 100) {
                    takeDamage();
                    addFloatingText(player.x, player.y, "ENVENENADO!", "#0a0");
                    player.poisoned = 180;
                }
            }
        }
        
        if(e.type === 'vine_monster') {
            // Mecânica: Estende vinhas que prendem o player
            if(e.timer % 200 === 0) {
                // Lança vinhas
                for(let i = 0; i < 3; i++) {
                    hazards.push({type: 'vine', x: e.x, y: e.y, targetX: player.x + (i - 1) * 40, targetY: player.y, w: 10, h: 10, timer: 180, trap: true});
                }
            }
            // Se player está preso, puxa ele
            if(player.trappedTimer > 0) {
                player.dx += (e.x - player.x) * 0.05;
            }
        }
        
        if(e.type === 'forest_spirit') {
            // Mecânica: Invisível entre árvores, cura outros inimigos
            let nearTree = platforms.some(p => p.type === 'tree' && Math.hypot(p.x - e.x, p.y - e.y) < 80);
            e.alpha = nearTree ? 0.3 : 1;
            e.invulnerable = nearTree;
            // Cura aliados próximos
            if(e.timer % 180 === 0) {
                enemies.forEach(ally => {
                    if(ally !== e && Math.hypot(ally.x - e.x, ally.y - e.y) < 150) {
                        ally.hp = Math.min(ally.hp + 1, ally.maxHp || 5);
                        spawnParticles(ally.x, ally.y, 5, "#0f0");
                    }
                });
            }
        }
        
        if(e.type === 'wild_boar') {
            // Mecânica: Carga furiosa quando vê o player
            let canSeePlayer = Math.abs(e.y - player.y) < 50 && Math.abs(e.x - player.x) < 300;
            if(canSeePlayer && !e.charging) {
                e.charging = true;
                e.chargeSpeed = 12;
                e.chargeDir = player.x > e.x ? 1 : -1;
            }
            if(e.charging) {
                e.dx = e.chargeDir * e.chargeSpeed;
                e.chargeSpeed *= 0.98;
                if(e.chargeSpeed < 3) e.charging = false;
                // Causa dano ao colidir
                if(collide(player, e)) {
                    takeDamage();
                    player.dx = e.chargeDir * 15;
                    player.dy = -8;
                }
            }
        }
        
        // 🏜️ BIOMA DESERTO
        if(e.type === 'sand_worm') {
            // Mecânica: Mergulha na areia e emerge embaixo do player
            if(!e.underground) e.underground = false;
            if(e.timer % 200 === 0) {
                e.underground = !e.underground;
                if(e.underground) {
                    e.alpha = 0;
                    e.invulnerable = true;
                    // Move para baixo do player
                    e.targetX = player.x;
                } else {
                    e.x = e.targetX;
                    e.alpha = 1;
                    e.invulnerable = false;
                    // Emerge com força
                    spawnParticles(e.x, e.y, 20, "#da0");
                    if(Math.abs(player.x - e.x) < 50) {
                        takeDamage();
                        player.dy = -15;
                    }
                }
            }
        }
        
        if(e.type === 'scorpion') {
            // Mecânica: Ataque rápido com ferrão venenoso
            if(e.timer % 120 === 0 && Math.abs(player.x - e.x) < 150) {
                // Ferrão rápido
                bullets.push({x: e.x, y: e.y, w: 8, h: 20, dx: dir * 15, dy: 0, fromPlayer: false, life: 40, type: 'stinger', poison: true});
            }
            // Anda de lado
            e.dx = Math.sin(frameCount / 30) * 2;
        }
        
        if(e.type === 'mummy') {
            // Mecânica: Lento mas invoca múmias menores ao morrer
            e.speed = 1;
            if(e.hp <= 0 && !e.spawned) {
                e.spawned = true;
                for(let i = 0; i < 3; i++) {
                    enemies.push({x: e.x + (i - 1) * 40, y: e.y, w: 20, h: 30, type: 'mini_mummy', hp: 1, timer: 0, startX: e.x, range: 100, dx: (i - 1) * 2});
                }
            }
            // Ataque: Lança bandagens que prendem
            if(e.timer % 180 === 0) {
                bullets.push({x: e.x, y: e.y, w: 15, h: 5, dx: dir * 6, dy: 0, fromPlayer: false, life: 100, type: 'bandage', trap: true});
            }
        }
        
        if(e.type === 'sand_golem') {
            // Mecânica: Cria tempestade de areia que reduz visibilidade
            if(e.timer % 300 === 0) {
                weatherType = 'sandstorm';
                weatherIntensity = 2;
                setTimeout(() => { weatherType = 'none'; }, 4000);
            }
            // Ataque: Soco de areia em área
            if(e.timer % 150 === 0) {
                spawnParticles(e.x + dir * 50, e.y, 30, "#da0");
                if(Math.abs(player.x - (e.x + dir * 50)) < 60 && Math.abs(player.y - e.y) < 60) {
                    takeDamage();
                    player.dx = dir * 10;
                }
            }
        }
        
        if(e.type === 'desert_bandit') {
            // Mecânica: Rouba moedas do player ao acertar
            if(collide(player, e) && e.timer % 60 === 0) {
                let stolen = Math.min(coinsTotal, 10);
                coinsTotal -= stolen;
                addFloatingText(e.x, e.y, "-$" + stolen, "#ff0");
                e.stolenCoins = (e.stolenCoins || 0) + stolen;
            }
            // Ataque: Adaga rápida
            if(e.timer % 90 === 0) {
                bullets.push({x: e.x, y: e.y, w: 10, h: 10, dx: dir * 12, dy: 0, fromPlayer: false, life: 60, type: 'dagger'});
            }
        }
        
        // 🌊 BIOMA OCEANO
        if(e.type === 'shark') {
            // Mecânica: Nada rápido e morde com força
            e.speed = 6;
            e.y += Math.sin(frameCount / 20) * 2;
            // Ataque: Mordida devastadora
            if(Math.hypot(player.x - e.x, player.y - e.y) < 40 && e.timer % 90 === 0) {
                takeDamage();
                takeDamage(); // Dano duplo
                addFloatingText(player.x, player.y, "MORDIDA!", "#048");
                player.bleeding = 180;
            }
        }
        
        if(e.type === 'jellyfish') {
            // Mecânica: Flutua e eletrifica ao tocar
            e.y += Math.sin(frameCount / 25 + e.timer) * 1.5;
            e.x += Math.cos(frameCount / 30) * 1;
            // Ataque: Choque elétrico em área
            if(Math.hypot(player.x - e.x, player.y - e.y) < 70) {
                if(frameCount % 30 === 0) {
                    takeDamage();
                    player.stunned = 30;
                    addFloatingText(player.x, player.y, "CHOQUE!", "#f8f");
                    spawnParticles(player.x, player.y, 10, "#ff0");
                }
            }
        }
        
        if(e.type === 'kraken') {
            // Mecânica: Tentáculos que agarram e puxam
            if(e.timer % 180 === 0) {
                for(let i = 0; i < 4; i++) {
                    enemies.push({x: e.x + (i - 1.5) * 80, y: e.y + 100, w: 20, h: 80, type: 'tentacle', hp: 2, timer: 0, parent: e, grabbing: false});
                }
            }
            // Ataque: Jato de água
            if(e.timer % 120 === 0) {
                bullets.push({x: e.x, y: e.y, w: 30, h: 30, dx: dir * 8, dy: 0, fromPlayer: false, life: 100, type: 'water_jet', knockback: 20});
            }
        }
        
        if(e.type === 'mermaid') {
            // Mecânica: Canta para confundir controles
            if(e.timer % 240 === 0) {
                player.confused = 120;
                addFloatingText(player.x, player.y, "CONFUSO!", "#0af");
            }
            // Ataque: Bolhas que flutuam
            if(e.timer % 100 === 0) {
                for(let i = 0; i < 3; i++) {
                    bullets.push({x: e.x, y: e.y, w: 15, h: 15, dx: (Math.random() - 0.5) * 4, dy: -3 - Math.random() * 3, fromPlayer: false, life: 150, type: 'bubble'});
                }
            }
        }
        
        if(e.type === 'water_elemental') {
            // Mecânica: Forma líquida - difícil de acertar
            e.alpha = 0.6 + Math.sin(frameCount / 10) * 0.3;
            if(Math.random() < 0.3) e.invulnerable = true;
            else e.invulnerable = false;
            // Ataque: Onda de água
            if(e.timer % 150 === 0) {
                hazards.push({type: 'water_wave', x: e.x, y: e.y, w: 200, h: 60, dx: dir * 5, timer: 120, knockback: 15});
            }
        }
        
        // Continue com os outros biomas...
        // (Por questão de espaço, vou adicionar alguns exemplos de cada bioma)
        
        // 🏭 BIOMA TECH
        if(e.type === 'security_bot') {
            // Mecânica: Detecta player e ativa alarme
            let detected = Math.abs(player.x - e.x) < 200;
            if(detected && !e.alarmActive) {
                e.alarmActive = true;
                // Chama reforços
                if(enemies.filter(en => en.type === 'security_bot').length < 5) {
                    enemies.push({x: e.x + 200, y: e.y, w: 30, h: 30, type: 'security_bot', hp: 2, timer: 0, startX: e.x, range: 300, dx: 2});
                }
            }
            // Ataque: Taser elétrico
            if(e.timer % 100 === 0 && detected) {
                bullets.push({x: e.x, y: e.y, w: 8, h: 8, dx: dir * 10, dy: 0, fromPlayer: false, life: 80, type: 'taser', stun: 60});
            }
        }
        
        // 🌌 BIOMA ESPAÇO
        if(e.type === 'space_pirate') {
            // Mecânica: Jetpack - voa e atira de longe
            e.y += Math.sin(frameCount / 20) * 3;
            if(e.timer % 80 === 0) {
                // Rajada de laser
                for(let i = 0; i < 3; i++) {
                    setTimeout(() => {
                        bullets.push({x: e.x, y: e.y, w: 12, h: 4, dx: dir * 15, dy: 0, fromPlayer: false, life: 100, type: 'laser'});
                    }, i * 100);
                }
            }
        }
        
        // 🎪 BIOMA CARNIVAL
        if(e.type === 'clown') {
            // Mecânica: Imprevisível - teleporta e ri
            if(e.timer % 200 === 0) {
                spawnParticles(e.x, e.y, 15, "#f0f");
                e.x = player.x + (Math.random() - 0.5) * 400;
                e.y = player.y + (Math.random() - 0.5) * 200;
                addFloatingText(e.x, e.y, "HAHAHA!", "#f00");
            }
            // Ataque: Lança tortas explosivas
            if(e.timer % 120 === 0) {
                bullets.push({x: e.x, y: e.y, w: 20, h: 20, dx: dir * 6, dy: -5, fromPlayer: false, life: 100, type: 'pie', explosive: true});
            }
        }
        
        // 😈 BIOMA INFERNO
        if(e.type === 'demon') {
            // Mecânica: Teleporta em chamas e invoca fogo
            if(e.timer % 180 === 0) {
                // Círculo de fogo
                for(let i = 0; i < 8; i++) {
                    let angle = (i / 8) * Math.PI * 2;
                    hazards.push({type: 'hellfire', x: e.x + Math.cos(angle) * 100, y: e.y + Math.sin(angle) * 100, w: 40, h: 40, timer: 180});
                }
            }
            // Ataque: Bola de fogo infernal
            if(e.timer % 100 === 0) {
                bullets.push({x: e.x, y: e.y, w: 25, h: 25, dx: dir * 7, dy: 0, fromPlayer: false, life: 120, type: 'hellfire_ball', damage: 2});
            }
        }
        
        // 😇 BIOMA CELESTIAL
        if(e.type === 'fallen_angel') {
            // Mecânica: Voa alto e lança raios divinos
            e.y = 100 + Math.sin(frameCount / 30) * 40;
            if(e.timer % 150 === 0) {
                // Raio divino do céu
                bullets.push({x: player.x, y: 0, w: 40, h: canvas.height, dx: 0, dy: 0, fromPlayer: false, life: 30, type: 'divine_ray', warning: 60});
            }
            // Ataque: Penas sagradas
            if(e.timer % 80 === 0) {
                for(let i = 0; i < 5; i++) {
                    bullets.push({x: e.x, y: e.y, w: 8, h: 15, dx: (i - 2) * 2, dy: 5, fromPlayer: false, life: 150, type: 'feather'});
                }
            }
        }
        
        if(e.type === 'seraph') {
            // Mecânica: 6 asas de fogo, velocidade alta
            e.speed = 7;
            e.y += Math.sin(frameCount / 15) * 4;
            // Ataque: Espadas flamejantes em X
            if(e.timer % 100 === 0) {
                for(let i = -1; i <= 1; i += 2) {
                    bullets.push({x: e.x, y: e.y, w: 20, h: 5, dx: dir * 10, dy: i * 5, fromPlayer: false, life: 100, type: 'flame_sword'});
                }
            }
            // Investida flamejante
            if(e.timer % 200 === 0) {
                e.dashing = true;
                e.dashSpeed = 20;
                e.dashDir = dir;
            }
            if(e.dashing) {
                e.dx = e.dashDir * e.dashSpeed;
                e.dashSpeed *= 0.9;
                if(e.dashSpeed < 3) e.dashing = false;
                // Rastro de fogo
                if(frameCount % 5 === 0) {
                    hazards.push({type: 'fire_trail', x: e.x, y: e.y, w: 20, h: 20, timer: 60});
                }
            }
        }
        
        if(e.type === 'cherub') {
            // Mecânica: Pequeno mas poderoso, cura aliados
            e.y += Math.sin(frameCount / 20) * 2;
            // Cura aliados próximos
            if(e.timer % 240 === 0) {
                enemies.forEach(ally => {
                    if(ally !== e && Math.hypot(ally.x - e.x, ally.y - e.y) < 200) {
                        ally.hp = Math.min(ally.hp + 2, ally.maxHp || 5);
                        spawnParticles(ally.x, ally.y, 8, "#faa");
                        addFloatingText(ally.x, ally.y, "+2 HP", "#faa");
                    }
                });
            }
            // Ataque: Flechas sagradas de cura (cura aliados, dano no player)
            if(e.timer % 120 === 0) {
                bullets.push({x: e.x, y: e.y, w: 8, h: 12, dx: dir * 8, dy: 0, fromPlayer: false, life: 120, type: 'holy_arrow'});
            }
        }
        
        if(e.type === 'archangel') {
            // Mecânica: Líder celestial, aumenta poder de aliados
            // Aura de poder
            if(frameCount % 60 === 0) {
                enemies.forEach(ally => {
                    if(ally !== e && Math.hypot(ally.x - e.x, ally.y - e.y) < 250) {
                        ally.empowered = 120; // Buff temporário
                        ally.damageMultiplier = 1.5;
                    }
                });
            }
            // Ataque: Espada divina com onda de choque
            if(e.timer % 150 === 0) {
                // Onda de choque
                for(let i = 0; i < 360; i += 45) {
                    let angle = (i * Math.PI) / 180;
                    bullets.push({x: e.x, y: e.y, w: 15, h: 15, dx: Math.cos(angle) * 6, dy: Math.sin(angle) * 6, fromPlayer: false, life: 100, type: 'divine_wave'});
                }
                screenShake = 10;
            }
        }
        
        if(e.type === 'divine_beast') {
            // Mecânica: Muda de forma (leão, águia, touro)
            if(!e.form) e.form = 'lion';
            if(e.timer % 300 === 0) {
                let forms = ['lion', 'eagle', 'bull'];
                e.form = forms[Math.floor(Math.random() * forms.length)];
                addFloatingText(e.x, e.y, e.form.toUpperCase() + "!", "#fa0");
            }
            
            if(e.form === 'lion') {
                // Forma leão: Velocidade e garras
                e.speed = 6;
                if(e.timer % 100 === 0) {
                    // Investida com garras
                    e.charging = true;
                    e.chargeSpeed = 15;
                }
            } else if(e.form === 'eagle') {
                // Forma águia: Voa e mergulha
                e.y = 80 + Math.sin(frameCount / 20) * 30;
                if(e.timer % 150 === 0) {
                    // Mergulho
                    e.diving = true;
                    e.diveTarget = {x: player.x, y: player.y};
                }
            } else if(e.form === 'bull') {
                // Forma touro: Tanque e carga
                e.maxHp = 8;
                if(e.timer % 180 === 0) {
                    // Carga devastadora
                    e.charging = true;
                    e.chargeSpeed = 12;
                    // Cria ondas de choque
                    if(frameCount % 10 === 0) {
                        spawnParticles(e.x, e.y + e.h, 5, "#fa0");
                    }
                }
            }
        }
        
        // 🌌 BIOMA ESPAÇO - Completar mecânicas
        if(e.type === 'asteroid') {
            // Mecânica: Flutua lentamente mas causa muito dano
            e.dx = Math.sin(frameCount / 50) * 2;
            e.dy = Math.cos(frameCount / 50) * 2;
            e.rotation = (e.rotation || 0) + 0.02;
            // Colisão devastadora
            if(collide(player, e)) {
                takeDamage();
                takeDamage(); // Dano duplo
                player.dx = (player.x - e.x) * 0.5;
                player.dy = -10;
            }
        }
        
        if(e.type === 'alien_queen') {
            // Mecânica: Põe ovos que eclodem
            if(e.timer % 300 === 0) {
                // Põe ovo
                hazards.push({type: 'alien_egg', x: e.x, y: e.y + e.h, w: 20, h: 25, timer: 180, hatchTimer: 180});
            }
            // Ataque: Ácido corrosivo
            if(e.timer % 120 === 0) {
                bullets.push({x: e.x, y: e.y, w: 15, h: 15, dx: dir * 5, dy: 3, fromPlayer: false, life: 150, type: 'acid', corrosive: true});
            }
        }
        
        if(e.type === 'cosmic_horror') {
            // Mecânica: Distorce realidade ao redor
            if(e.timer % 240 === 0) {
                // Inverte gravidade temporariamente
                gravity *= -1;
                setTimeout(() => { gravity *= -1; }, 3000);
                addFloatingText(player.x, player.y, "REALIDADE DISTORCIDA!", "#a0f");
            }
            // Ataque: Raio cósmico que atravessa paredes
            if(e.timer % 150 === 0) {
                bullets.push({x: e.x, y: e.y, w: 50, h: 10, dx: dir * 8, dy: 0, fromPlayer: false, life: 200, type: 'cosmic_ray', piercing: true});
            }
        }
        
        if(e.type === 'star_eater') {
            // Mecânica: Absorve luz, escurece área
            if(Math.hypot(player.x - e.x, player.y - e.y) < 200) {
                globalAlpha = Math.max(globalAlpha - 0.01, 0.3);
            }
            // Ataque: Explosão estelar
            if(e.timer % 200 === 0) {
                // Explosão em todas direções
                for(let i = 0; i < 12; i++) {
                    let angle = (i / 12) * Math.PI * 2;
                    bullets.push({x: e.x, y: e.y, w: 12, h: 12, dx: Math.cos(angle) * 7, dy: Math.sin(angle) * 7, fromPlayer: false, life: 120, type: 'star_fragment'});
                }
                screenShake = 15;
            }
        }
        
        // 🎪 BIOMA CARNIVAL - Completar mecânicas
        if(e.type === 'juggler') {
            // Mecânica: Malabares com 5 objetos perigosos
            if(!e.juggling) e.juggling = [];
            if(e.juggling.length < 5 && e.timer % 60 === 0) {
                e.juggling.push({type: ['bomb', 'knife', 'ball'][Math.floor(Math.random() * 3)], angle: Math.random() * Math.PI * 2});
            }
            // Atualiza posição dos objetos
            e.juggling.forEach((obj, i) => {
                obj.angle += 0.1;
            });
            // Ataque: Lança objeto aleatório
            if(e.timer % 100 === 0 && e.juggling.length > 0) {
                let obj = e.juggling.pop();
                bullets.push({x: e.x, y: e.y, w: 12, h: 12, dx: dir * 8, dy: -3, fromPlayer: false, life: 100, type: obj.type, explosive: obj.type === 'bomb'});
            }
        }
        
        if(e.type === 'strongman') {
            // Mecânica: Lento mas muito forte
            e.speed = 2;
            // Ataque: Martelo gigante com AoE
            if(e.timer % 180 === 0) {
                // Levanta martelo
                e.hammering = true;
                setTimeout(() => {
                    // Golpe
                    spawnParticles(e.x + dir * 40, e.y + e.h, 30, "#a00");
                    screenShake = 20;
                    // Dano em área
                    if(Math.abs(player.x - (e.x + dir * 40)) < 80 && Math.abs(player.y - e.y) < 80) {
                        takeDamage();
                        takeDamage(); // Dano duplo
                        player.dy = -15;
                    }
                    e.hammering = false;
                }, 1000);
            }
        }
        
        if(e.type === 'acrobat') {
            // Mecânica: Acrobacias aéreas, difícil de acertar
            if(e.timer % 120 === 0) {
                // Salto triplo
                e.dy = -18;
                e.acrobatics = 3;
            }
            if(e.acrobatics > 0 && e.dy > 0 && e.y > e.startY - 50) {
                e.dy = -15;
                e.acrobatics--;
            }
            // Ataque: Chute giratório no ar
            if(e.dy < 0 && Math.abs(player.x - e.x) < 50) {
                if(e.timer % 30 === 0) {
                    takeDamage();
                    player.dx = dir * 10;
                    addFloatingText(player.x, player.y, "CHUTE!", "#f0f");
                }
            }
        }
        
        if(e.type === 'ringmaster') {
            // Mecânica: Controla outros inimigos, aumenta stats
            // Aura de comando
            if(frameCount % 60 === 0) {
                enemies.forEach(ally => {
                    if(ally !== e && Math.hypot(ally.x - e.x, ally.y - e.y) < 300) {
                        ally.speed = (ally.speed || 2) * 1.2;
                        ally.damageMultiplier = 1.5;
                        ally.commanded = 60;
                    }
                });
            }
            // Ataque: Chicote de longo alcance
            if(e.timer % 90 === 0) {
                bullets.push({x: e.x, y: e.y, w: 60, h: 5, dx: dir * 12, dy: 0, fromPlayer: false, life: 40, type: 'whip'});
            }
        }
        
        // 😈 BIOMA INFERNO - Completar mecânicas
        if(e.type === 'hellhound') {
            // Mecânica: Muito rápido, deixa rastro de fogo
            e.speed = 8;
            if(frameCount % 15 === 0) {
                hazards.push({type: 'hellfire', x: e.x, y: e.y, w: 25, h: 25, timer: 120});
            }
            // Ataque: Mordida flamejante
            if(Math.hypot(player.x - e.x, player.y - e.y) < 40 && e.timer % 60 === 0) {
                takeDamage();
                player.burning = 180;
                addFloatingText(player.x, player.y, "QUEIMANDO!", "#f00");
            }
        }
        
        if(e.type === 'imp') {
            // Mecânica: Pequeno, ágil, difícil de acertar
            e.w = 15;
            e.h = 15;
            e.speed = 5;
            e.y += Math.sin(frameCount / 10) * 3;
            // Ataque: Tridente pequeno mas rápido
            if(e.timer % 80 === 0) {
                bullets.push({x: e.x, y: e.y, w: 8, h: 8, dx: dir * 12, dy: 0, fromPlayer: false, life: 80, type: 'trident'});
            }
        }
        
        if(e.type === 'succubus') {
            // Mecânica: Charme que inverte controles
            if(e.timer % 300 === 0 && Math.hypot(player.x - e.x, player.y - e.y) < 200) {
                player.charmed = 180;
                addFloatingText(player.x, player.y, "ENFEITIÇADO!", "#f0a");
            }
            // Ataque: Beijo da morte (projétil em forma de coração)
            if(e.timer % 150 === 0) {
                bullets.push({x: e.x, y: e.y, w: 15, h: 15, dx: dir * 6, dy: 0, fromPlayer: false, life: 120, type: 'kiss', charm: true});
            }
        }
        
        if(e.type === 'devil') {
            // Mecânica: Mini-boss com múltiplas fases
            if(!e.phase) e.phase = 1;
            if(e.hp < e.maxHp * 0.5 && e.phase === 1) {
                e.phase = 2;
                addFloatingText(e.x, e.y, "FASE 2!", "#f00");
                // Invoca imps
                for(let i = 0; i < 3; i++) {
                    enemies.push({x: e.x + (i - 1) * 60, y: e.y, w: 15, h: 15, type: 'imp', hp: 1, timer: 0, startX: e.x, range: 200, dx: 3});
                }
            }
            // Fase 1: Bolas de fogo
            if(e.phase === 1 && e.timer % 100 === 0) {
                for(let i = 0; i < 3; i++) {
                    bullets.push({x: e.x, y: e.y, w: 15, h: 15, dx: dir * (6 + i * 2), dy: (i - 1) * 3, fromPlayer: false, life: 120, type: 'hellfire_ball'});
                }
            }
            // Fase 2: Círculo de fogo + teleporte
            if(e.phase === 2) {
                if(e.timer % 150 === 0) {
                    // Teleporte
                    spawnParticles(e.x, e.y, 20, "#f00");
                    e.x = player.x + (Math.random() - 0.5) * 300;
                    e.y = player.y + (Math.random() - 0.5) * 200;
                    // Círculo de fogo
                    for(let i = 0; i < 8; i++) {
                        let angle = (i / 8) * Math.PI * 2;
                        hazards.push({type: 'hellfire', x: e.x + Math.cos(angle) * 80, y: e.y + Math.sin(angle) * 80, w: 30, h: 30, timer: 180});
                    }
                }
            }
        }
        
        // ===== UPDATE 11.0: MECÂNICAS ÚNICAS DOS NOVOS INIMIGOS =====
        
        // 👹 MINI-BOSSES
        if(e.type === 'iron_colossus') {
            // Ground Slam a cada 5 segundos
            if(e.timer % 300 === 0) {
                spawnParticles(e.x + e.w/2, e.y + e.h, 30, "#888");
                screenShake = 15;
                // Dano em área
                if(Math.abs(player.x - e.x) < 150 && Math.abs(player.y - e.y) < 100) {
                    takeDamage();
                    player.dy = -10;
                    addFloatingText(player.x, player.y, "GROUND SLAM!", "#888");
                }
            }
            // Movimento lento mas imparável
            e.x += (player.x > e.x ? 0.5 : -0.5);
        }
        
        if(e.type === 'shadow_reaper') {
            // Teleport Strike
            if(e.timer % 180 === 0) {
                spawnParticles(e.x, e.y, 15, "#111");
                e.x = player.x + (Math.random() - 0.5) * 200;
                e.y = player.y;
                spawnParticles(e.x, e.y, 15, "#f00");
                // Ataque instantâneo
                if(Math.hypot(player.x - e.x, player.y - e.y) < 60) {
                    takeDamage();
                    addFloatingText(player.x, player.y, "TELEPORT STRIKE!", "#f00");
                }
            }
        }
        
        if(e.type === 'crystal_guardian') {
            // Crystal Shield - reflete projéteis
            if(!e.shieldActive) e.shieldActive = false;
            if(e.timer % 600 === 0) e.shieldActive = !e.shieldActive;
            
            if(e.shieldActive) {
                // Reflete balas do player
                bullets.forEach(b => {
                    if(b.fromPlayer && Math.hypot(b.x - e.x, b.y - e.y) < 80) {
                        b.dx *= -1;
                        b.dy *= -1;
                        b.fromPlayer = false;
                        spawnParticles(b.x, b.y, 5, "#0ff");
                    }
                });
            }
        }
        
        if(e.type === 'flame_lord') {
            // Fire Nova - explosão circular
            if(e.timer % 240 === 0) {
                for(let i = 0; i < 12; i++) {
                    let angle = (i / 12) * Math.PI * 2;
                    bullets.push({
                        x: e.x + e.w/2, y: e.y + e.h/2,
                        w: 12, h: 12,
                        dx: Math.cos(angle) * 6,
                        dy: Math.sin(angle) * 6,
                        fromPlayer: false, life: 100, type: 'fire'
                    });
                }
                spawnParticles(e.x + e.w/2, e.y + e.h/2, 40, "#f80");
                addFloatingText(e.x, e.y, "FIRE NOVA!", "#f80");
            }
        }
        
        if(e.type === 'ice_titan') {
            // Freeze Wave
            if(e.timer % 360 === 0) {
                // Onda que congela tudo
                for(let i = 0; i < 5; i++) {
                    bullets.push({
                        x: e.x + (dir > 0 ? e.w : 0),
                        y: e.y + i * 15,
                        w: 20, h: 10,
                        dx: dir * 4, dy: 0,
                        fromPlayer: false, life: 150, type: 'ice'
                    });
                }
                addFloatingText(e.x, e.y, "FREEZE WAVE!", "#0af");
            }
        }
        
        if(e.type === 'storm_king') {
            // Lightning Storm - raios caem aleatoriamente
            if(e.timer % 300 === 0) {
                for(let i = 0; i < 5; i++) {
                    let lx = player.x + (Math.random() - 0.5) * 400;
                    hazards.push({
                        type: 'laser_v',
                        x: lx, y: 0,
                        w: 15, h: canvas.height,
                        alwaysOn: false, timer: 0, active: true, life: 60
                    });
                }
                screenShake = 10;
                addFloatingText(e.x, e.y, "LIGHTNING STORM!", "#ff0");
            }
        }
        
        if(e.type === 'void_herald') {
            // Void Rift - abre portais que sugam
            if(e.timer % 420 === 0) {
                hazards.push({
                    type: 'void_rift',
                    x: player.x, y: player.y,
                    w: 60, h: 60,
                    active: true, life: 180,
                    pull: 0.08
                });
                addFloatingText(e.x, e.y, "VOID RIFT!", "#a0f");
            }
            // Múltiplos olhos disparam
            if(e.timer % 120 === 0) {
                for(let i = 0; i < 3; i++) {
                    let angle = Math.atan2(player.y - e.y, player.x - e.x) + (i - 1) * 0.3;
                    bullets.push({
                        x: e.x + e.w/2, y: e.y + e.h/2,
                        w: 10, h: 10,
                        dx: Math.cos(angle) * 5,
                        dy: Math.sin(angle) * 5,
                        fromPlayer: false, life: 120, type: 'void'
                    });
                }
            }
        }
        
        if(e.type === 'nature_warden') {
            // Vine Prison - prende o jogador
            if(e.timer % 480 === 0 && Math.hypot(player.x - e.x, player.y - e.y) < 300) {
                player.trappedTimer = 120;
                spawnParticles(player.x, player.y, 20, "#0a0");
                addFloatingText(player.x, player.y, "VINE PRISON!", "#0a0");
            }
            // Regeneração
            if(e.timer % 180 === 0 && e.hp < 170) {
                e.hp += 5;
                spawnParticles(e.x + e.w/2, e.y, 10, "#0f0");
            }
        }
        
        if(e.type === 'tech_overlord') {
            // Drone Swarm
            if(e.timer % 360 === 0) {
                for(let i = 0; i < 4; i++) {
                    enemies.push({
                        x: e.x + (Math.random() - 0.5) * 100,
                        y: e.y - 50,
                        w: 20, h: 20,
                        type: 'drone',
                        hp: 2, timer: 0,
                        startX: e.x, startY: e.y, range: 200
                    });
                }
                addFloatingText(e.x, e.y, "DRONE SWARM!", "#0ff");
            }
        }
        
        if(e.type === 'chaos_spawn') {
            // Reality Warp - efeitos aleatórios
            if(e.timer % 300 === 0) {
                let effects = [
                    () => { gravity = 0.3; setTimeout(() => gravity = 0.6, 3000); },
                    () => { player.dx *= -1; player.dy *= -1; },
                    () => { gameSpeed = 0.5; setTimeout(() => gameSpeed = 1, 2000); },
                    () => { player.x += (Math.random() - 0.5) * 200; },
                    () => { screenShake = 20; }
                ];
                effects[Math.floor(Math.random() * effects.length)]();
                addFloatingText(e.x, e.y, "REALITY WARP!", "#f0f");
            }
        }
        
        // ⚔️ INIMIGOS ESPECIAIS
        if(e.type === 'mimic_chest') {
            // Fica parado até o player se aproximar
            if(!e.activated) e.activated = false;
            if(!e.activated && Math.hypot(player.x - e.x, player.y - e.y) < 80) {
                e.activated = true;
                e.attacking = true;
                spawnParticles(e.x, e.y, 15, "#a52");
                addFloatingText(e.x, e.y, "IT'S A TRAP!", "#f00");
            }
            if(e.activated) {
                // Persegue o player
                e.x += (player.x > e.x ? 2 : -2);
                // Ataque de mordida
                if(e.timer % 90 === 0) {
                    e.attacking = true;
                    setTimeout(() => e.attacking = false, 500);
                }
            }
        }
        
        if(e.type === 'necromancer') {
            // Invoca esqueletos
            if(e.timer % 300 === 0) {
                for(let i = 0; i < 2; i++) {
                    enemies.push({
                        x: e.x + (i === 0 ? -50 : 50),
                        y: e.y,
                        w: 30, h: 30,
                        type: 'skeleton',
                        hp: 3, timer: 0,
                        startX: e.x, range: 150, dx: 2
                    });
                }
                spawnParticles(e.x, e.y, 20, "#0a0");
                addFloatingText(e.x, e.y, "RISE!", "#0a0");
            }
        }
        
        if(e.type === 'berserker') {
            // Entra em fúria com HP baixo
            if(!e.raging) e.raging = false;
            if(e.hp <= e.maxHp / 2 && !e.raging) {
                e.raging = true;
                e.dx *= 2;
                e.damageMultiplier = 3;
                spawnParticles(e.x, e.y, 30, "#f00");
                addFloatingText(e.x, e.y, "RAGE MODE!", "#f00");
            }
            if(e.raging) {
                // Movimento errático
                if(frameCount % 30 === 0) {
                    e.dx = (Math.random() - 0.5) * 10;
                }
            }
        }
        
        if(e.type === 'sniper') {
            // Mira laser e tiro de longo alcance
            if(!e.aiming) e.aiming = false;
            if(e.timer % 180 === 0) {
                e.aiming = true;
                setTimeout(() => {
                    e.aiming = false;
                    // Tiro preciso
                    let angle = Math.atan2(player.y - e.y, player.x - e.x);
                    bullets.push({
                        x: e.x + (dir > 0 ? e.w + 40 : -40),
                        y: e.y + 15,
                        w: 8, h: 4,
                        dx: Math.cos(angle) * 20,
                        dy: Math.sin(angle) * 20,
                        fromPlayer: false, life: 200, type: 'sniper'
                    });
                    spawnParticles(e.x, e.y, 10, "#ff0");
                }, 1500);
            }
        }
        
        if(e.type === 'healer') {
            // Cura inimigos próximos
            if(!e.healing) e.healing = false;
            if(e.timer % 180 === 0) {
                e.healing = true;
                enemies.forEach(en => {
                    if(en !== e && Math.hypot(en.x - e.x, en.y - e.y) < 200) {
                        en.hp = Math.min(en.hp + 2, en.maxHp || 10);
                        spawnParticles(en.x, en.y, 5, "#0f0");
                    }
                });
                setTimeout(() => e.healing = false, 1000);
                addFloatingText(e.x, e.y, "HEALING!", "#0f0");
            }
        }
        
        if(e.type === 'shield_bearer') {
            // Escudo frontal bloqueia ataques
            bullets.forEach((b, idx) => {
                if(b.fromPlayer) {
                    let shieldSide = e.dx > 0 ? 'right' : 'left';
                    let bulletFromFront = (shieldSide === 'right' && b.x < e.x) || (shieldSide === 'left' && b.x > e.x);
                    if(bulletFromFront && Math.hypot(b.x - e.x, b.y - e.y) < 50) {
                        bullets.splice(idx, 1);
                        spawnParticles(b.x, b.y, 5, "#08f");
                    }
                }
            });
        }
        
        if(e.type === 'assassin') {
            // Invisibilidade e backstab
            if(!e.invisible) e.invisible = false;
            if(e.timer % 180 === 0) {
                e.invisible = !e.invisible;
            }
            if(e.invisible) {
                // Aproxima-se do player
                e.x += (player.x > e.x ? 3 : -3);
                e.y += (player.y > e.y ? 3 : -3);
            }
        }
        
        if(e.type === 'bomber') {
            // Explode ao morrer ou se aproximar
            let dist = Math.hypot(player.x - e.x, player.y - e.y);
            if(dist < 50 || e.hp <= 0) {
                // Explosão
                spawnParticles(e.x, e.y, 50, "#f80");
                screenShake = 15;
                if(dist < 100) {
                    takeDamage();
                    takeDamage(); // Dano massivo
                    player.dx = (player.x > e.x ? 15 : -15);
                    player.dy = -10;
                }
                e.hp = 0; // Garante que morre
            }
            // Aproxima-se do player
            e.x += (player.x > e.x ? 2 : -2);
        }
        
        if(e.type === 'illusionist') {
            // Cria clones ilusórios
            if(e.timer % 300 === 0 && !e.isClone) {
                for(let i = 0; i < 3; i++) {
                    enemies.push({
                        x: e.x + (Math.random() - 0.5) * 200,
                        y: e.y,
                        w: e.w, h: e.h,
                        type: 'illusionist',
                        isClone: true,
                        hp: 1, timer: 0,
                        startX: e.x, range: 100, dx: (Math.random() - 0.5) * 4
                    });
                }
                addFloatingText(e.x, e.y, "ILLUSION!", "#f0f");
            }
        }
        
        if(e.type === 'puppeteer') {
            // Controla a mente do jogador
            if(e.timer % 300 === 0 && Math.hypot(player.x - e.x, player.y - e.y) < 150) {
                // Inverte controles temporariamente
                let originalKeys = {...keys};
                keys["ArrowLeft"] = originalKeys["ArrowRight"];
                keys["ArrowRight"] = originalKeys["ArrowLeft"];
                keys["ArrowUp"] = originalKeys["ArrowDown"];
                keys["ArrowDown"] = originalKeys["ArrowUp"];
                
                setTimeout(() => {
                    keys = originalKeys;
                }, 3000);
                
                addFloatingText(player.x, player.y, "MIND CONTROL!", "#a0f");
            }
        }
        
        // ===== UPDATE 16.0: NOVOS TIPOS DE INIMIGOS =====
        
        if(e.type === 'sniper_enemy') {
            // Mira por 2 segundos antes de atirar
            if(!e.aimTimer) e.aimTimer = 0;
            if(e.timer % 240 === 0) {
                e.aimTimer = 120;
                e.aimX = player.x;
                e.aimY = player.y;
            }
            if(e.aimTimer > 0) {
                e.aimTimer--;
                if(e.aimTimer === 1) {
                    // Tiro super preciso
                    let angle = Math.atan2(e.aimY - e.y, e.aimX - e.x);
                    bullets.push({
                        x: e.x, y: e.y, w: 10, h: 5,
                        dx: Math.cos(angle) * 25,
                        dy: Math.sin(angle) * 25,
                        fromPlayer: false, life: 300, type: 'sniper_shot', color: '#f00'
                    });
                    spawnParticles(e.x, e.y, 15, "#f00");
                }
            }
        }
        
        if(e.type === 'healer_enemy') {
            // Cura inimigos próximos constantemente
            if(e.timer % 180 === 0) {
                let healed = 0;
                enemies.forEach(en => {
                    if(en !== e && Math.hypot(en.x - e.x, en.y - e.y) < 250 && healed < 3) {
                        en.hp = Math.min((en.hp || 10) + 3, en.maxHp || 10);
                        spawnParticles(en.x, en.y, 8, "#0f8");
                        healed++;
                    }
                });
                if(healed > 0) addFloatingText(e.x, e.y, `+${healed * 3} HP`, "#0f8");
            }
            // Foge do player
            if(Math.hypot(player.x - e.x, player.y - e.y) < 200) {
                e.x += (player.x > e.x ? -2 : 2);
            }
        }
        
        if(e.type === 'summoner_enemy') {
            // Invoca minions
            if(!e.minions) e.minions = 0;
            if(e.timer % 300 === 0 && e.minions < 3) {
                for(let i = 0; i < 2; i++) {
                    enemies.push({
                        x: e.x + (i === 0 ? -60 : 60), y: e.y,
                        w: 20, h: 20, type: 'minion', hp: 2, timer: 0,
                        startX: e.x, range: 200, dx: 2, summoner: e
                    });
                    e.minions++;
                }
                spawnParticles(e.x, e.y, 25, "#a0f");
                addFloatingText(e.x, e.y, "SUMMON!", "#a0f");
            }
        }
        
        if(e.type === 'berserker_enemy') {
            // Fica mais forte com HP baixo
            if(!e.enraged) e.enraged = false;
            let hpPercent = e.hp / (e.maxHp || 10);
            if(hpPercent < 0.3 && !e.enraged) {
                e.enraged = true;
                e.dx *= 2.5;
                e.damageMultiplier = 2.5;
                e.size = (e.size || 36) * 1.3;
                spawnParticles(e.x, e.y, 40, "#c00");
                addFloatingText(e.x, e.y, "ENRAGED!", "#c00");
                screenShake = 10;
            }
            if(e.enraged) {
                // Partículas de raiva
                if(frameCount % 5 === 0) spawnParticles(e.x, e.y, 2, "#c00");
            }
        }
        
        if(e.type === 'teleporter_enemy') {
            // Teleporta constantemente
            if(!e.teleportCooldown) e.teleportCooldown = 0;
            if(e.teleportCooldown > 0) e.teleportCooldown--;
            if(e.timer % 120 === 0 && e.teleportCooldown === 0) {
                spawnParticles(e.x, e.y, 20, "#f0f");
                let angle = Math.random() * Math.PI * 2;
                e.x = player.x + Math.cos(angle) * 300;
                e.y = player.y + Math.sin(angle) * 300;
                e.x = Math.max(50, Math.min(levelWidth - 50, e.x));
                e.y = Math.max(50, Math.min(600, e.y));
                spawnParticles(e.x, e.y, 20, "#f0f");
                e.teleportCooldown = 30;
            }
        }
        
        if(e.type === 'shield_enemy') {
            // Escudo que precisa ser quebrado
            if(!e.shieldHp) e.shieldHp = 80;
            if(!e.shieldBroken) e.shieldBroken = false;
            if(e.shieldHp <= 0 && !e.shieldBroken) {
                e.shieldBroken = true;
                spawnParticles(e.x, e.y, 30, "#09f");
                addFloatingText(e.x, e.y, "SHIELD BROKEN!", "#f00");
                e.dx *= 2; // Fica mais rápido sem escudo
            }
            // Regenera escudo após 10 segundos
            if(e.shieldBroken && e.timer % 600 === 0) {
                e.shieldHp = 80;
                e.shieldBroken = false;
                addFloatingText(e.x, e.y, "SHIELD UP!", "#09f");
            }
        }
        
        if(e.type === 'flying_fortress') {
            // Bombardeio aéreo
            if(!e.flying) e.flying = true;
            e.y = Math.sin(frameCount * 0.02) * 50 + 150; // Voa em padrão ondulado
            if(e.timer % 90 === 0) {
                // Solta 3 bombas
                for(let i = 0; i < 3; i++) {
                    setTimeout(() => {
                        bullets.push({
                            x: e.x + (i - 1) * 30, y: e.y + 30,
                            w: 15, h: 15, dx: 0, dy: 5,
                            fromPlayer: false, life: 200, type: 'bomb', color: '#888'
                        });
                    }, i * 200);
                }
            }
        }
        
        if(e.type === 'swarm_enemy') {
            // Divide em 3 ao morrer
            if(e.hp <= 0 && !e.hasSplit) {
                e.hasSplit = true;
                for(let i = 0; i < 3; i++) {
                    enemies.push({
                        x: e.x + (i - 1) * 30, y: e.y,
                        w: 10, h: 10, type: 'swarm_mini', hp: 1, timer: 0,
                        dx: (i - 1) * 3, dy: -5
                    });
                }
                spawnParticles(e.x, e.y, 20, "#fa0");
            }
        }
        
        if(e.type === 'kamikaze_enemy') {
            // Corre em direção ao player e explode
            let dist = Math.hypot(player.x - e.x, player.y - e.y);
            e.x += (player.x > e.x ? 4 : -4);
            e.y += (player.y > e.y ? 4 : -4);
            // Pisca quando próximo
            if(dist < 150) {
                e.blinking = frameCount % 10 < 5;
            }
            if(dist < 100) {
                // EXPLOSÃO!
                spawnParticles(e.x, e.y, 60, "#f00");
                screenShake = 20;
                // Dano em área
                if(dist < 100) {
                    takeDamage();
                    takeDamage();
                    player.dx = (player.x > e.x ? 20 : -20);
                    player.dy = -15;
                }
                // Dano em outros inimigos também
                enemies.forEach(en => {
                    if(en !== e && Math.hypot(en.x - e.x, en.y - e.y) < 100) {
                        en.hp -= 5;
                    }
                });
                e.hp = 0;
            }
        }
        
        }
        
        if(collide(player, e)) {
            if(e.type === 'pusher') {
                player.dx = (player.x < e.x) ? -20 : 20; player.dy = -5;
            } else if(e.type === 'void_stalker') {
                // Backstab: se o player estiver olhando para o lado oposto do inimigo
                let playerFacingEnemy = (player.x < e.x && player.facing === 1) || (player.x > e.x && player.facing === -1);
                if(!playerFacingEnemy) {
                    takeDamage(); // Dano extra (chama duas vezes para simular crítico)
                    addFloatingText(player.x, player.y, "BACKSTAB!", "#f00");
                }
                takeDamage();
            } else {
                takeDamage();
            }
        }
    });
    // MINIONS
    for(let i=minions.length-1; i>=0; i--) {
        let m = minions[i];
        m.timer++;
        m.dy += gravity; m.y += m.dy;
        if(m.y > m.startY) { m.y = m.startY; m.dy = -4; m.dx = (Math.random()>0.5?1:-1)*3; } 
        m.x += m.dx; m.life--;
        if(m.life <= 0) { minions.splice(i, 1); continue; }
        if(collide(player, m)) { takeDamage(); minions.splice(i,1); }
    }

    // BOSS SYSTEM (UNIQUE MECHANICS)
    if(boss) {
        boss.timer++;
        let dir = (player.x > boss.x) ? 1 : -1;
        
        // ===== 10 BOSSES ÉPICOS COM DESIGNS E ATAQUES ÚNICOS =====
        
        // 🐉 ANCIENT DRAGON - Boss de Fogo
        if(boss.type === 'boss_ancient_dragon') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            
            boss.attackTimer++;
            
            // Sequência 1: Voo Circular + Bolas de Fogo
            if(boss.attackPhase === 0) {
                boss.x = boss.startX + Math.cos(frameCount * 0.03) * 300;
                boss.y = 150 + Math.sin(frameCount * 0.03) * 80;
                
                if(boss.attackTimer % 40 === 0) {
                    let angle = Math.atan2(player.y - boss.y, player.x - boss.x);
                    bullets.push({
                        x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                        w: 25, h: 25, dx: Math.cos(angle) * 6, dy: Math.sin(angle) * 6,
                        fromPlayer: false, life: 120, type: 'dragon_fireball'
                    });
                }
                
                if(boss.attackTimer > 300) { boss.attackPhase = 1; boss.attackTimer = 0; }
            }
            
            // Sequência 2: Mergulho Flamejante
            else if(boss.attackPhase === 1) {
                if(boss.attackTimer < 60) {
                    boss.x += (player.x - boss.x) * 0.05;
                    boss.y = 100;
                } else if(boss.attackTimer < 90) {
                    boss.dy = 20;
                    boss.y += boss.dy;
                    spawnParticles(boss.x + boss.w/2, boss.y, 3, "#f80");
                } else {
                    boss.y = 150;
                    boss.dy = 0;
                    if(boss.attackTimer > 120) { boss.attackPhase = 2; boss.attackTimer = 0; }
                }
            }
            
            // Sequência 3: Chuva de Meteoros
            else if(boss.attackPhase === 2) {
                boss.y = 100 + Math.sin(frameCount * 0.05) * 20;
                
                if(boss.attackTimer % 15 === 0) {
                    bullets.push({
                        x: player.x + (Math.random() - 0.5) * 400,
                        y: -50, w: 30, h: 30, dx: 0, dy: 8,
                        fromPlayer: false, life: 150, type: 'meteor'
                    });
                }
                
                if(boss.attackTimer > 200) { boss.attackPhase = 3; boss.attackTimer = 0; }
            }
            
            // Sequência 4: Sopro de Fogo Horizontal
            else if(boss.attackPhase === 3) {
                boss.x += dir * 3;
                
                if(boss.attackTimer % 5 === 0) {
                    bullets.push({
                        x: boss.x + (dir > 0 ? boss.w : 0),
                        y: boss.y + boss.h/2,
                        w: 40, h: 15, dx: dir * 12, dy: 0,
                        fromPlayer: false, life: 60, type: 'flame_breath'
                    });
                }
                
                if(boss.attackTimer > 150) { boss.attackPhase = 4; boss.attackTimer = 0; }
            }
            
            // Sequência 5: Explosão de Fogo em Área
            else if(boss.attackPhase === 4) {
                boss.x += (boss.startX + 400 - boss.x) * 0.08;
                boss.y += (200 - boss.y) * 0.08;
                
                if(boss.attackTimer === 80) {
                    screenShake = 15;
                    for(let i = 0; i < 12; i++) {
                        let angle = (i / 12) * Math.PI * 2;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 20, h: 20,
                            dx: Math.cos(angle) * 8, dy: Math.sin(angle) * 8,
                            fromPlayer: false, life: 100, type: 'fire_wave'
                        });
                    }
                }
                
                if(boss.attackTimer > 120) { boss.attackPhase = 0; boss.attackTimer = 0; }
            }
        }
        
        // 💀 LICH KING - Boss Necromante
        else if(boss.type === 'boss_lich_king') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            
            boss.attackTimer++;
            
            // Sequência 1: Invocação de Esqueletos
            if(boss.attackPhase === 0) {
                boss.x += Math.sin(frameCount * 0.02) * 2;
                
                if(boss.attackTimer % 90 === 0 && enemies.length < 15) {
                    for(let i = 0; i < 3; i++) {
                        enemies.push({
                            x: boss.x + (i - 1) * 100, y: boss.y + 100,
                            w: 25, h: 25, type: 'skeleton', hp: 2,
                            dx: (Math.random() - 0.5) * 4
                        });
                    }
                }
                
                if(boss.attackTimer > 270) { boss.attackPhase = 1; boss.attackTimer = 0; }
            }
            
            // Sequência 2: Orbes Necróticos Perseguidores
            else if(boss.attackPhase === 1) {
                if(boss.attackTimer % 60 === 0) {
                    bullets.push({
                        x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                        w: 20, h: 20, dx: 0, dy: 0,
                        fromPlayer: false, life: 300, type: 'necrotic_orb',
                        homing: true
                    });
                }
                
                if(boss.attackTimer > 240) { boss.attackPhase = 2; boss.attackTimer = 0; }
            }
            
            // Sequência 3: Teletransporte + Explosão
            else if(boss.attackPhase === 2) {
                if(boss.attackTimer === 1) {
                    spawnParticles(boss.x + boss.w/2, boss.y + boss.h/2, 30, "#0a0");
                    boss.x = player.x + (Math.random() - 0.5) * 400;
                    boss.y = player.y - 200;
                    spawnParticles(boss.x + boss.w/2, boss.y + boss.h/2, 30, "#0a0");
                }
                
                if(boss.attackTimer === 40) {
                    for(let i = 0; i < 8; i++) {
                        let angle = (i / 8) * Math.PI * 2;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 15, h: 15,
                            dx: Math.cos(angle) * 6, dy: Math.sin(angle) * 6,
                            fromPlayer: false, life: 80, type: 'death_bolt'
                        });
                    }
                }
                
                if(boss.attackTimer > 80) { boss.attackPhase = 3; boss.attackTimer = 0; }
            }
            
            // Sequência 4: Zona de Morte (Área que drena vida)
            else if(boss.attackPhase === 3) {
                if(boss.attackTimer === 1) {
                    boss.deathZone = {
                        x: player.x - 150, y: player.y - 150,
                        w: 300, h: 300, timer: 180
                    };
                }
                
                if(boss.deathZone && boss.deathZone.timer > 0) {
                    boss.deathZone.timer--;
                    if(frameCount % 30 === 0 && rectIntersect(
                        player.x, player.y, player.w, player.h,
                        boss.deathZone.x, boss.deathZone.y, boss.deathZone.w, boss.deathZone.h
                    )) {
                        takeDamage();
                    }
                }
                
                if(boss.attackTimer > 200) { boss.attackPhase = 4; boss.attackTimer = 0; boss.deathZone = null; }
            }
            
            // Sequência 5: Ressurreição dos Mortos
            else if(boss.attackPhase === 4) {
                if(boss.attackTimer % 45 === 0 && enemies.length < 20) {
                    enemies.push({
                        x: boss.x + (Math.random() - 0.5) * 300,
                        y: boss.y + 80, w: 30, h: 30,
                        type: 'zombie', hp: 3, dx: (player.x > boss.x ? 2 : -2)
                    });
                }
                
                if(boss.attackTimer > 180) { boss.attackPhase = 0; boss.attackTimer = 0; }
            }
        }
        
        // 🤖 MECH DESTROYER - Boss Tecnológico
        else if(boss.type === 'boss_mech_destroyer') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            
            boss.attackTimer++;
            
            // Sequência 1: Laser Rotativo
            if(boss.attackPhase === 0) {
                if(!boss.laserAngle) boss.laserAngle = 0;
                boss.laserAngle += 0.05;
                
                if(boss.attackTimer % 3 === 0) {
                    bullets.push({
                        x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                        w: 8, h: 8,
                        dx: Math.cos(boss.laserAngle) * 10,
                        dy: Math.sin(boss.laserAngle) * 10,
                        fromPlayer: false, life: 100, type: 'laser_beam'
                    });
                }
                
                if(boss.attackTimer > 200) { boss.attackPhase = 1; boss.attackTimer = 0; }
            }
            
            // Sequência 2: Mísseis Teleguiados
            else if(boss.attackPhase === 1) {
                if(boss.attackTimer % 40 === 0) {
                    bullets.push({
                        x: boss.x + boss.w/2, y: boss.y + boss.h,
                        w: 15, h: 25, dx: 0, dy: 3,
                        fromPlayer: false, life: 250, type: 'missile',
                        homing: true, speed: 4
                    });
                }
                
                if(boss.attackTimer > 200) { boss.attackPhase = 2; boss.attackTimer = 0; }
            }
            
            // Sequência 3: Dash Elétrico
            else if(boss.attackPhase === 2) {
                if(boss.attackTimer < 60) {
                    boss.x += (player.x - boss.x) * 0.03;
                } else if(boss.attackTimer === 60) {
                    boss.dashSpeed = (player.x > boss.x ? 15 : -15);
                } else if(boss.attackTimer < 100) {
                    boss.x += boss.dashSpeed;
                    if(boss.attackTimer % 5 === 0) {
                        spawnParticles(boss.x + boss.w/2, boss.y + boss.h/2, 5, "#0ff");
                    }
                }
                
                if(boss.attackTimer > 120) { boss.attackPhase = 3; boss.attackTimer = 0; }
            }
            
            // Sequência 4: Campo de Força + Drones
            else if(boss.attackPhase === 3) {
                boss.shield = true;
                
                if(boss.attackTimer % 60 === 0 && enemies.length < 10) {
                    enemies.push({
                        x: boss.x + (Math.random() - 0.5) * 200,
                        y: boss.y - 100, w: 20, h: 20,
                        type: 'drone', hp: 1,
                        dx: (Math.random() - 0.5) * 4,
                        dy: (Math.random() - 0.5) * 4
                    });
                }
                
                if(boss.attackTimer > 180) { boss.attackPhase = 4; boss.attackTimer = 0; boss.shield = false; }
            }
            
            // Sequência 5: Sobrecarga - Explosão EMP
            else if(boss.attackPhase === 4) {
                if(boss.attackTimer === 80) {
                    screenShake = 20;
                    // EMP que desativa habilidades temporariamente
                    player.empDisabled = 180;
                    
                    for(let i = 0; i < 20; i++) {
                        let angle = (i / 20) * Math.PI * 2;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 12, h: 12,
                            dx: Math.cos(angle) * 7, dy: Math.sin(angle) * 7,
                            fromPlayer: false, life: 90, type: 'emp_wave'
                        });
                    }
                }
                
                if(boss.attackTimer > 120) { boss.attackPhase = 0; boss.attackTimer = 0; }
            }
        }
        
        // 👁️ ELDRITCH HORROR - Boss Lovecraftiano
        else if(boss.type === 'boss_eldritch_horror') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            
            boss.attackTimer++;
            
            // Movimento flutuante constante
            boss.y = boss.startY + Math.sin(frameCount * 0.02) * 50;
            
            // Sequência 1: Tentáculos Emergentes
            if(boss.attackPhase === 0) {
                if(boss.attackTimer % 50 === 0) {
                    hazards.push({
                        type: 'tentacle',
                        x: player.x - 20, y: canvas.height,
                        w: 40, h: 0, maxH: 200,
                        growing: true, timer: 0, life: 120
                    });
                }
                
                if(boss.attackTimer > 250) { boss.attackPhase = 1; boss.attackTimer = 0; }
            }
            
            // Sequência 2: Olhar da Loucura (Inverte controles)
            else if(boss.attackPhase === 1) {
                if(boss.attackTimer === 60) {
                    player.controlsInverted = 180;
                    addFloatingText(player.x, player.y - 50, "MADNESS!", "#a0f");
                }
                
                if(boss.attackTimer % 30 === 0) {
                    bullets.push({
                        x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                        w: 15, h: 15,
                        dx: (Math.random() - 0.5) * 8,
                        dy: (Math.random() - 0.5) * 8,
                        fromPlayer: false, life: 100, type: 'madness_orb'
                    });
                }
                
                if(boss.attackTimer > 200) { boss.attackPhase = 2; boss.attackTimer = 0; }
            }
            
            // Sequência 3: Portal Dimensional
            else if(boss.attackPhase === 2) {
                if(boss.attackTimer === 1) {
                    boss.portal = {
                        x: boss.x + boss.w/2 - 50,
                        y: boss.y + boss.h/2 - 50,
                        size: 0, maxSize: 100
                    };
                }
                
                if(boss.portal) {
                    if(boss.portal.size < boss.portal.maxSize) {
                        boss.portal.size += 2;
                    }
                    
                    // Suga o player
                    let dist = Math.hypot(
                        player.x - boss.portal.x,
                        player.y - boss.portal.y
                    );
                    if(dist < 300) {
                        player.dx += (boss.portal.x - player.x) * 0.02;
                        player.dy += (boss.portal.y - player.y) * 0.02;
                    }
                    
                    // Spawna inimigos do portal
                    if(boss.attackTimer % 40 === 0) {
                        enemies.push({
                            x: boss.portal.x, y: boss.portal.y,
                            w: 25, h: 25, type: 'void_spawn',
                            hp: 2, dx: (Math.random() - 0.5) * 6
                        });
                    }
                }
                
                if(boss.attackTimer > 200) { boss.attackPhase = 3; boss.attackTimer = 0; boss.portal = null; }
            }
            
            // Sequência 4: Chuva de Olhos
            else if(boss.attackPhase === 3) {
                if(boss.attackTimer % 20 === 0) {
                    bullets.push({
                        x: boss.x + (Math.random() - 0.5) * 400,
                        y: boss.y - 100, w: 20, h: 20,
                        dx: 0, dy: 4,
                        fromPlayer: false, life: 150, type: 'eye_projectile'
                    });
                }
                
                if(boss.attackTimer > 180) { boss.attackPhase = 4; boss.attackTimer = 0; }
            }
            
            // Sequência 5: Transformação - Múltiplas Formas
            else if(boss.attackPhase === 4) {
                if(boss.attackTimer % 60 === 0) {
                    boss.currentForm = (boss.currentForm || 0) + 1;
                    if(boss.currentForm > 3) boss.currentForm = 0;
                    
                    spawnParticles(boss.x + boss.w/2, boss.y + boss.h/2, 40, "#a0f");
                }
                
                // Cada forma ataca diferente
                if(boss.attackTimer % 30 === 0) {
                    let angle = Math.atan2(player.y - boss.y, player.x - boss.x);
                    bullets.push({
                        x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                        w: 18, h: 18,
                        dx: Math.cos(angle) * 7, dy: Math.sin(angle) * 7,
                        fromPlayer: false, life: 100, type: 'eldritch_blast'
                    });
                }
                
                if(boss.attackTimer > 240) { boss.attackPhase = 0; boss.attackTimer = 0; }
            }
        }
        
        // Continuar com os outros 6 bosses épicos...
        // (Por questão de espaço, vou adicionar versões resumidas dos outros)
        
        // ⚡ CELESTIAL EMPEROR - Boss Celestial
        else if(boss.type === 'boss_celestial_emperor') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            
            boss.attackTimer++;
            boss.y = boss.startY + Math.sin(frameCount * 0.03) * 30;
            
            // Sequência 1: Raios Divinos
            if(boss.attackPhase === 0) {
                if(boss.attackTimer % 50 === 0) {
                    bullets.push({
                        x: player.x, y: -50, w: 15, h: 200,
                        dx: 0, dy: 15, fromPlayer: false, life: 100, type: 'divine_ray'
                    });
                }
                if(boss.attackTimer > 250) { boss.attackPhase = 1; boss.attackTimer = 0; }
            }
            // Sequência 2: Espadas Celestiais
            else if(boss.attackPhase === 1) {
                if(boss.attackTimer % 30 === 0) {
                    for(let i = 0; i < 3; i++) {
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y,
                            w: 10, h: 30, dx: (i - 1) * 4, dy: 8,
                            fromPlayer: false, life: 120, type: 'celestial_sword'
                        });
                    }
                }
                if(boss.attackTimer > 180) { boss.attackPhase = 2; boss.attackTimer = 0; }
            }
            // Sequência 3: Aura Sagrada (Cura o boss)
            else if(boss.attackPhase === 2) {
                if(boss.attackTimer === 60) {
                    boss.hp = Math.min(boss.maxHp, boss.hp + 50);
                    addFloatingText(boss.x, boss.y, "+50 HP", "#ff0");
                    spawnParticles(boss.x + boss.w/2, boss.y + boss.h/2, 50, "#ff0");
                }
                if(boss.attackTimer > 120) { boss.attackPhase = 3; boss.attackTimer = 0; }
            }
            // Sequência 4: Julgamento Final
            else if(boss.attackPhase === 3) {
                if(boss.attackTimer === 80) {
                    for(let i = 0; i < 16; i++) {
                        let angle = (i / 16) * Math.PI * 2;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 15, h: 15, dx: Math.cos(angle) * 9, dy: Math.sin(angle) * 9,
                            fromPlayer: false, life: 100, type: 'judgment_orb'
                        });
                    }
                }
                if(boss.attackTimer > 140) { boss.attackPhase = 4; boss.attackTimer = 0; }
            }
            // Sequência 5: Descida Divina
            else if(boss.attackPhase === 4) {
                boss.y += 3;
                if(boss.attackTimer % 10 === 0) {
                    spawnParticles(boss.x + boss.w/2, boss.y + boss.h, 5, "#fff");
                }
                if(boss.y > 350) {
                    screenShake = 10;
                    if(Math.abs(player.x - boss.x) < 150) takeDamage();
                    boss.y = boss.startY;
                    boss.attackPhase = 0;
                    boss.attackTimer = 0;
                }
            }
        }
        
        // 🔥 INFERNAL TYRANT - Boss do Inferno
        else if(boss.type === 'boss_infernal_tyrant') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            
            boss.attackTimer++;
            
            // Sequência 1: Círculo de Fogo
            if(boss.attackPhase === 0) {
                if(boss.attackTimer === 60) {
                    for(let i = 0; i < 8; i++) {
                        hazards.push({
                            type: 'fire_pillar',
                            x: boss.x + Math.cos(i / 8 * Math.PI * 2) * 200,
                            y: canvas.height - 100, w: 40, h: 100,
                            timer: 0, life: 180
                        });
                    }
                }
                if(boss.attackTimer > 200) { boss.attackPhase = 1; boss.attackTimer = 0; }
            }
            // Sequência 2: Bolas de Fogo Triplas
            else if(boss.attackPhase === 1) {
                if(boss.attackTimer % 40 === 0) {
                    for(let i = -1; i <= 1; i++) {
                        let angle = Math.atan2(player.y - boss.y, player.x - boss.x) + i * 0.3;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 20, h: 20, dx: Math.cos(angle) * 7, dy: Math.sin(angle) * 7,
                            fromPlayer: false, life: 120, type: 'hellfire'
                        });
                    }
                }
                if(boss.attackTimer > 200) { boss.attackPhase = 2; boss.attackTimer = 0; }
            }
            // Sequência 3: Invocação de Demônios
            else if(boss.attackPhase === 2) {
                if(boss.attackTimer % 60 === 0 && enemies.length < 15) {
                    enemies.push({
                        x: boss.x + (Math.random() - 0.5) * 200,
                        y: boss.y + 80, w: 30, h: 30,
                        type: 'demon_minion', hp: 3, dx: (player.x > boss.x ? 3 : -3)
                    });
                }
                if(boss.attackTimer > 240) { boss.attackPhase = 3; boss.attackTimer = 0; }
            }
            // Sequência 4: Dash Flamejante
            else if(boss.attackPhase === 3) {
                if(boss.attackTimer < 60) {
                    boss.x += (player.x - boss.x) * 0.04;
                } else if(boss.attackTimer === 60) {
                    boss.dashDir = player.x > boss.x ? 1 : -1;
                } else if(boss.attackTimer < 100) {
                    boss.x += boss.dashDir * 15;
                    if(boss.attackTimer % 3 === 0) {
                        spawnParticles(boss.x + boss.w/2, boss.y + boss.h/2, 3, "#f80");
                    }
                }
                if(boss.attackTimer > 120) { boss.attackPhase = 4; boss.attackTimer = 0; }
            }
            // Sequência 5: Erupção Infernal
            else if(boss.attackPhase === 4) {
                if(boss.attackTimer % 20 === 0) {
                    bullets.push({
                        x: player.x + (Math.random() - 0.5) * 300,
                        y: canvas.height, w: 30, h: 30,
                        dx: 0, dy: -12, fromPlayer: false, life: 100, type: 'lava_burst'
                    });
                }
                if(boss.attackTimer > 160) { boss.attackPhase = 0; boss.attackTimer = 0; }
            }
        }
        
        // 🌊 OCEAN LEVIATHAN - Boss Aquático
        else if(boss.type === 'boss_ocean_leviathan') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            
            boss.attackTimer++;
            boss.y = boss.startY + Math.sin(frameCount * 0.04) * 40;
            
            // Sequência 1: Ondas Tsunami
            if(boss.attackPhase === 0) {
                if(boss.attackTimer % 80 === 0) {
                    hazards.push({
                        type: 'water_wave',
                        x: boss.x < player.x ? 0 : canvas.width + cameraX,
                        y: 300, w: 100, h: 150,
                        dx: boss.x < player.x ? 8 : -8, life: 200
                    });
                }
                if(boss.attackTimer > 240) { boss.attackPhase = 1; boss.attackTimer = 0; }
            }
            // Sequência 2: Jatos de Água
            else if(boss.attackPhase === 1) {
                if(boss.attackTimer % 25 === 0) {
                    bullets.push({
                        x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                        w: 12, h: 12, dx: (player.x - boss.x) / 30, dy: (player.y - boss.y) / 30,
                        fromPlayer: false, life: 150, type: 'water_jet'
                    });
                }
                if(boss.attackTimer > 200) { boss.attackPhase = 2; boss.attackTimer = 0; }
            }
            // Sequência 3: Redemoinho
            else if(boss.attackPhase === 2) {
                if(boss.attackTimer === 1) {
                    boss.whirlpool = {
                        x: player.x - 100, y: player.y - 100,
                        w: 200, h: 200, strength: 0.03
                    };
                }
                if(boss.whirlpool) {
                    let dist = Math.hypot(player.x - boss.whirlpool.x - 100, player.y - boss.whirlpool.y - 100);
                    if(dist < 200) {
                        player.dx += (boss.whirlpool.x + 100 - player.x) * boss.whirlpool.strength;
                        player.dy += (boss.whirlpool.y + 100 - player.y) * boss.whirlpool.strength;
                    }
                }
                if(boss.attackTimer > 180) { boss.attackPhase = 3; boss.attackTimer = 0; boss.whirlpool = null; }
            }
            // Sequência 4: Mergulho
            else if(boss.attackPhase === 3) {
                if(boss.attackTimer < 40) {
                    boss.y += 8;
                } else if(boss.attackTimer < 100) {
                    boss.x = player.x - 50;
                } else if(boss.attackTimer < 140) {
                    boss.y -= 8;
                }
                if(boss.attackTimer > 150) { boss.attackPhase = 4; boss.attackTimer = 0; }
            }
            // Sequência 5: Chuva Ácida
            else if(boss.attackPhase === 4) {
                if(boss.attackTimer % 15 === 0) {
                    bullets.push({
                        x: cameraX + Math.random() * canvas.width,
                        y: -20, w: 10, h: 20, dx: 0, dy: 6,
                        fromPlayer: false, life: 150, type: 'acid_rain'
                    });
                }
                if(boss.attackTimer > 180) { boss.attackPhase = 5; boss.attackTimer = 0; }
            }
            // Sequência 6: Bolhas Venenosas
            else if(boss.attackPhase === 5) {
                if(boss.attackTimer % 40 === 0) {
                    for(let i = 0; i < 5; i++) {
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 20, h: 20,
                            dx: (Math.random() - 0.5) * 4,
                            dy: -8 + Math.random() * 4,
                            fromPlayer: false, life: 250, type: 'poison_bubble',
                            floating: true
                        });
                    }
                }
                if(boss.attackTimer > 200) { boss.attackPhase = 6; boss.attackTimer = 0; }
            }
            // Sequência 7: Maré Alta
            else if(boss.attackPhase === 6) {
                if(boss.attackTimer === 1) {
                    boss.waterLevel = 400;
                }
                if(boss.waterLevel > 200) {
                    boss.waterLevel -= 2;
                }
                // Jogador afunda se tocar a água
                if(player.y + player.h > boss.waterLevel) {
                    player.dy += 0.5; // Afunda
                }
                if(boss.attackTimer > 200) { boss.attackPhase = 7; boss.attackTimer = 0; boss.waterLevel = 400; }
            }
            // Sequência 8: Tentáculos Giratórios
            else if(boss.attackPhase === 7) {
                if(!boss.tentacleAngle) boss.tentacleAngle = 0;
                boss.tentacleAngle += 0.1;
                
                if(boss.attackTimer % 10 === 0) {
                    for(let i = 0; i < 4; i++) {
                        let angle = boss.tentacleAngle + (i / 4) * Math.PI * 2;
                        let tentX = boss.x + boss.w/2 + Math.cos(angle) * 100;
                        let tentY = boss.y + boss.h/2 + Math.sin(angle) * 100;
                        
                        if(Math.hypot(player.x - tentX, player.y - tentY) < 30) {
                            takeDamage();
                        }
                    }
                }
                if(boss.attackTimer > 180) { boss.attackPhase = 8; boss.attackTimer = 0; boss.tentacleAngle = 0; }
            }
            // Sequência 9: Leviatã Completo
            else if(boss.attackPhase === 8) {
                // Combina múltiplos ataques
                if(boss.attackTimer % 30 === 0) {
                    // Jatos de água
                    bullets.push({
                        x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                        w: 15, h: 15,
                        dx: (player.x - boss.x) / 25, dy: (player.y - boss.y) / 25,
                        fromPlayer: false, life: 180, type: 'leviathan_jet'
                    });
                }
                if(boss.attackTimer % 50 === 0) {
                    // Tsunami
                    hazards.push({
                        type: 'leviathan_wave',
                        x: boss.x < player.x ? -100 : canvas.width + cameraX + 100,
                        y: 250, w: 120, h: 200,
                        dx: boss.x < player.x ? 10 : -10,
                        life: 250
                    });
                }
                boss.y = boss.startY + Math.sin(frameCount * 0.06) * 60;
                if(boss.attackTimer > 250) { boss.attackPhase = 9; boss.attackTimer = 0; }
            }
            // Sequência 10: Fúria do Oceano (Final)
            else if(boss.attackPhase === 9) {
                // Ataque final devastador
                if(boss.attackTimer % 20 === 0) {
                    // Múltiplos jatos
                    for(let i = 0; i < 3; i++) {
                        let angle = Math.atan2(player.y - boss.y, player.x - boss.x) + (i - 1) * 0.4;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 18, h: 18,
                            dx: Math.cos(angle) * 10, dy: Math.sin(angle) * 10,
                            fromPlayer: false, life: 200, type: 'ocean_fury'
                        });
                    }
                }
                if(boss.attackTimer % 15 === 0) {
                    // Chuva ácida
                    bullets.push({
                        x: cameraX + Math.random() * canvas.width,
                        y: -20, w: 12, h: 22, dx: 0, dy: 8,
                        fromPlayer: false, life: 150, type: 'fury_acid'
                    });
                }
                if(boss.attackTimer % 60 === 0) {
                    // Redemoinho
                    let dist = Math.hypot(player.x - (boss.x + boss.w/2), player.y - (boss.y + boss.h/2));
                    if(dist < 300) {
                        player.dx += (boss.x + boss.w/2 - player.x) * 0.04;
                        player.dy += (boss.y + boss.h/2 - player.y) * 0.04;
                    }
                }
                boss.x += Math.sin(frameCount * 0.08) * 5;
                boss.y = boss.startY + Math.cos(frameCount * 0.08) * 70;
                if(boss.attackTimer > 300) { boss.attackPhase = 0; boss.attackTimer = 0; }
            }
        }
        
        // 🌌 VOID EMPEROR - Boss do Vazio (NOVO)
        else if(boss.type === 'boss_void_emperor') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            if(!boss.voidRifts) boss.voidRifts = [];
            
            boss.attackTimer++;
            
            // Ataque 1: Fendas do Vazio
            if(boss.attackPhase === 0) {
                if(boss.attackTimer % 60 === 0) {
                    boss.voidRifts.push({
                        x: player.x + (Math.random() - 0.5) * 300,
                        y: player.y + (Math.random() - 0.5) * 200,
                        w: 40, h: 80, life: 180, growing: true
                    });
                }
                // Fendas puxam o jogador
                boss.voidRifts.forEach(rift => {
                    let dist = Math.hypot(player.x - rift.x, player.y - rift.y);
                    if(dist < 150) {
                        player.dx += (rift.x - player.x) * 0.03;
                        player.dy += (rift.y - player.y) * 0.03;
                    }
                });
                if(boss.attackTimer > 240) { boss.attackPhase = 1; boss.attackTimer = 0; boss.voidRifts = []; }
            }
            // Ataque 2: Esferas do Vazio
            else if(boss.attackPhase === 1) {
                if(boss.attackTimer % 30 === 0) {
                    for(let i = 0; i < 8; i++) {
                        let angle = (i / 8) * Math.PI * 2;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 22, h: 22,
                            dx: Math.cos(angle) * 5, dy: Math.sin(angle) * 5,
                            fromPlayer: false, life: 200, type: 'void_sphere'
                        });
                    }
                }
                if(boss.attackTimer > 180) { boss.attackPhase = 2; boss.attackTimer = 0; }
            }
            // Ataque 3: Teletransporte Sombrio
            else if(boss.attackPhase === 2) {
                if(boss.attackTimer % 50 === 0) {
                    // Boss teletransporta
                    boss.x = player.x + (Math.random() - 0.5) * 400;
                    boss.y = 150 + Math.random() * 100;
                    screenShake = 5;
                    
                    // Explosão ao aparecer
                    for(let i = 0; i < 6; i++) {
                        let angle = (i / 6) * Math.PI * 2;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 18, h: 18,
                            dx: Math.cos(angle) * 7, dy: Math.sin(angle) * 7,
                            fromPlayer: false, life: 120, type: 'void_burst'
                        });
                    }
                }
                if(boss.attackTimer > 200) { boss.attackPhase = 3; boss.attackTimer = 0; }
            }
            // Ataque 4: Correntes do Vazio
            else if(boss.attackPhase === 3) {
                if(boss.attackTimer % 40 === 0) {
                    bullets.push({
                        x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                        w: 15, h: 15,
                        dx: (player.x - boss.x) / 35, dy: (player.y - boss.y) / 35,
                        fromPlayer: false, life: 250, type: 'void_chain',
                        homing: true, speed: 4
                    });
                }
                if(boss.attackTimer > 200) { boss.attackPhase = 4; boss.attackTimer = 0; }
            }
            // Ataque 5: Buraco Negro
            else if(boss.attackPhase === 4) {
                if(boss.attackTimer === 1) {
                    boss.blackHole = {
                        x: boss.x + boss.w/2 - 75,
                        y: boss.y + boss.h/2 - 75,
                        w: 150, h: 150, strength: 0.05
                    };
                }
                if(boss.blackHole) {
                    let dist = Math.hypot(player.x - (boss.blackHole.x + 75), player.y - (boss.blackHole.y + 75));
                    if(dist < 250) {
                        player.dx += (boss.blackHole.x + 75 - player.x) * boss.blackHole.strength;
                        player.dy += (boss.blackHole.y + 75 - player.y) * boss.blackHole.strength;
                    }
                }
                if(boss.attackTimer > 220) { boss.attackPhase = 5; boss.attackTimer = 0; boss.blackHole = null; }
            }
            // Ataque 6-10: Continuar padrão similar
            else if(boss.attackPhase >= 5) {
                // Combo final
                if(boss.attackTimer % 25 === 0) {
                    bullets.push({
                        x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                        w: 20, h: 20,
                        dx: (player.x - boss.x) / 30, dy: (player.y - boss.y) / 30,
                        fromPlayer: false, life: 180, type: 'void_final'
                    });
                }
                boss.x += Math.sin(frameCount * 0.1) * 4;
                boss.y = 150 + Math.cos(frameCount * 0.1) * 50;
                if(boss.attackTimer > 250) { boss.attackPhase = 0; boss.attackTimer = 0; }
            }
        }
        
        // 🌟 COSMIC GUARDIAN - Boss Cósmico (NOVO)
        else if(boss.type === 'boss_cosmic_guardian') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            if(!boss.stars) boss.stars = [];
            
            boss.attackTimer++;
            
            // Ataque 1: Chuva de Estrelas
            if(boss.attackPhase === 0) {
                if(boss.attackTimer % 20 === 0) {
                    bullets.push({
                        x: cameraX + Math.random() * canvas.width,
                        y: -50, w: 20, h: 20, dx: 0, dy: 10,
                        fromPlayer: false, life: 180, type: 'cosmic_star'
                    });
                }
                if(boss.attackTimer > 200) { boss.attackPhase = 1; boss.attackTimer = 0; }
            }
            // Ataque 2: Constelação Orbital
            else if(boss.attackPhase === 1) {
                if(boss.attackTimer === 1) {
                    boss.stars = [];
                    for(let i = 0; i < 12; i++) {
                        boss.stars.push({
                            angle: (i / 12) * Math.PI * 2,
                            distance: 150
                        });
                    }
                }
                boss.stars.forEach(star => {
                    star.angle += 0.08;
                    let starX = boss.x + boss.w/2 + Math.cos(star.angle) * star.distance;
                    let starY = boss.y + boss.h/2 + Math.sin(star.angle) * star.distance;
                    
                    if(Math.hypot(player.x - starX, player.y - starY) < 25) {
                        takeDamage();
                    }
                });
                if(boss.attackTimer > 220) { boss.attackPhase = 2; boss.attackTimer = 0; boss.stars = []; }
            }
            // Ataque 3-10: Padrões cósmicos variados
            else if(boss.attackPhase >= 2) {
                if(boss.attackTimer % 30 === 0) {
                    for(let i = 0; i < 6; i++) {
                        let angle = (i / 6) * Math.PI * 2 + frameCount * 0.05;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 18, h: 18,
                            dx: Math.cos(angle) * 6, dy: Math.sin(angle) * 6,
                            fromPlayer: false, life: 200, type: 'cosmic_ray'
                        });
                    }
                }
                boss.y = 150 + Math.sin(frameCount * 0.05) * 60;
                if(boss.attackTimer > 250) { boss.attackPhase = 0; boss.attackTimer = 0; }
            }
        }
        
        // 🗿 STONE COLOSSUS - Boss de Pedra (NOVO)
        else if(boss.type === 'boss_stone_colossus') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            if(!boss.armored) boss.armored = false;
            
            boss.attackTimer++;
            
            // Ataque 1: Punho Esmagador
            if(boss.attackPhase === 0) {
                if(boss.attackTimer % 80 === 0) {
                    screenShake = 15;
                    // Ondas de choque
                    for(let i = 0; i < 2; i++) {
                        hazards.push({
                            type: 'stone_shockwave',
                            x: boss.x + boss.w/2,
                            y: 400, w: 100, h: 60,
                            dx: i === 0 ? -12 : 12,
                            life: 150
                        });
                    }
                }
                if(boss.attackTimer > 240) { boss.attackPhase = 1; boss.attackTimer = 0; }
            }
            // Ataque 2: Lançamento de Rochas
            else if(boss.attackPhase === 1) {
                if(boss.attackTimer % 35 === 0) {
                    bullets.push({
                        x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                        w: 40, h: 40,
                        dx: (player.x - boss.x) / 25, dy: (player.y - boss.y) / 25 - 5,
                        fromPlayer: false, life: 200, type: 'stone_boulder'
                    });
                }
                if(boss.attackTimer > 210) { boss.attackPhase = 2; boss.attackTimer = 0; }
            }
            // Ataque 3-10: Padrões de pedra variados
            else if(boss.attackPhase >= 2) {
                if(boss.attackTimer % 40 === 0) {
                    // Estalagmites
                    hazards.push({
                        type: 'stone_spike',
                        x: player.x + (Math.random() - 0.5) * 200,
                        y: 400, w: 35, h: 0, targetH: 160,
                        growing: true, life: 120
                    });
                }
                boss.x += (player.x - boss.x) * 0.02;
                if(boss.attackTimer > 260) { boss.attackPhase = 0; boss.attackTimer = 0; }
            }
        }
        
        // Continuar com os outros bosses épicos restantes...
        
        // --- BOSS NIVEL 10: O GRANADEIRO (Pula, Voa, Granadas) ---
        else if(boss.type === 'level10') {
            if(boss.state === 'idle') {
                boss.x += boss.dx;
                if(boss.x > boss.startX + 300 || boss.x < boss.startX - 300) boss.dx *= -1;
                if(boss.timer > 60) { 
                    // Random state: Jump, Fly, or Shoot
                    let r = Math.random();
                    if(r < 0.33) { boss.state = 'jump'; boss.dy = -15; boss.dx = dir * 5; }
                    else if(r < 0.66) { boss.state = 'fly'; boss.dy = -10; }
                    else { boss.state = 'shoot'; }
                    boss.timer = 0;
                }
            }
            else if (boss.state === 'jump') {
                boss.dy += gravity;
                boss.y += boss.dy; boss.x += boss.dx;
                if(boss.y > 350) { boss.y = 350; boss.dy = 0; boss.state = 'idle'; boss.dx = 0; }
            }
            else if (boss.state === 'fly') {
                boss.y = 150 + Math.sin(frameCount/20)*50;
                if(boss.timer % 40 === 0) bullets.push({x:boss.x+boss.w/2, y:boss.y+boss.h, w:12, h:12, dx:0, dy:5, fromPlayer:false, life:100, type:'grenade'});
                if(boss.timer > 120) { boss.state = 'idle'; boss.y = 250; boss.timer = 0; }
            }
            else if (boss.state === 'shoot') {
                if(boss.timer % 15 === 0) bullets.push({x:boss.x, y:boss.y+25, w:15, h:15, dx:dir*8, dy:0, fromPlayer:false, life:80, type:'normal'});
                if(boss.timer > 60) { boss.state = 'idle'; boss.timer = 0; }
            }
        }
        
        // --- BOSS NIVEL 100: O SUPREMO (Smash, Laser, Dynamite) ---
        else if (boss.type === 'level100') {
            if(boss.state === 'idle') {
                boss.x += boss.dx;
                if(boss.x > boss.startX + 400 || boss.x < boss.startX - 400) boss.dx *= -1;
                if(boss.timer > 80) { 
                    let r = Math.random();
                    if(r < 0.25) boss.state = 'dash_down';
                    else if(r < 0.5) boss.state = 'laser_beam';
                    else if(r < 0.75) boss.state = 'dynamite_rain';
                    else boss.state = 'fly_fast';
                    boss.timer = 0; 
                }
            }
            else if (boss.state === 'dash_down') {
                // Move towards player X fast
                boss.x += (player.x - boss.x) * 0.15;
                if(Math.abs(player.x - boss.x) < 50) {
                    // SMASH
                    boss.dy = 25;
                    boss.state = 'smashing';
                }
            }
            else if (boss.state === 'smashing') {
                boss.y += boss.dy;
                if(boss.y > 300) {
                    // Ground Pound Impact
                    spawnParticles(boss.x+boss.w/2, boss.y+boss.h, 30, "#f00");
                    // Check AoE
                    if(Math.abs(player.x - boss.x) < 200) takeDamage();
                    boss.y = 100; // Reset height
                    boss.state = 'idle';
                    boss.dy = 0;
                }
            }
            else if (boss.state === 'laser_beam') {
                // Warning line
                if(boss.timer > 60) {
                    // Fire
                    bullets.push({x:boss.x+boss.w/2, y:boss.y+boss.h/2, w:400, h:10, dx:dir*15, dy:0, fromPlayer:false, life:30, type:'boss_laser'});
                    boss.state = 'idle'; boss.timer = 0;
                }
            }
            else if (boss.state === 'dynamite_rain') {
                if(boss.timer % 20 === 0) {
                    bullets.push({x: player.x + (Math.random()*400 - 200), y: boss.y, w:15, h:20, dx:0, dy:2, fromPlayer:false, life:180, type:'dynamite'});
                }
                if(boss.timer > 100) { boss.state = 'idle'; boss.timer = 0; }
            }
            else if (boss.state === 'fly_fast') {
                boss.y = 100 + Math.sin(frameCount/10)*30;
                boss.x += dir * 12;
                if(boss.timer % 10 === 0) spawnParticles(boss.x, boss.y+boss.h, 2, "#f80");
                if(boss.timer > 80) { boss.state = 'idle'; boss.timer = 0; }
            }
        }
        
        // ===== 🔥 BOSSES LENDÁRIOS (2% de chance a cada 10 fases) =====
        
        // 🔥 LEGENDARY PHOENIX - Fênix Imortal (Fases 20-40)
        else if(boss.type === 'legendary_phoenix') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            if(!boss.rebirths) boss.rebirths = 0;
            
            boss.attackTimer++;
            
            // Mecânica Especial: Renascimento (3 vidas)
            if(boss.hp <= 0 && boss.rebirths < 2) {
                boss.rebirths++;
                boss.hp = boss.maxHp * 0.5;
                screenShake = 20;
                addFloatingText(boss.x, boss.y, "🔥 RENASCEU! 🔥", "#f80");
                for(let i = 0; i < 20; i++) spawnParticles(boss.x + boss.w/2, boss.y + boss.h/2, 5, "#f80");
            }
            
            // Ataque 1: Voo em Espiral + Penas Flamejantes
            if(boss.attackPhase === 0) {
                boss.x = boss.startX + Math.cos(frameCount * 0.05) * 250;
                boss.y = 150 + Math.sin(frameCount * 0.05) * 100;
                if(boss.attackTimer % 20 === 0) {
                    for(let i = 0; i < 8; i++) {
                        let angle = (i / 8) * Math.PI * 2 + frameCount * 0.1;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 15, h: 15, dx: Math.cos(angle) * 5, dy: Math.sin(angle) * 5,
                            fromPlayer: false, life: 150, type: 'phoenix_feather'
                        });
                    }
                }
                if(boss.attackTimer > 200) { boss.attackPhase = 1; boss.attackTimer = 0; }
            }
            // Ataque 2: Mergulho Flamejante em Cruz
            else if(boss.attackPhase === 1) {
                if(boss.attackTimer < 40) {
                    boss.x += (player.x - boss.x) * 0.06;
                    boss.y = 80;
                } else if(boss.attackTimer < 80) {
                    boss.y += 15;
                    if(boss.attackTimer % 5 === 0) spawnParticles(boss.x + boss.w/2, boss.y, 3, "#f80");
                } else if(boss.attackTimer === 80) {
                    screenShake = 10;
                    for(let i = 0; i < 4; i++) {
                        let angle = (i / 4) * Math.PI * 2;
                        for(let j = 0; j < 5; j++) {
                            bullets.push({
                                x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                                w: 20, h: 20,
                                dx: Math.cos(angle) * (3 + j * 2),
                                dy: Math.sin(angle) * (3 + j * 2),
                                fromPlayer: false, life: 120, type: 'fire_cross'
                            });
                        }
                    }
                }
                if(boss.attackTimer > 120) { boss.attackPhase = 2; boss.attackTimer = 0; }
            }
            // Ataque 3: Tornado de Fogo
            else if(boss.attackPhase === 2) {
                boss.y = 150 + Math.sin(frameCount * 0.08) * 30;
                if(boss.attackTimer % 10 === 0) {
                    let spiralAngle = (boss.attackTimer / 10) * 0.5;
                    let radius = 50 + (boss.attackTimer % 100);
                    bullets.push({
                        x: boss.x + boss.w/2 + Math.cos(spiralAngle) * radius,
                        y: boss.y + boss.h/2 + Math.sin(spiralAngle) * radius,
                        w: 18, h: 18, dx: Math.cos(spiralAngle) * 3, dy: Math.sin(spiralAngle) * 3,
                        fromPlayer: false, life: 180, type: 'fire_tornado'
                    });
                }
                if(boss.attackTimer > 180) { boss.attackPhase = 3; boss.attackTimer = 0; }
            }
            // Ataque 4: Chuva de Meteoros Flamejantes
            else if(boss.attackPhase === 3) {
                boss.x += dir * 4;
                if(boss.attackTimer % 12 === 0) {
                    bullets.push({
                        x: player.x + (Math.random() - 0.5) * 500,
                        y: -50, w: 35, h: 35, dx: 0, dy: 10,
                        fromPlayer: false, life: 150, type: 'fire_meteor'
                    });
                }
                if(boss.attackTimer > 150) { boss.attackPhase = 4; boss.attackTimer = 0; }
            }
            // Ataque 5: Explosão Solar
            else if(boss.attackPhase === 4) {
                boss.x += (boss.startX + 400 - boss.x) * 0.1;
                boss.y += (200 - boss.y) * 0.1;
                if(boss.attackTimer === 100) {
                    screenShake = 25;
                    for(let i = 0; i < 24; i++) {
                        let angle = (i / 24) * Math.PI * 2;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 25, h: 25,
                            dx: Math.cos(angle) * 10, dy: Math.sin(angle) * 10,
                            fromPlayer: false, life: 120, type: 'solar_flare'
                        });
                    }
                }
                if(boss.attackTimer > 140) { boss.attackPhase = 0; boss.attackTimer = 0; }
            }
        }
        
        // 🌊 LEGENDARY KRAKEN - Leviatã das Profundezas (Fases 50-90)
        else if(boss.type === 'legendary_kraken') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            if(!boss.tentacles) boss.tentacles = [];
            
            boss.attackTimer++;
            boss.y = boss.startY + Math.sin(frameCount * 0.03) * 50;
            
            // Ataque 1: Invocação de Tentáculos
            if(boss.attackPhase === 0) {
                if(boss.attackTimer === 1) {
                    boss.tentacles = [];
                    for(let i = 0; i < 6; i++) {
                        boss.tentacles.push({
                            x: boss.x + (i - 2.5) * 80,
                            y: 450,
                            targetY: 300 - i * 20,
                            active: true
                        });
                    }
                }
                boss.tentacles.forEach((tent, idx) => {
                    if(tent.active) {
                        tent.y += (tent.targetY - tent.y) * 0.05;
                        if(Math.hypot(player.x - tent.x, player.y - tent.y) < 40) takeDamage();
                    }
                });
                if(boss.attackTimer > 250) { boss.attackPhase = 1; boss.attackTimer = 0; boss.tentacles = []; }
            }
            // Ataque 2: Jatos de Água Pressurizada
            else if(boss.attackPhase === 1) {
                if(boss.attackTimer % 15 === 0) {
                    let angle = Math.atan2(player.y - boss.y, player.x - boss.x);
                    for(let i = -1; i <= 1; i++) {
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 15, h: 15,
                            dx: Math.cos(angle + i * 0.3) * 8,
                            dy: Math.sin(angle + i * 0.3) * 8,
                            fromPlayer: false, life: 150, type: 'water_jet'
                        });
                    }
                }
                if(boss.attackTimer > 180) { boss.attackPhase = 2; boss.attackTimer = 0; }
            }
            // Ataque 3: Redemoinho Gigante
            else if(boss.attackPhase === 2) {
                if(!boss.whirlpool) {
                    boss.whirlpool = { x: boss.x + boss.w/2 - 150, y: boss.y + boss.h/2 - 150, radius: 300 };
                }
                let dist = Math.hypot(player.x - (boss.whirlpool.x + 150), player.y - (boss.whirlpool.y + 150));
                if(dist < boss.whirlpool.radius) {
                    let pullStrength = 0.04 * (1 - dist / boss.whirlpool.radius);
                    player.dx += (boss.whirlpool.x + 150 - player.x) * pullStrength;
                    player.dy += (boss.whirlpool.y + 150 - player.y) * pullStrength;
                }
                if(boss.attackTimer % 20 === 0) {
                    let angle = (boss.attackTimer / 20) * 0.8;
                    bullets.push({
                        x: boss.whirlpool.x + 150 + Math.cos(angle) * 150,
                        y: boss.whirlpool.y + 150 + Math.sin(angle) * 150,
                        w: 20, h: 20, dx: Math.cos(angle) * 4, dy: Math.sin(angle) * 4,
                        fromPlayer: false, life: 200, type: 'whirlpool_debris'
                    });
                }
                if(boss.attackTimer > 220) { boss.attackPhase = 3; boss.attackTimer = 0; boss.whirlpool = null; }
            }
            // Ataque 4: Tsunami
            else if(boss.attackPhase === 3) {
                if(boss.attackTimer % 60 === 0) {
                    hazards.push({
                        type: 'tsunami',
                        x: boss.x < player.x ? -100 : canvas.width + cameraX + 100,
                        y: 200, w: 150, h: 250,
                        dx: boss.x < player.x ? 12 : -12,
                        life: 300
                    });
                }
                if(boss.attackTimer > 180) { boss.attackPhase = 4; boss.attackTimer = 0; }
            }
            // Ataque 5: Mergulho + Erupção
            else if(boss.attackPhase === 4) {
                if(boss.attackTimer < 50) {
                    boss.y += 10;
                } else if(boss.attackTimer < 100) {
                    boss.x = player.x - boss.w/2;
                } else if(boss.attackTimer < 150) {
                    boss.y -= 10;
                    if(boss.attackTimer % 10 === 0) {
                        for(let i = 0; i < 5; i++) {
                            bullets.push({
                                x: boss.x + boss.w/2 + (i - 2) * 50,
                                y: 450, w: 25, h: 25, dx: 0, dy: -15,
                                fromPlayer: false, life: 100, type: 'water_geyser'
                            });
                        }
                    }
                }
                if(boss.attackTimer > 170) { boss.attackPhase = 0; boss.attackTimer = 0; }
            }
        }
        
        // 🐉 LEGENDARY DRAGON - Dragão Ancião (Fases 100-140)
        else if(boss.type === 'legendary_dragon') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            if(!boss.enraged) boss.enraged = false;
            
            boss.attackTimer++;
            
            // Enrage ao 50% HP
            if(boss.hp < boss.maxHp * 0.5 && !boss.enraged) {
                boss.enraged = true;
                screenShake = 20;
                addFloatingText(boss.x, boss.y, "🐉 FÚRIA DO DRAGÃO! 🐉", "#f00");
            }
            
            let speedMult = boss.enraged ? 1.5 : 1;
            
            // Ataque 1: Voo Rasante
            if(boss.attackPhase === 0) {
                if(boss.attackTimer < 60) {
                    boss.y = 100;
                    boss.x += (player.x - boss.x) * 0.05;
                } else if(boss.attackTimer < 120) {
                    boss.x += dir * 12 * speedMult;
                    boss.y = 250;
                    if(boss.attackTimer % 10 === 0) {
                        spawnParticles(boss.x, boss.y + boss.h, 5, "#f80");
                    }
                }
                if(boss.attackTimer > 140) { boss.attackPhase = 1; boss.attackTimer = 0; }
            }
            // Ataque 2: Sopro de Fogo
            else if(boss.attackPhase === 1) {
                boss.x += dir * 2;
                if(boss.attackTimer % (boss.enraged ? 3 : 5) === 0) {
                    bullets.push({
                        x: boss.x + (dir > 0 ? boss.w : 0),
                        y: boss.y + boss.h/2,
                        w: 50, h: 20, dx: dir * 15, dy: 0,
                        fromPlayer: false, life: 80, type: 'dragon_breath'
                    });
                }
                if(boss.attackTimer > 120) { boss.attackPhase = 2; boss.attackTimer = 0; }
            }
            // Ataque 3: Bolas de Fogo Triplas
            else if(boss.attackPhase === 2) {
                boss.y = 150 + Math.sin(frameCount * 0.05) * 40;
                if(boss.attackTimer % 40 === 0) {
                    let angle = Math.atan2(player.y - boss.y, player.x - boss.x);
                    for(let i = -1; i <= 1; i++) {
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 30, h: 30,
                            dx: Math.cos(angle + i * 0.4) * 8,
                            dy: Math.sin(angle + i * 0.4) * 8,
                            fromPlayer: false, life: 150, type: 'dragon_fireball'
                        });
                    }
                }
                if(boss.attackTimer > 160) { boss.attackPhase = 3; boss.attackTimer = 0; }
            }
            // Ataque 4: Mergulho Aéreo
            else if(boss.attackPhase === 3) {
                if(boss.attackTimer < 40) {
                    boss.y -= 5;
                    boss.x += (player.x - boss.x) * 0.08;
                } else if(boss.attackTimer < 80) {
                    boss.y += 20;
                    if(boss.attackTimer % 5 === 0) spawnParticles(boss.x + boss.w/2, boss.y, 3, "#f00");
                } else if(boss.attackTimer === 80) {
                    screenShake = 15;
                    for(let i = 0; i < 8; i++) {
                        let angle = (i / 8) * Math.PI * 2;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h,
                            w: 25, h: 25,
                            dx: Math.cos(angle) * 6, dy: Math.sin(angle) * 6,
                            fromPlayer: false, life: 100, type: 'impact_wave'
                        });
                    }
                }
                if(boss.attackTimer > 120) { boss.attackPhase = 4; boss.attackTimer = 0; }
            }
            // Ataque 5: Círculo de Chamas
            else if(boss.attackPhase === 4) {
                boss.x += (boss.startX + 400 - boss.x) * 0.08;
                boss.y += (200 - boss.y) * 0.08;
                if(boss.attackTimer % 30 === 0) {
                    let numFlames = boss.enraged ? 16 : 12;
                    for(let i = 0; i < numFlames; i++) {
                        let angle = (i / numFlames) * Math.PI * 2;
                        bullets.push({
                            x: boss.x + boss.w/2 + Math.cos(angle) * 100,
                            y: boss.y + boss.h/2 + Math.sin(angle) * 100,
                            w: 20, h: 20, dx: 0, dy: 0,
                            fromPlayer: false, life: 200, type: 'flame_circle',
                            angle: angle, radius: 100, center: {x: boss.x + boss.w/2, y: boss.y + boss.h/2}
                        });
                    }
                }
                if(boss.attackTimer > 180) { boss.attackPhase = 5; boss.attackTimer = 0; }
            }
            // Ataque 6: Caudada Flamejante
            else if(boss.attackPhase === 5) {
                if(boss.attackTimer % 20 === 0) {
                    let startAngle = dir > 0 ? 0 : Math.PI;
                    for(let i = 0; i < 5; i++) {
                        let angle = startAngle + (i - 2) * 0.3;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 22, h: 22,
                            dx: Math.cos(angle) * 10, dy: Math.sin(angle) * 10,
                            fromPlayer: false, life: 120, type: 'tail_flame'
                        });
                    }
                }
                if(boss.attackTimer > 100) { boss.attackPhase = 6; boss.attackTimer = 0; }
            }
            // Ataque 7: Rugido Devastador
            else if(boss.attackPhase === 6) {
                if(boss.attackTimer === 40) {
                    screenShake = 20;
                    for(let i = 1; i <= 3; i++) {
                        hazards.push({
                            type: 'shockwave',
                            x: boss.x + boss.w/2 - 50 * i,
                            y: boss.y + boss.h/2 - 50 * i,
                            w: 100 * i, h: 100 * i,
                            life: 60, alpha: 1
                        });
                    }
                    // Empurra o jogador
                    let pushDir = player.x > boss.x ? 1 : -1;
                    player.dx += pushDir * 15;
                }
                if(boss.attackTimer > 100) { boss.attackPhase = 7; boss.attackTimer = 0; }
            }
            // Ataque 8: Meteoros Dracônicos
            else if(boss.attackPhase === 7) {
                boss.y = 120 + Math.sin(frameCount * 0.06) * 30;
                if(boss.attackTimer % (boss.enraged ? 10 : 15) === 0) {
                    bullets.push({
                        x: player.x + (Math.random() - 0.5) * 600,
                        y: -50, w: 40, h: 40, dx: 0, dy: 12,
                        fromPlayer: false, life: 150, type: 'dragon_meteor'
                    });
                }
                if(boss.attackTimer > 180) { boss.attackPhase = 8; boss.attackTimer = 0; }
            }
            // Ataque 9: Voo em Espiral
            else if(boss.attackPhase === 8) {
                boss.x = boss.startX + 400 + Math.cos(frameCount * 0.08) * 300;
                boss.y = 150 + Math.sin(frameCount * 0.08) * 100;
                if(boss.attackTimer % 15 === 0) {
                    bullets.push({
                        x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                        w: 20, h: 20,
                        dx: (player.x - boss.x) / 40, dy: (player.y - boss.y) / 40,
                        fromPlayer: false, life: 160, type: 'spiral_fire'
                    });
                }
                if(boss.attackTimer > 200) { boss.attackPhase = 9; boss.attackTimer = 0; }
            }
            // Ataque 10: Fúria do Dragão (Combo Final)
            else if(boss.attackPhase === 9) {
                // Combina múltiplos ataques
                if(boss.attackTimer % 20 === 0) {
                    // Bolas de fogo
                    let angle = Math.atan2(player.y - boss.y, player.x - boss.x);
                    bullets.push({
                        x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                        w: 35, h: 35, dx: Math.cos(angle) * 10, dy: Math.sin(angle) * 10,
                        fromPlayer: false, life: 150, type: 'fury_fireball'
                    });
                }
                if(boss.attackTimer % 30 === 0) {
                    // Meteoros
                    bullets.push({
                        x: player.x + (Math.random() - 0.5) * 400,
                        y: -50, w: 35, h: 35, dx: 0, dy: 15,
                        fromPlayer: false, life: 120, type: 'fury_meteor'
                    });
                }
                boss.x += Math.sin(frameCount * 0.1) * 5;
                boss.y = 150 + Math.cos(frameCount * 0.1) * 50;
                if(boss.attackTimer > 250) { boss.attackPhase = 0; boss.attackTimer = 0; }
            }
        }
        
        // ⚡ LEGENDARY TITAN - Titã Primordial (Fases 150-240)
        else if(boss.type === 'legendary_titan') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            if(!boss.invulnerable) boss.invulnerable = false;
            if(!boss.weakPoints) boss.weakPoints = [];
            
            boss.attackTimer++;
            
            // Ataque 1: Soco Sísmico
            if(boss.attackPhase === 0) {
                if(boss.attackTimer === 60) {
                    screenShake = 25;
                    // Ondas de choque
                    for(let i = 0; i < 2; i++) {
                        hazards.push({
                            type: 'seismic_wave',
                            x: boss.x + boss.w/2,
                            y: 400, w: 80, h: 50,
                            dx: i === 0 ? -10 : 10,
                            life: 150
                        });
                    }
                    // Plataformas tremem
                    platforms.forEach(p => {
                        if(p.type !== 'static') return;
                        p.shaking = 60;
                    });
                }
                if(boss.attackTimer > 120) { boss.attackPhase = 1; boss.attackTimer = 0; }
            }
            // Ataque 2: Pedras Voadoras
            else if(boss.attackPhase === 1) {
                if(boss.attackTimer % 30 === 0) {
                    for(let i = 0; i < 5; i++) {
                        let angle = Math.atan2(player.y - boss.y, player.x - boss.x) + (i - 2) * 0.2;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                            w: 35, h: 35,
                            dx: Math.cos(angle) * 7, dy: Math.sin(angle) * 7,
                            fromPlayer: false, life: 180, type: 'rock_projectile'
                        });
                    }
                }
                if(boss.attackTimer > 150) { boss.attackPhase = 2; boss.attackTimer = 0; }
            }
            // Ataque 3: Terremoto
            else if(boss.attackPhase === 2) {
                if(boss.attackTimer % 10 === 0) {
                    screenShake = 5;
                    // Jogador perde controle parcial
                    player.dx += (Math.random() - 0.5) * 3;
                }
                if(boss.attackTimer % 40 === 0) {
                    // Fissuras aparecem
                    hazards.push({
                        type: 'fissure',
                        x: player.x + (Math.random() - 0.5) * 300,
                        y: 350, w: 40, h: 100,
                        life: 120, opening: true
                    });
                }
                if(boss.attackTimer > 180) { boss.attackPhase = 3; boss.attackTimer = 0; }
            }
            // Ataque 4: Invulnerabilidade Rochosa
            else if(boss.attackPhase === 3) {
                if(boss.attackTimer === 1) {
                    boss.invulnerable = true;
                    boss.weakPoints = [
                        {x: boss.x + 20, y: boss.y + 30, w: 20, h: 20, hp: 10},
                        {x: boss.x + boss.w - 40, y: boss.y + 30, w: 20, h: 20, hp: 10},
                        {x: boss.x + boss.w/2 - 10, y: boss.y + boss.h - 30, w: 20, h: 20, hp: 10}
                    ];
                }
                // Verificar se pontos fracos foram destruídos
                let allDestroyed = boss.weakPoints.every(wp => wp.hp <= 0);
                if(allDestroyed || boss.attackTimer > 300) {
                    boss.invulnerable = false;
                    boss.weakPoints = [];
                    boss.attackPhase = 4;
                    boss.attackTimer = 0;
                }
            }
            // Ataque 5: Estalagmites
            else if(boss.attackPhase === 4) {
                if(boss.attackTimer % 20 === 0) {
                    let sequence = Math.floor(boss.attackTimer / 20);
                    hazards.push({
                        type: 'stalagmite',
                        x: boss.x + sequence * 80,
                        y: 400, w: 30, h: 0,
                        targetH: 150, growing: true,
                        life: 100
                    });
                }
                if(boss.attackTimer > 160) { boss.attackPhase = 5; boss.attackTimer = 0; }
            }
            // Ataque 6: Salto Titânico
            else if(boss.attackPhase === 5) {
                if(boss.attackTimer < 40) {
                    boss.y -= 8;
                    boss.x += (player.x - boss.x) * 0.05;
                } else if(boss.attackTimer < 80) {
                    boss.y += 15;
                } else if(boss.attackTimer === 80) {
                    screenShake = 30;
                    // Impacto massivo
                    let impactRadius = 200;
                    if(Math.hypot(player.x - boss.x, player.y - boss.y) < impactRadius) {
                        takeDamage();
                        player.dy = -20; // Jogador é lançado
                    }
                    // Ondas de impacto
                    for(let i = 0; i < 12; i++) {
                        let angle = (i / 12) * Math.PI * 2;
                        bullets.push({
                            x: boss.x + boss.w/2, y: boss.y + boss.h,
                            w: 30, h: 30,
                            dx: Math.cos(angle) * 8, dy: Math.sin(angle) * 8,
                            fromPlayer: false, life: 100, type: 'impact_debris'
                        });
                    }
                }
                if(boss.attackTimer > 120) { boss.attackPhase = 6; boss.attackTimer = 0; }
            }
            // Ataque 7: Punhos Giratórios
            else if(boss.attackPhase === 6) {
                let spinSpeed = 0.15;
                if(boss.attackTimer % 5 === 0) {
                    let angle = (boss.attackTimer / 5) * spinSpeed;
                    for(let i = 0; i < 2; i++) {
                        bullets.push({
                            x: boss.x + boss.w/2 + Math.cos(angle + i * Math.PI) * 80,
                            y: boss.y + boss.h/2 + Math.sin(angle + i * Math.PI) * 80,
                            w: 40, h: 40, dx: 0, dy: 0,
                            fromPlayer: false, life: 10, type: 'spinning_fist'
                        });
                    }
                }
                // Puxa o jogador
                let dist = Math.hypot(player.x - (boss.x + boss.w/2), player.y - (boss.y + boss.h/2));
                if(dist < 300) {
                    player.dx += (boss.x + boss.w/2 - player.x) * 0.02;
                    player.dy += (boss.y + boss.h/2 - player.y) * 0.02;
                }
                if(boss.attackTimer > 180) { boss.attackPhase = 7; boss.attackTimer = 0; }
            }
            // Ataque 8: Muralha de Pedra
            else if(boss.attackPhase === 7) {
                if(boss.attackTimer % 60 === 0) {
                    hazards.push({
                        type: 'stone_wall',
                        x: player.x < boss.x ? player.x - 200 : player.x + 200,
                        y: 200, w: 50, h: 250,
                        dx: player.x < boss.x ? 5 : -5,
                        life: 200
                    });
                }
                if(boss.attackTimer > 180) { boss.attackPhase = 8; boss.attackTimer = 0; }
            }
            // Ataque 9: Chuva de Rochas
            else if(boss.attackPhase === 8) {
                if(boss.attackTimer % 12 === 0) {
                    bullets.push({
                        x: cameraX + Math.random() * canvas.width,
                        y: -50, w: 45, h: 45, dx: 0, dy: 10,
                        fromPlayer: false, life: 150, type: 'falling_rock'
                    });
                }
                if(boss.attackTimer > 200) { boss.attackPhase = 9; boss.attackTimer = 0; }
            }
            // Ataque 10: Fúria Primordial (Combo Final)
            else if(boss.attackPhase === 9) {
                // Combina todos os ataques
                if(boss.attackTimer % 15 === 0) screenShake = 3;
                if(boss.attackTimer % 25 === 0) {
                    // Pedras
                    bullets.push({
                        x: boss.x + boss.w/2, y: boss.y + boss.h/2,
                        w: 30, h: 30,
                        dx: (player.x - boss.x) / 30, dy: (player.y - boss.y) / 30,
                        fromPlayer: false, life: 150, type: 'fury_rock'
                    });
                }
                if(boss.attackTimer % 40 === 0) {
                    // Estalagmites
                    hazards.push({
                        type: 'fury_stalagmite',
                        x: player.x + (Math.random() - 0.5) * 200,
                        y: 400, w: 35, h: 0, targetH: 180,
                        growing: true, life: 80
                    });
                }
                boss.x += Math.sin(frameCount * 0.08) * 4;
                if(boss.attackTimer > 280) { boss.attackPhase = 0; boss.attackTimer = 0; }
            }
        }
        
        // 👁️ LEGENDARY GOD - Deus Esquecido (Fases 250+)
        else if(boss.type === 'legendary_god') {
            if(!boss.attackPhase) boss.attackPhase = 0;
            if(!boss.attackTimer) boss.attackTimer = 0;
            if(!boss.clones) boss.clones = [];
            if(!boss.timeSlowActive) boss.timeSlowActive = false;
            
            boss.attackTimer++;
            
            // Ataque 1: Raios Divinos
            if(boss.attackPhase === 0) {
                if(boss.attackTimer % 60 === 0) {
                    // Marca posição 1 segundo antes
                    let targetX = player.x;
                    let targetY = player.y;
                    hazards.push({
                        type: 'divine_ray_warning',
                        x: targetX - 25, y: targetY - 25,
                        w: 50, h: 50, life: 60,
                        targetX: targetX, targetY: targetY
                    });
                    setTimeout(() => {
                        bullets.push({
                            x: targetX, y: -50,
                            w: 50, h: 500, dx: 0, dy: 0,
                            fromPlayer: false, life: 30, type: 'divine_ray'
                        });
                    }, 1000);
                }
                if(boss.attackTimer > 240) { boss.attackPhase = 1; boss.attackTimer = 0; }
            }
            // Ataque 2: Manipulação do Tempo
            else if(boss.attackPhase === 1) {
                if(boss.attackTimer === 1) {
                    boss.timeSlowActive = true;
                    addFloatingText(player.x, player.y, "TEMPO DESACELERADO", "#0af");
                }
                // Jogador fica mais lento
                if(boss.timeSlowActive) {
                    player.dx *= 0.7;
                    player.dy *= 0.7;
                }
                // Boss fica mais rápido
                boss.x += (player.x - boss.x) * 0.15;
                boss.y += (player.y - 100 - boss.y) * 0.15;
                
                if(boss.attackTimer > 300) {
                    boss.timeSlowActive = false;
                    boss.attackPhase = 2;
                    boss.attackTimer = 0;
                }
            }
            // Ataque 3: Clones Divinos
            else if(boss.attackPhase === 2) {
                if(boss.attackTimer === 1) {
                    boss.clones = [];
                    let realIndex = Math.floor(Math.random() * 4);
                    for(let i = 0; i < 4; i++) {
                        boss.clones.push({
                            x: boss.x + (i - 1.5) * 200,
                            y: boss.y + (Math.random() - 0.5) * 100,
                            isReal: i === realIndex,
                            hp: 1
                        });
                    }
                    // Esconde o boss real
                    boss.hidden = true;
                }
                // Clones atacam
                boss.clones.forEach((clone, idx) => {
                    if(clone.hp <= 0) return;
                    if(boss.attackTimer % 50 === 0) {
                        bullets.push({
                            x: clone.x, y: clone.y,
                            w: 20, h: 20,
                            dx: (player.x - clone.x) / 40,
                            dy: (player.y - clone.y) / 40,
                            fromPlayer: false, life: 150,
                            type: 'clone_orb'
                        });
                    }
                });
                if(boss.attackTimer > 300 || boss.clones.every(c => c.hp <= 0)) {
                    boss.hidden = false;
                    boss.clones = [];
                    boss.attackPhase = 3;
                    boss.attackTimer = 0;
                }
            }
            // Ataque 4: Distorção Espacial
            else if(boss.attackPhase === 3) {
                if(boss.attackTimer % 80 === 0) {
                    // Teletransporta o jogador
                    let newX = boss.x + (Math.random() - 0.5) * 600;
                    let newY = 200 + Math.random() * 100;
                    player.x = newX;
                    player.y = newY;
                    player.dx = 0;
                    player.dy = 0;
                    addFloatingText(player.x, player.y, "TELETRANSPORTADO!", "#f0f");
                    screenShake = 10;
                }
                if(boss.attackTimer > 240) { boss.attackPhase = 4; boss.attackTimer = 0; }
            }
            // Ataque 5: Orbes Celestiais
            else if(boss.attackPhase === 4) {
                if(!boss.orbs) {
                    boss.orbs = [];
                    for(let i = 0; i < 8; i++) {
                        boss.orbs.push({
                            angle: (i / 8) * Math.PI * 2,
                            distance: 120
                        });
                    }
                }
                boss.orbs.forEach((orb, idx) => {
                    orb.angle += 0.05;
                    let orbX = boss.x + boss.w/2 + Math.cos(orb.angle) * orb.distance;
                    let orbY = boss.y + boss.h/2 + Math.sin(orb.angle) * orb.distance;
                    
                    if(boss.attackTimer % 40 === 0) {
                        bullets.push({
                            x: orbX, y: orbY, w: 15, h: 15,
                            dx: (player.x - orbX) / 50,
                            dy: (player.y - orbY) / 50,
                            fromPlayer: false, life: 200, type: 'celestial_ray'
                        });
                    }
                });
                if(boss.attackTimer > 280) {
                    boss.orbs = null;
                    boss.attackPhase = 5;
                    boss.attackTimer = 0;
                }
            }
            // Ataque 6: Julgamento Final
            else if(boss.attackPhase === 5) {
                if(!boss.judgmentBeam) {
                    boss.judgmentBeam = {
                        x: player.x, y: -50,
                        w: 80, h: 500, following: true
                    };
                }
                // Raio segue o jogador
                boss.judgmentBeam.x += (player.x - 40 - boss.judgmentBeam.x) * 0.1;
                
                if(boss.attackTimer % 5 === 0) {
                    if(Math.abs(player.x - boss.judgmentBeam.x) < 40) {
                        takeDamage();
                    }
                }
                if(boss.attackTimer > 200) {
                    boss.judgmentBeam = null;
                    boss.attackPhase = 6;
                    boss.attackTimer = 0;
                }
            }
            // Ataque 7: Realidade Fragmentada
            else if(boss.attackPhase === 6) {
                if(boss.attackTimer === 1) {
                    boss.fragments = 4;
                    addFloatingText(boss.x, boss.y, "REALIDADE FRAGMENTADA", "#fff");
                }
                // Efeito visual de fragmentação (implementar no draw)
                boss.x += Math.sin(frameCount * 0.2) * 3;
                boss.y += Math.cos(frameCount * 0.2) * 3;
                
                if(boss.attackTimer % 30 === 0) {
                    for(let i = 0; i < boss.fragments; i++) {
                        bullets.push({
                            x: boss.x + (i - 1.5) * 100,
                            y: boss.y,
                            w: 25, h: 25,
                            dx: (player.x - boss.x) / 40,
                            dy: (player.y - boss.y) / 40,
                            fromPlayer: false, life: 180,
                            type: 'reality_shard'
                        });
                    }
                }
                if(boss.attackTimer > 220) {
                    boss.fragments = 0;
                    boss.attackPhase = 7;
                    boss.attackTimer = 0;
                }
            }
            // Ataque 8: Vácuo Divino
            else if(boss.attackPhase === 7) {
                boss.x += (boss.startX + 400 - boss.x) * 0.1;
                boss.y += (200 - boss.y) * 0.1;
                
                // Puxa tudo para o centro
                let dist = Math.hypot(player.x - (boss.x + boss.w/2), player.y - (boss.y + boss.h/2));
                if(dist < 500) {
                    let pullStrength = 0.08 * (1 - dist / 500);
                    player.dx += (boss.x + boss.w/2 - player.x) * pullStrength;
                    player.dy += (boss.y + boss.h/2 - player.y) * pullStrength;
                }
                
                if(boss.attackTimer % 20 === 0) {
                    spawnParticles(boss.x + boss.w/2, boss.y + boss.h/2, 10, "#fff");
                }
                if(boss.attackTimer > 180) { boss.attackPhase = 8; boss.attackTimer = 0; }
            }
            // Ataque 9: Chuva de Estrelas
            else if(boss.attackPhase === 8) {
                if(boss.attackTimer % 8 === 0) {
                    bullets.push({
                        x: cameraX + Math.random() * canvas.width,
                        y: -50, w: 25, h: 25,
                        dx: (Math.random() - 0.5) * 2,
                        dy: 12,
                        fromPlayer: false, life: 150,
                        type: 'falling_star'
                    });
                }
                boss.y = 120 + Math.sin(frameCount * 0.07) * 40;
                if(boss.attackTimer > 220) { boss.attackPhase = 9; boss.attackTimer = 0; }
            }
            // Ataque 10: Apocalipse (Combo Final)
            else if(boss.attackPhase === 9) {
                // Todos os ataques simultaneamente
                if(boss.attackTimer % 30 === 0) {
                    // Raios divinos
                    bullets.push({
                        x: player.x + (Math.random() - 0.5) * 200,
                        y: -50, w: 40, h: 500, dx: 0, dy: 0,
                        fromPlayer: false, life: 20, type: 'apocalypse_ray'
                    });
                }
                if(boss.attackTimer % 20 === 0) {
                    // Orbes
                    let angle = (boss.attackTimer / 20) * 0.5;
                    bullets.push({
                        x: boss.x + boss.w/2 + Math.cos(angle) * 150,
                        y: boss.y + boss.h/2 + Math.sin(angle) * 150,
                        w: 30, h: 30,
                        dx: Math.cos(angle) * 6, dy: Math.sin(angle) * 6,
                        fromPlayer: false, life: 200, type: 'apocalypse_orb'
                    });
                }
                if(boss.attackTimer % 15 === 0) {
                    // Estrelas
                    bullets.push({
                        x: cameraX + Math.random() * canvas.width,
                        y: -50, w: 30, h: 30, dx: 0, dy: 15,
                        fromPlayer: false, life: 150, type: 'apocalypse_star'
                    });
                }
                // Puxa o jogador
                player.dx += (boss.x + boss.w/2 - player.x) * 0.03;
                player.dy += (boss.y + boss.h/2 - player.y) * 0.03;
                
                boss.x = boss.startX + 400 + Math.cos(frameCount * 0.1) * 200;
                boss.y = 150 + Math.sin(frameCount * 0.1) * 80;
                
                if(boss.attackTimer > 350) { boss.attackPhase = 0; boss.attackTimer = 0; }
            }
        }
        
        // --- BOSS FINAL: THE ABSOLUTE VOID (UPDATE 8.0) ---
        else if (boss.type === 'absolute_void') {
            if(!boss.currentPhase) boss.currentPhase = 1;
            
            // Troca de fase baseada no HP (Fase 4 é por tempo)
            if(boss.hp < boss.maxHp * 0.75 && boss.currentPhase === 1) { boss.currentPhase = 2; boss.timer = 0; addFloatingText(boss.x, boss.y, "FRAGMENTATION", "#808"); }
            if(boss.hp < boss.maxHp * 0.40 && boss.currentPhase === 2) { boss.currentPhase = 3; boss.timer = 0; addFloatingText(boss.x, boss.y, "STELLAR COLLAPSE", "#f00"); }
            if(boss.hp < boss.maxHp * 0.10 && boss.currentPhase === 3) { boss.currentPhase = 4; boss.timer = 0; addFloatingText(boss.x, boss.y, "THE VOID", "#fff"); }

            if(boss.currentPhase === 1) {
                // Fase 1: Buraco Negro central
                boss.x += (boss.startX + 400 - boss.x) * 0.05;
                boss.y += (200 - boss.y) * 0.05;
                let dist = Math.hypot(player.x - (boss.x + boss.w/2), player.y - (boss.y + boss.h/2));
                if(dist < 600) {
                    player.dx += ((boss.x + boss.w/2) - player.x) * 0.015;
                    player.dy += ((boss.y + boss.h/2) - player.y) * 0.015;
                }
                if(boss.timer % 40 === 0) {
                    bullets.push({x: boss.x + boss.w/2 + (Math.random()-0.5)*1000, y: 0, w: 40, h: 40, dx: (Math.random()-0.5)*4, dy: 6, fromPlayer: false, life: 150, type: 'debris'});
                }
            }
            else if (boss.currentPhase === 2) {
                // Fase 2: Fragmentação
                if(boss.timer % 180 === 0) {
                    // Limpa sombras antigas
                    enemies = enemies.filter(en => en.type !== 'void_shadow');
                    for(let i=0; i<4; i++) {
                        enemies.push({
                            x: boss.x + (i-1.5)*250, y: boss.y + (Math.random()-0.5)*200, w: 80, h: 80, 
                            type: 'void_shadow', isReal: (i === Math.floor(Math.random()*4)),
                            hp: 5, timer: 0, startY: boss.y
                        });
                    }
                }
                boss.invulnerable = true; 
                // O boss real se esconde, o player deve bater nas sombras. 
                // Se bater na real, o boss perde HP.
            }
            else if (boss.currentPhase === 3) {
                // Fase 3: Colapso Estelar
                platforms = platforms.filter(p => p.type === 'static' && p.y > 500); // Remove plataformas normais
                if(boss.timer % 40 === 0) {
                    platforms.push({x: player.x + (Math.random()-0.5)*500, y: player.y + 300, w: 120, h: 20, type:'temporary', timer: 100});
                }
                boss.y = player.y - 250;
                boss.x += (player.x - boss.x) * 0.08;
                if(boss.timer % 60 === 0) bullets.push({x: boss.x, y: boss.y, w: 20, h: 20, dx: 0, dy: 10, type: 'boss_laser', fromPlayer: false, life: 60});
            }
            else if (boss.currentPhase === 4) {
                // Fase 4: O Vazio (Fundo Branco, Sobrevivência 30s)
                boss.invulnerable = true;
                // Persegue o player agressivamente
                let speed = 0.05 + (boss.timer / 20000); 
                boss.x += (player.x - boss.x) * speed;
                boss.y += (player.y - boss.y) * speed;
                
                if(boss.timer > 1800) { // 30s
                    boss.hp = 0; 
                    addFloatingText(player.x, player.y, "INFINITY REACHED", "#fff");
                }
            }
        }

        if(collide(player, boss)) takeDamage();
    }

    // HAZARDS
    hazards.forEach(h => {
        if(h.type === 'saw') { h.angle += 0.2; if(Math.hypot((player.x+15)-h.x, (player.y+15)-h.y) < h.r + 15) takeDamage(); }
        if(h.type === 'laser_v') {
            if(!h.alwaysOn) { h.timer = (h.timer||0) + 1; h.active = (h.timer % 120 < 60); } else h.active = true;
            if(h.active && rectIntersect(player.x, player.y, player.w, player.h, h.x, h.y, h.w, h.h)) takeDamage();
        }
    });

    // PROJETEIS - OTIMIZADO PARA MOBILE
    // Limita quantidade de balas
    if(isMobileDevice && bullets.length > maxBulletsOnScreen) {
        bullets = bullets.slice(0, maxBulletsOnScreen);
    }
    
    for(let i=bullets.length-1; i>=0; i--) {
        let b = bullets[i];
        b.x += b.dx; b.y += (b.dy||0);
        
        if(b.type === 'net') {
            b.dy += 0.4;
            if(collide(b, player)) { player.trappedTimer = 90; bullets.splice(i, 1); continue; }
             platforms.forEach(p => { if(rectIntersect(b.x, b.y, b.w, b.h, p.x, p.y, p.w, p.h) && p.active) bullets.splice(i, 1); });
        }
        else if (b.type === 'dynamite') {
            b.dy += 0.4;
            // Hit ground or platform
            platforms.forEach(p => {
                if(p.active && rectIntersect(b.x, b.y, b.w, b.h, p.x, p.y, p.w, p.h)) {
                    // BOOM
                    explosions.push({x: b.x, y: b.y, timer: 10, r: 10});
                    screenShake = 5;
                    if(Math.hypot(player.x - b.x, player.y - b.y) < 80) takeDamage(); // AoE 80
                    bullets.splice(i, 1);
                }
            });
        }
        else if (b.type === 'grenade') b.dy += 0.3; 
        else if (b.type === 'zigzag') { b.phase = (b.phase||0) + 0.3; b.y += Math.sin(b.phase) * 3; }
        else if (b.type === 'slow_energy') { b.dx *= 0.99; b.dy = (b.dy||0) * 0.99; }
        
        // ===== LÓGICA DE HOMING (PERSEGUIÇÃO) PARA PROJÉTEIS DOS BOSSES =====
        if(b.homing && (b.type === 'necrotic_orb' || b.type === 'missile')) {
            let angle = Math.atan2(player.y - b.y, player.x - b.x);
            let speed = b.speed || 3;
            let turnRate = 0.05;
            
            let currentAngle = Math.atan2(b.dy || 0, b.dx);
            let angleDiff = angle - currentAngle;
            
            // Normalizar diferença de ângulo
            while(angleDiff > Math.PI) angleDiff -= Math.PI * 2;
            while(angleDiff < -Math.PI) angleDiff += Math.PI * 2;
            
            currentAngle += angleDiff * turnRate;
            
            b.dx = Math.cos(currentAngle) * speed;
            b.dy = Math.sin(currentAngle) * speed;
        }
        
        b.life--;
        if(b.life <= 0) { bullets.splice(i, 1); continue; }
        
        if(b.fromPlayer) {
            let hitEnemy = enemies.findIndex(en => collide(b, en));
            if(hitEnemy !== -1) { 
                let en = enemies[hitEnemy];
                if(en.type === 'reflector' || (en.type === 'plasma_juggernaut' && en.shieldActive)) {
                    b.fromPlayer = false;
                    b.dx *= -1; b.dy = -(b.dy||0);
                    b.life = 80;
                    addFloatingText(en.x, en.y, "REFLECT", "#0af");
                    if(en.type === 'plasma_juggernaut') takeDamage(); // Dano direto ao player por bater no escudo
                } else if(en.type === 'phase' && en.intangible) {
                    // ignora dano quando intangível
                } else if(en.type === 'void_shadow') {
                    if(en.isReal) {
                        if(boss) boss.hp -= 2;
                        addFloatingText(en.x, en.y, "REAL HIT!", "#f0f");
                        spawnParticles(en.x, en.y, 10, "#f0f");
                    } else {
                        addFloatingText(en.x, en.y, "FAKE", "#555");
                    }
                    en.hp = 0; // Remove a sombra após hit
                    bullets.splice(i, 1);
                } else {
                    let dmg = player.bulletDmg || 1;
                    let isCrit = false;
                    
                    if(selectedCharacter === 'rogue' && Math.random() < (0.3 + player.luck * 0.05)) { dmg *= 2; isCrit = true; }
                    if(selectedCharacter === 'hulk' && player.life <= player.maxLife/2) dmg *= 2;
                    if(difficultyMode === "GOD") dmg = 999;

                    en.hp -= dmg;
                    addFloatingText(en.x, en.y, isCrit ? "CRIT!" : (difficultyMode==="GOD"?"KILL":"-"+dmg), isCrit ? "#f00" : "#fff");
                    
                    // STATUS EFFECTS
                    if(selectedCharacter === 'freezer') { en.freezeTimer = 180; }
                    if(selectedCharacter === 'pyro') { en.burnTimer = 300; }

                    bullets.splice(i, 1); spawnParticles(en.x,en.y,5,"#fff"); 
                    
                    if(en.hp <= 0) { 
                        if(en.type === 'void_swarm') {
                            for(let s=0; s<4; s++) {
                                enemies.push({x:en.x, y:en.y, w:15, h:15, type:'void_crawler', hp:1, timer:0, startX:en.x, range:100, dx:(Math.random()-0.5)*10});
                            }
                            addFloatingText(en.x, en.y, "SWARM!", "#808");
                        }
                        enemies.splice(hitEnemy, 1); 
                        
                        // ===== PROGRESSO DE QUEST: MATAR INIMIGOS =====
                        if(typeof cityQuests !== 'undefined' && cityQuests.monster_problem && cityQuests.monster_problem.active && !cityQuests.monster_problem.completed) {
                            cityQuests.monster_problem.progress++;
                            if(cityQuests.monster_problem.progress >= cityQuests.monster_problem.target) {
                                completeQuest('monster_problem');
                            }
                        }
                        
                        let coinGain = 5;
                        if(selectedCharacter === 'goldie') coinGain = 10;
                        if(skills.coinx2) coinGain *= 2;
                        coinsTotal += coinGain; 
                        
                        // ===== PROGRESSO DE QUEST: COLETAR MOEDAS =====
                        if(typeof cityQuests !== 'undefined' && cityQuests.treasure_collector && cityQuests.treasure_collector.active && !cityQuests.treasure_collector.completed) {
                            cityQuests.treasure_collector.progress += coinGain;
                            if(cityQuests.treasure_collector.progress >= cityQuests.treasure_collector.target) {
                                completeQuest('treasure_collector');
                            }
                        } 
                        
                        if(selectedCharacter === 'vampire' && Math.random() < 0.2) {
                             if(player.life < player.maxLife) { player.life++; addFloatingText(player.x, player.y, "SUCK!", "#f00"); }
                        }

                        player.combo++; 
                        player.comboTimer = 100;
                        addFloatingText(player.x, player.y-30, "COMBO " + player.combo + "!", "#fa0");
                        
                        // UPDATE 14.0: Combo System
                        if(typeof comboSystem !== 'undefined') comboSystem.add(1);
                    } 
                }
            }
            let hitMinion = minions.findIndex(m => collide(b,m));
            if(hitMinion !== -1) { minions.splice(hitMinion,1); bullets.splice(i,1); coinsTotal+=(skills.coinx2?2:1); }
            if(boss && collide(b, boss) && !boss.invulnerable) { 
                let dmg = player.bulletDmg || 1;
                if(difficultyMode === "GOD") dmg = 999;
                boss.hp -= dmg;
                addFloatingText(boss.x + boss.w/2, boss.y, "-"+dmg, "#ff0");
                bullets.splice(i, 1); 
                if(boss.hp <= 0) { 
                    // UPDATE 13.0: Recompensas de Boss
                    progressionSystem.addXP(200);
                    crystalSystem.earn(10, "Boss épico derrotado");
                    if(Math.random() < 0.5) {
                        const rareMats = ['dragon_scale', 'phoenix_feather', 'titan_heart'];
                        const mat = rareMats[Math.floor(Math.random() * rareMats.length)];
                        craftingSystem.addMaterial(mat, 1);
                    }
                    
                    // ===== UPDATE 17.0: TROFÉU DE BOSS LENDÁRIO =====
                    if(boss.type && boss.type.startsWith('legendary_')) {
                        addBossTrophy(boss.type);
                        addFloatingText(boss.x, boss.y - 50, "🏆 TROFÉU OBTIDO!", "#ff0");
                    }
                    
                    boss = null; 
                    isTransitioning = true; 
                    if(currentPhase === 300) startNGPlus(); // Transição especial para o fim verdadeiro
                    else nextLevel(); 
                } 
            }
        } else {
            if(b.type !== 'net' && b.type !== 'dynamite' && collide(b, player)) { 
            if(b.type === 'slow_energy') { player.speedBoost = Math.min(player.speedBoost, -4); }
            takeDamage();
            bullets.splice(i, 1); }
        }
    }

    // Explosões visuais
    for(let i=explosions.length-1; i>=0; i--) {
        let ex = explosions[i];
        ex.timer--;
        ex.r += 2;
        if(ex.timer <= 0) explosions.splice(i, 1);
    }

    // Textos Flutuantes
    for(let i=floatingTexts.length-1; i>=0; i--) {
        let ft = floatingTexts[i];
        ft.y += ft.dy;
        ft.life--;
        if(ft.life <= 0) floatingTexts.splice(i,1);
    }

    spikes.forEach(s => { if(collide(player, s)) takeDamage(); });
    coins.forEach(c => { 
        if(c.collected) return;
        
        // Magnet Logic
        if(skills.magnet) {
            let dist = Math.hypot(player.x - c.x, player.y - c.y);
            if(dist < 250) {
                c.x += (player.x - c.x) * 0.15;
                c.y += (player.y - c.y) * 0.15;
            }
        }

        if(collide(player, c)) { 
            c.collected=true; 
            let val = skills.coinx2 ? 2 : 1;
            coinsTotal += val; 
            addFloatingText(c.x, c.y, "+$"+val, "#ff0"); 
        }
    });

    // REGEN PASSIVE
    if(skills.regen && frameCount % 300 === 0 && player.life < player.maxLife && player.life > 0) {
        player.life++;
        addFloatingText(player.x, player.y, "REGEN", "#f33");
    }
    if(player.y > canvas.height + 100) takeDamage();
    if(player.x > 300) cameraX = player.x - 300;
    
    for(let i=particles.length-1; i>=0; i--) { let p = particles[i]; p.x += p.dx;
    p.y += p.dy; p.life--; if(p.life <= 0) particles.splice(i, 1); }
    if(minigameActive) {
        minigameTimer--;
        if(minigameTimer <= 0) minigameActive = false;
    }
    
    // UPDATE 14.0: Pet System
    if(typeof petSystem !== 'undefined') petSystem.update();
    // UPDATE 14.0: Power-ups
    if(typeof updatePowerUps !== 'undefined') updatePowerUps();
    // UPDATE 14.0: Combo System
    if(typeof comboSystem !== 'undefined') comboSystem.update();
    
    updateUI();
}

function getEnemyTypeForWorld(w) {
    // Level 100+ Gradual Appearance OR Daily Mode
    if(currentPhase >= 100 || isDailyMode) {
        if(Math.random() > 0.7 || (isDailyMode && Math.random() > 0.5)) {
            let highLevelPool = [];
            // Group 1: 100-120
            if(currentPhase >= 100 || isDailyMode) highLevelPool.push('void_crawler', 'void_floater', 'void_construct', 'void_lord');
            // Group 2: 120-140
            if(currentPhase >= 120 || isDailyMode) highLevelPool.push('plasma_wisp', 'plasma_guard', 'plasma_cannon', 'plasma_titan');
            // Group 3: 140-160
            if(currentPhase >= 140 || isDailyMode) highLevelPool.push('cyber_wolf', 'cyber_ninja', 'cyber_monk', 'cyber_demon');
            // Group 4: 160-180
            if(currentPhase >= 160 || isDailyMode) highLevelPool.push('ancient_guardian', 'ancient_turret', 'ancient_spirit', 'ancient_lich');
            // Group 5: 180-200
            if(currentPhase >= 180 || isDailyMode) highLevelPool.push('inferno_skull', 'inferno_knight', 'inferno_dragon', 'inferno_king');
            // Group 6: 200-220
            if(currentPhase >= 200 || isDailyMode) highLevelPool.push('frost_wraith', 'frost_golem', 'frost_queen', 'frost_wyrm');
            // Group 7: 220-240
            if(currentPhase >= 220 || isDailyMode) highLevelPool.push('storm_cloud', 'storm_elemental', 'storm_bringer', 'storm_god');
            // Group 8: 240-260
            if(currentPhase >= 240 || isDailyMode) highLevelPool.push('mutant_rat', 'mutant_ooze', 'mutant_plant', 'mutant_beast');
            // Group 9: 260-280
            if(currentPhase >= 260 || isDailyMode) highLevelPool.push('gear_walker', 'steam_drone', 'tesla_coil', 'mech_titan');
            // Group 10: 280+
            if(currentPhase >= 280 || isDailyMode) highLevelPool.push('shadow_assassin', 'shadow_stalker', 'shadow_master', 'shadow_god');
            // Group 11: 300+ (NOVOS INIMIGOS ULTRA AVANÃ‡ADOS)
            if(currentPhase >= 300 || isDailyMode) highLevelPool.push('void_reaper', 'quantum_shifter', 'reality_bender', 'dimension_walker', 'chaos_spawn');
            
            // UPDATE 8.0: ASCENSÃO DO INFINITO (200+)
            if(isEndgame) {
                highLevelPool.push('void_stalker', 'time_devourer', 'plasma_juggernaut', 'chaos_architect', 'mirror_revenant', 'gravity_reaper', 'void_swarm', 'storm_colossus', 'necro_titan', 'oblivion_sentinel');
            }

            if(highLevelPool.length > 0) return highLevelPool[Math.floor(Math.random() * highLevelPool.length)];
        }
    }

    let r = Math.random();
    // Base enemies
    if(w===1) return r>0.8?'slime':'patrol';
    if(w===2) return r>0.7?'shooter':(r>0.4?'slime':'patrol');
    if(w===3) return r>0.7?'flyer':(r>0.5?'grenade':'shooter');
    if(w===4) return r>0.8?'laser':(r>0.6?'triple':'pusher');
    if(w===5) return r>0.8?'hunter':(r>0.6?'slammer':'summoner');
    if(w===6) return r>0.8?'tank':(r>0.5?'ghost':(r>0.15?'pusher':'saber'));
    
    // New Worlds 7-30
    let pool = [];
    if(w===7) pool = ['robot_grunt', 'drone', 'cyborg'];
    else if(w===8) pool = ['void_walker', 'shadow_beast', 'phantom'];
    else if(w===9) pool = ['alien_gray', 'alien_reptile', 'xenomorph'];
    else if(w===10) pool = ['chaos_knight', 'doom_eye', 'final_guard'];
    else if(w===11) pool = ['spider', 'snake', 'ent'];
    else if(w===12) pool = ['scorpion', 'mummy', 'sand_worm'];
    else if(w===13) pool = ['crab', 'fish_man', 'siren'];
    else if(w===14) pool = ['skeleton', 'gargoyle', 'mimic'];
    else if(w===15) pool = ['crystal_golem', 'prism_flyer', 'shard_thrower'];
    else if(w===16) pool = ['wraith', 'nightmare', 'dark_mage'];
    else if(w===17) pool = ['spirit', 'wisp', 'poltergeist'];
    else if(w===18) pool = ['mecha_suit', 'turret_v2', 'saw_bot', 'machinegunner', 'scientist'];
    else if(w===19) pool = ['steam_punk', 'gear_head', 'piston_crusher', 'scientist'];
    else if(w===20) pool = ['neon_rider', 'laser_shark', 'grid_bug', 'zigzag_shooter'];
    else if(w===21) pool = ['fire_elemental', 'magma_slime', 'salamander'];
    else if(w===22) pool = ['harpy', 'griffin', 'angel_warrior'];
    else if(w===23) pool = ['deep_one', 'kraken_tentacle', 'angler_fish'];
    else if(w===24) pool = ['agent', 'code_virus', 'glitch_mob'];
    else if(w===25) pool = ['monk', 'ninja_master', 'samurai_lord'];
    else if(w===26) pool = ['freddy_clone', 'slender_man', 'bogeyman'];
    else if(w===27) pool = ['pixel_invader', 'pong_paddle', 'pac_ghost'];
    else if(w===28) pool = ['missing_no', 'corrupted_file', 'error_404'];
    else if(w===29) pool = ['valkyrie', 'zeus_bolt', 'titan'];
    else if(w>=30) pool = ['time_keeper', 'galaxy_eater', 'entropy'];
    
    // Fallback
    if(pool.length === 0) return 'patrol';
    return pool[Math.floor(Math.random() * pool.length)];
}

// --- GERAÇÃO DE FASE ---
function loadPhase(num) {
    isEndgame = (num >= 200);
    isCustomLevel = false;
    platforms=[]; spikes=[]; coins=[]; enemies=[]; bullets=[]; hazards=[];
    particles=[]; geysers=[]; boss=null; dragon=null; mapLaser=null; minions=[]; lavas=[]; explosions=[]; items=[]; entrances=[]; ladders=[];
    
    // ===== UPDATE 17.0: LIMPAR SISTEMAS DO HUB =====
    fakeWalls = [];
    secretRooms = [];
    alternatePortals = [];
    
    cameraX = 0; isTransitioning = false; 

    // Reset Player & Apply Relics
    let char = characters[selectedCharacter];
    player.maxLife = (char.hp || 3) + (relics.health || 0);
    player.life = player.maxLife;
    player.jumps = 0;
    player.maxJumps = (char.jump || 2);
    player.trappedTimer = 0;
    player.canMove = true;
    player.hasShield = false;
    player.speedBoost = (relics.speed * 0.2) || 0; 
    player.bulletDmg = 1 + (relics.damage || 0);
    player.luck = relics.luck || 0;
    
    // UPDATE 14.0: Apply Pet Passive Bonuses
    if(typeof petSystem !== 'undefined' && activePet && petSystem.pets[activePet]) {
        const pet = petSystem.pets[activePet];
        if(pet.passive === 'damage_boost') player.bulletDmg += 0.2;
        if(pet.passive === 'hp_boost') { player.maxLife += 2; player.life += 2; }
        if(pet.passive === 'speed_boost') player.speedBoost += 0.3;
        // xp_boost is applied when gaining XP
    }
    
    player.x = 50; player.y = 100;

    // NG+ Difficulty Scaling
    let ngMult = 1 + (ngPlusCount * 0.5); 
    
    // Weather Randomizer
    weatherType = Math.random() < 0.3 ? (Math.random()<0.5?"rain":"snow") : "none";

    let world = Math.floor((num-1)/10) + 1;
    let isBossLevel = (num % 10 === 0);
    
    if(isDailyMode) {
        world = Math.floor(Math.random()*30)+1; // Random visual theme
        isBossLevel = false; // Daily is a long run, maybe boss at end? Let's keep it endless-ish
    }

    let isMiniBossPhase = (num % 4 === 0 && !isBossLevel);
    platforms.push({x:0, y:400, w:800, h:50, type:'static'});

    let lastX = 800;
    let phaseLength = isBossLevel ? 1200 : (2500 + (num*150));
    if(isDailyMode) phaseLength = 20000; // Ultra Long

    if(isUnderground) {
         let cx = -200;
         while(cx < phaseLength + 200) {
             platforms.push({x:cx, y:50, w:800, h:50, type:'static'});
             cx += 800;
         }
    }
    
    // CORREÇÃO: Reseta as variáveis globais do modo Deus
    if(difficultyMode === "GOD") {
        godModeMiniBossCount = 0;
        nextMiniBossLoc = 1500;
    }

    while(lastX < phaseLength) {
        let gap = 100 + Math.random() * (60 + num*2);
        let pw = 100 + Math.random() * 150;
        let py = 250 + Math.random() * 150;
        
        // Seleção de Plataforma
        let platType = 'static';
        if(isDailyMode) {
            let types = ['static','movingH','spring','fragile','diagonal','ghost','blink'];
            platType = types[Math.floor(Math.random() * types.length)];
            if(Math.random() > 0.4) platType = 'static'; // Ensure playable
        } else {
            if(world >= 2 && Math.random() > 0.7) platType = 'movingH';
            if(world >= 3 && Math.random() > 0.9) platType = 'spring';
            if(world >= 4 && Math.random() > 0.8) platType = 'fragile';
            if(world >= 5 && Math.random() > 0.8) platType = (Math.random()>0.5 ? 'diagonal' : 'ghost');
            if(world >= 6 && Math.random() > 0.85) platType = 'blink';
            if(world >= 7 && Math.random() > 0.9) platType = (Math.random()>0.5 ? 'conveyorR' : 'conveyorL');
            if(world >= 8 && Math.random() > 0.92) platType = 'ice';
            if(world >= 9 && Math.random() > 0.92) platType = 'sticky';
            if(world >= 10 && Math.random() > 0.94) platType = 'bouncer';
        }

        let newPlat = {x:lastX+gap, y:py, w:pw, h:20, type:platType, active:true};
        if(platType === 'movingH') { newPlat.mx = (Math.random()>0.5?2:-2); newPlat.startX = lastX+gap; newPlat.range = 150; }
        if(platType === 'diagonal') { 
            newPlat.dx = (Math.random()>0.5?2:-2); newPlat.dy = 2; 
            newPlat.startX = lastX+gap; newPlat.startY = py; 
            newPlat.range = 200; newPlat.rangeV = 100;
        }
        
        platforms.push(newPlat);

        // Ladder & High Platform
        if(!isUnderground && !isBossLevel && Math.random() > 0.93) {
             let hY = py - 140;
             platforms.push({x:lastX+gap+40, y:hY, w:100, h:20, type:'static'});
             ladders.push({x:lastX+gap+80, y:hY, w:30, h:140});
             if(Math.random()>0.5) coins.push({x:lastX+gap+90, y:hY-40});
        }

        // Underground Entrance
        if(!isUnderground && !isBossLevel && Math.random() > 0.96) {
             entrances.push({x:lastX+gap+pw/2-15, y:py-40, w:30, h:40, type:'cave_down'});
        }
        // Ladder Up
        if(isUnderground && !isBossLevel && Math.random() > 0.96) {
             entrances.push({x:lastX+gap+pw/2-15, y:py-40, w:30, h:40, type:'ladder_up'});
        }

        // Geysers
        if(Math.random() > 0.9) geysers.push({x:lastX+gap+pw/2-15, y:py-10, w:30, h:10});
        // LAVA (Mundo 5+)
        if(world >= 5 && Math.random() > 0.85) {
            lavas.push({x: lastX + gap + pw + 50, y: 430, w: 100, h: 20});
        }

        if(Math.random() > 0.5) coins.push({x:lastX+gap+pw/2, y:py-40, collected:false});
        if(Math.random() > 0.7) spikes.push({x:lastX+gap+20, y:py-15, w:30, h:15});
        
        // Powerups (Raros)
        if(Math.random() > 0.95) {
             let itType = Math.random()>0.5 ? 'shield' : 'speed';
             items.push({x:lastX+gap+pw/2, y:py-50, w:20, h:20, type:itType});
        }
        
        // UPDATE 14.0: Power-ups do Sistema Novo
        if(typeof powerUpTypes !== 'undefined' && Math.random() > 0.92) {
            const powerUpKeys = Object.keys(powerUpTypes);
            const randomPowerUp = powerUpKeys[Math.floor(Math.random() * powerUpKeys.length)];
            items.push({x:lastX+gap+pw/2, y:py-60, w:25, h:25, type:'powerup_14', powerUpType:randomPowerUp});
        }
        
        // ===== UPDATE 16.0: NOVOS ITENS COLECIONÁVEIS =====
        if(Math.random() > 0.96) {
            const collectibles = ['relic_shard', 'skill_book', 'blueprint', 'essence_orb', 'memory_crystal', 
                                  'ancient_coin', 'star_fragment', 'soul_gem', 'time_shard', 'chaos_core'];
            const randomCollectible = collectibles[Math.floor(Math.random() * collectibles.length)];
            items.push({x:lastX+gap+pw/2, y:py-70, w:20, h:20, type:'collectible_16', collectibleType:randomCollectible});
        }

        if(!isBossLevel) {
            let ex = lastX + gap + pw/2;
            let ey = py - 30;
            let enemyChance = 0.6 + (world * 0.05);
            if(Math.random() < enemyChance) {
                let type = getEnemyTypeForWorld(world);
                if(isDailyMode) {
                     let rndWorld = Math.floor(Math.random()*30)+1;
                     type = getEnemyTypeForWorld(rndWorld);
                     if(Math.random() < 0.05) {
                         let bosses = ['inferno_king', 'frost_queen', 'storm_god', 'shadow_god', 'mech_titan', 'ancient_guardian', 'cyber_demon', 'plasma_titan', 'void_construct'];
                         type = bosses[Math.floor(Math.random()*bosses.length)];
                     }
                }
                if(isUnderground) {
                    let uPool = ['bat', 'spider', 'slime', 'skeleton', 'ghost', 'wisp'];
                    type = uPool[Math.floor(Math.random()*uPool.length)];
                }
                if(Math.random() < 0.2) {
                    let extra = ['void_lord','plasma_titan','cyber_demon','ancient_lich','inferno_king','frost_wyrm','storm_god','shadow_god','time_warden','parasite','engineer','mirror','black_hole'];
                    type = extra[Math.floor(Math.random()*extra.length)];
                }
                
                // --- SPAWN DE ELITES POR NÍVEL ---
                if(num >= 111 && Math.random() < 0.1) type = 'mutant';
                if(num >= 151 && Math.random() < 0.1) type = 'kamikaze';
                if(num >= 121 && Math.random() < 0.1) type = 'hydra';
                if(num >= 201 && Math.random() < 0.1) {
                    type = Math.random() > 0.5 ? 'storm' : 'mind_hacker';
                }

                let hp = (world >= 6 || difficultyMode==='GOD') ? 3 : 1; 
                if(['tank','golem','mech','titan','galaxy_eater','black_hole'].includes(type)) hp = 10;
                if(type === 'mutant') hp = 5;
                if(type === 'hydra') hp = 4;
                
                // --- UPDATE 8.0: NG+ SCALING ---
                hp = Math.ceil(hp * ngMult);

                let enObj = {x:ex, y:ey, w:30, h:30, type:type, dx:2, startX:ex-50, range:120, hp:hp, timer:Math.random()*100, startY:ey, dy:0, state:'ground'};
                if(type === 'mutant') enObj.lastHp = hp;
                enemies.push(enObj);
            }
        }
        // Mini Boss
        if(difficultyMode === "GOD") {
            if(lastX > nextMiniBossLoc && godModeMiniBossCount < 3) {
                 enemies.push({x:lastX+gap, y:py-60, w:50, h:50, type:'mini_boss', dx:3, startX:lastX+gap-100, range:200, hp:15, timer:0, startY:py-60});
                 godModeMiniBossCount++;
                 nextMiniBossLoc += 1000;
            }
        } else if(isMiniBossPhase && Math.random() > 0.9 && enemies.filter(e=>e.type==='mini_boss').length < 1) {
            enemies.push({x:lastX+gap, y:py-60, w:50, h:50, type:'mini_boss', dx:3, startX:lastX+gap-100, range:200, hp:10, timer:0, startY:py-60});
        }

        if((world >= 2 || isDailyMode) && Math.random() > (isDailyMode ? 0.6 : 0.8)) hazards.push({type:'saw', x:lastX+gap+pw, y:py-20, r:20, angle:0});
        if((world >= 4 || isDailyMode) && Math.random() > (isDailyMode ? 0.7 : 0.85)) hazards.push({type:'laser_v', x:lastX+gap+pw/2, y:py-150, w:10, h:150, alwaysOn:(Math.random()>0.5)});
        if(Math.random() > 0.95) hazards.push({type:'saw', x:lastX+gap+pw+60, y:py-25, r:25, angle:0});
        if(Math.random() > 0.97 && !isBossLevel) entrances.push({x:lastX+gap+pw/2-15, y:py-60, w:30, h:40, type:'minigame'});

        lastX += gap + pw;
    }

    if(isBossLevel) {
        // ===== BOSSES LENDÁRIOS (2% de chance a cada 10 fases) =====
        let legendaryBossChance = Math.random();
        let legendaryBossType = null;
        
        if(legendaryBossChance < 0.10 && world >= 2) {
            // Determinar qual boss lendário aparece baseado na fase
            if(world >= 2 && world < 5) legendaryBossType = 'legendary_phoenix';
            else if(world >= 5 && world < 10) legendaryBossType = 'legendary_kraken';
            else if(world >= 10 && world < 15) legendaryBossType = 'legendary_dragon';
            else if(world >= 15 && world < 25) legendaryBossType = 'legendary_titan';
            else if(world >= 25) legendaryBossType = 'legendary_god';
            
            if(legendaryBossType) {
                let legendaryHP = (100 + (world * 20)) * ngMult;
                spawnBoss(lastX + 300, legendaryHP, legendaryBossType);
                platforms.push({x:lastX, y:400, w:1000, h:50});
                
                // Notificação épica
                addFloatingText(player.x, player.y - 100, "⚠️ BOSS LENDÁRIO! ⚠️", "#f0f");
                screenShake = 30;
                console.log(`🔥 BOSS LENDÁRIO APARECEU: ${legendaryBossType} na fase ${num}!`);
            }
        }
        
        // Boss normal se não for lendário
        if(!legendaryBossType) {
            let bossType = 'level10';
            let bossHP = (20 + (world*5)) * ngMult;
            if(world === 1) bossType = 'level10';
            else if (world === 30) { bossType = 'absolute_void'; bossHP = 500 * ngMult; } // BOSS FINAL
            else if (world >= 10) bossType = 'level100';
            else bossType = 'level10';
            spawnBoss(lastX + 300, bossHP, bossType);
            platforms.push({x:lastX, y:400, w:1000, h:50}); 
        }
    } else {
        goal.x = lastX + 100;
        goal.y = 300;
        platforms.push({x:lastX+50, y:380, w:150, h:20, isGoal:true});
        
        // ===== UPDATE 17.0: PORTAIS ALTERNATIVOS (10% de chance) =====
        if(Math.random() < 0.10 && num >= 5) {
            createAlternatePortals(lastX + 200, 300);
        }
    }
    
    // ===== UPDATE 17.0: SALAS SECRETAS E PAREDES FALSAS =====
    // Adicionar 1-3 salas secretas por fase (5% de chance por plataforma)
    if(!isBossLevel && num >= 3) {
        let secretRoomCount = 0;
        platforms.forEach((plat, index) => {
            if(secretRoomCount < 3 && Math.random() < 0.05 && plat.type === 'static' && plat.w >= 100) {
                // Criar sala secreta
                let roomX = plat.x + plat.w + 50;
                let roomY = plat.y - 150;
                createSecretRoom(roomX, roomY);
                
                // Criar parede falsa na plataforma
                let wallX = plat.x + plat.w;
                let wallY = plat.y - 80;
                createFakeWall(wallX, wallY, secretRooms.length - 1);
                
                secretRoomCount++;
            }
        });
    }

    player.x = 50; player.y = 200;
    player.dy = 0; player.jumps = 0; 
}

function spawnBoss(x, hp, type) {
    // Definir tamanho baseado no tipo de boss
    let bossWidth = 100;
    let bossHeight = 100;
    let startY = 250;
    
    if(type === 'level100') {
        bossWidth = 120;
        bossHeight = 120;
    } else if(type.startsWith('boss_')) {
        // Bosses épicos têm tamanhos variados
        bossWidth = 100;
        bossHeight = 100;
        startY = 200; // Começam um pouco mais alto
    }
    
    boss = { 
        x: x, 
        y: startY, 
        w: bossWidth, 
        h: bossHeight, 
        hp: hp, 
        maxHp: hp, 
        startX: x, 
        startY: startY,
        dx: 4, 
        dy: 0,
        timer: 0, 
        state: 'idle', 
        type: type,
        attackPhase: 0,
        attackTimer: 0
    };
    
    if(type === 'absolute_void') startBossCutscene(type);
    
    if(difficultyMode === "GOD" || Math.random() > 0.95 && !enemies.some(en => en.type === 'megazord')) {
        enemies.push({
            x: x + 200, y: 200, w: 100, h: 100, type: 'megazord', dx: 2, startX: x+200, range: 300,
            hp: 30, timer: 0, startY: 200, dy: 0, state: 'ground'
        });
    }
}

// --- DESENHO ---
function draw() {
    // ===== RENDERIZAR CIDADE =====
    if(inCity) {
        renderCity(ctx);
        return; // Não renderizar jogo normal na cidade
    }
    
    // ===== RENDERIZAR CASA DO JOGADOR =====
    if(currentBuilding === "playerHouse") {
        renderPlayerHouse();
        return; // Não renderizar jogo normal na casa
    }
    
    let world = Math.floor((currentPhase-1)/10) + 1;
    let bgs = [
        "#111", "#001020", "#101000", "#200000", "#002020", "#301000", "#000030", "#1a001a", "#002200", "#220000",
        "#003300", "#333300", "#000044", "#333333", "#003333", "#110011", "#220022", "#222222", "#332211", "#001133",
        "#440000", "#4444FF", "#000000", "#002200", "#CCCCFF", "#220000", "#222200", "#111111", "#FFFFFF", "#000000"
    ];
    let bg = isUnderground ? "#1a0f0a" : (isCustomLevel ? "#222" : (bgs[world-1] || "#000"));
    ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // ===== UPDATE 16.0: BIOMA-SPECIFIC BACKGROUNDS =====
    // OTIMIZAÇÃO: Desabilita backgrounds animados no mobile durante gameplay intenso
    const skipBgAnimation = isMobileDevice && (enemies.length > 10 || bullets.length > 20);
    
    if(!skipBgAnimation && currentBiome && biomes[currentBiome]) {
        const biome = biomes[currentBiome];
        if(biome.bgPattern) {
            ctx.globalAlpha = isMobileDevice ? 0.15 : 0.2; // Menos opacidade no mobile
            const simplify = isMobileDevice ? 2 : 1; // Simplifica no mobile
            
            if(biome.bgPattern === 'neon_grid') {
                // Cyber City - Grade neon
                ctx.strokeStyle = "#0ff";
                for(let i = 0; i < canvas.width; i += 50 * simplify) {
                    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
                }
                for(let i = 0; i < canvas.height; i += 50 * simplify) {
                    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
                }
                // Pontos brilhantes nos cruzamentos
                if(!isMobileDevice) {
                    ctx.fillStyle = "#0ff";
                    for(let x = 0; x < canvas.width; x += 100) {
                        for(let y = 0; y < canvas.height; y += 100) {
                            if(Math.random() > 0.7) ctx.fillRect(x-1, y-1, 2, 2);
                        }
                    }
                }
            } else if(biome.bgPattern === 'bubbles') {
                // Underwater Temple - Bolhas
                ctx.strokeStyle = "#0af";
                const bubbleCount = isMobileDevice ? 10 : 20;
                for(let i = 0; i < bubbleCount; i++) {
                    let bx = ((i * 73 + frameCount) % canvas.width);
                    let by = ((i * 97 - frameCount * 2) % canvas.height);
                    ctx.beginPath(); ctx.arc(bx, by, 5 + i % 10, 0, Math.PI * 2); ctx.stroke();
                }
                // Raios de luz subaquática
                if(!isMobileDevice) {
                    ctx.fillStyle = "rgba(100,200,255,0.1)";
                    for(let i = 0; i < 5; i++) {
                        let lx = (i * 200 + frameCount * 0.3) % canvas.width;
                        ctx.fillRect(lx, 0, 30, canvas.height);
                    }
                }
            } else if(biome.bgPattern === 'clouds') {
                // Sky Islands - Nuvens
                ctx.fillStyle = "#fff";
                const cloudCount = isMobileDevice ? 5 : 10;
                for(let i = 0; i < cloudCount; i++) {
                    let cx = ((i * 150 + frameCount * 0.5) % (canvas.width + 100)) - 50;
                    let cy = 50 + i * 50;
                    ctx.beginPath(); ctx.arc(cx, cy, 30, 0, Math.PI * 2); ctx.fill();
                    ctx.beginPath(); ctx.arc(cx + 20, cy, 25, 0, Math.PI * 2); ctx.fill();
                }
                // Pássaros voando
                if(!isMobileDevice && frameCount % 3 === 0) {
                    ctx.strokeStyle = "#333";
                    for(let i = 0; i < 3; i++) {
                        let bx = ((i * 300 + frameCount * 3) % canvas.width);
                        let by = 100 + i * 80;
                        ctx.beginPath();
                        ctx.moveTo(bx-5, by); ctx.lineTo(bx, by-3); ctx.lineTo(bx+5, by);
                        ctx.stroke();
                    }
                }
            } else if(biome.bgPattern === 'lava_flow') {
                // Volcano Core - Fluxo de lava
                ctx.fillStyle = "#f30";
                const lavaCount = isMobileDevice ? 8 : 15;
                for(let i = 0; i < lavaCount; i++) {
                    let lx = ((i * 80 + frameCount * 2) % canvas.width);
                    let ly = canvas.height - 50 + Math.sin(frameCount * 0.1 + i) * 20;
                    ctx.fillRect(lx, ly, 60, 50);
                }
                // Brasas flutuantes
                if(!isMobileDevice) {
                    ctx.fillStyle = "#fa0";
                    for(let i = 0; i < 15; i++) {
                        let ex = ((i * 60 + frameCount) % canvas.width);
                        let ey = canvas.height - ((frameCount + i * 30) % canvas.height);
                        ctx.fillRect(ex, ey, 3, 3);
                    }
                }
            } else if(biome.bgPattern === 'ice_crystals') {
                // Ice Cavern - Cristais de gelo
                ctx.strokeStyle = "#aef";
                const crystalCount = isMobileDevice ? 15 : 30;
                for(let i = 0; i < crystalCount; i++) {
                    let ix = (i * 50) % canvas.width;
                    let iy = (i * 37) % canvas.height;
                    ctx.beginPath();
                    ctx.moveTo(ix, iy); ctx.lineTo(ix + 10, iy + 15); ctx.lineTo(ix, iy + 30);
                    ctx.stroke();
                }
                // Neve caindo
                if(!isMobileDevice) {
                    ctx.fillStyle = "#fff";
                    for(let i = 0; i < 30; i++) {
                        let sx = ((i * 30 + frameCount) % canvas.width);
                        let sy = ((i * 20 + frameCount * 2) % canvas.height);
                        ctx.fillRect(sx, sy, 2, 2);
                    }
                }
            } else if(biome.bgPattern === 'shadows') {
                // Haunted Mansion - Sombras
                ctx.fillStyle = "#000";
                const shadowCount = isMobileDevice ? 5 : 10;
                for(let i = 0; i < shadowCount; i++) {
                    let sx = ((i * 100 + Math.sin(frameCount * 0.05 + i) * 50) % canvas.width);
                    let sy = (i * 60) % canvas.height;
                    ctx.fillRect(sx, sy, 40, 80);
                }
                // Olhos brilhantes
                if(!isMobileDevice && frameCount % 60 < 30) {
                    ctx.fillStyle = "#f00";
                    for(let i = 0; i < 5; i++) {
                        let ex = (i * 180) % canvas.width;
                        let ey = 50 + (i * 70) % 300;
                        ctx.fillRect(ex, ey, 3, 3);
                        ctx.fillRect(ex + 10, ey, 3, 3);
                    }
                }
            } else if(biome.bgPattern === 'tech_panels') {
                // Space Station - Painéis tech
                ctx.strokeStyle = "#888";
                const panelCount = isMobileDevice ? 10 : 20;
                for(let i = 0; i < panelCount; i++) {
                    let px = (i * 80) % canvas.width;
                    let py = (i * 60) % canvas.height;
                    ctx.strokeRect(px, py, 70, 50);
                }
                // Luzes piscando
                if(!isMobileDevice) {
                    ctx.fillStyle = frameCount % 20 < 10 ? "#0f0" : "#f00";
                    for(let i = 0; i < 15; i++) {
                        let lx = (i * 60) % canvas.width;
                        let ly = (i * 40) % canvas.height;
                        ctx.fillRect(lx + 5, ly + 5, 4, 4);
                    }
                }
            } else if(biome.bgPattern === 'vines') {
                // Jungle Ruins - Vinhas
                ctx.strokeStyle = "#360";
                ctx.lineWidth = isMobileDevice ? 2 : 3;
                const vineCount = isMobileDevice ? 8 : 15;
                for(let i = 0; i < vineCount; i++) {
                    let vx = (i * 60) % canvas.width;
                    ctx.beginPath();
                    ctx.moveTo(vx, 0);
                    for(let j = 0; j < 10; j++) {
                        ctx.lineTo(vx + Math.sin(j + frameCount * 0.05) * 10, j * 60);
                    }
                    ctx.stroke();
                }
                ctx.lineWidth = 1;
                // Folhas caindo
                if(!isMobileDevice) {
                    ctx.fillStyle = "#0a0";
                    for(let i = 0; i < 10; i++) {
                        let fx = ((i * 90 + frameCount * 0.5) % canvas.width);
                        let fy = ((i * 50 + frameCount) % canvas.height);
                        ctx.fillRect(fx, fy, 5, 3);
                    }
                }
            } else if(biome.bgPattern === 'hieroglyphs') {
                // Desert Pyramid - Hieróglifos
                ctx.fillStyle = "#da0";
                ctx.font = isMobileDevice ? "16px Arial" : "20px Arial";
                const glyphCount = isMobileDevice ? 15 : 30;
                for(let i = 0; i < glyphCount; i++) {
                    let hx = (i * 50) % canvas.width;
                    let hy = (i * 40) % canvas.height;
                    ctx.fillText("☥", hx, hy);
                }
                // Areia flutuante
                if(!isMobileDevice) {
                    ctx.fillStyle = "#da0";
                    for(let i = 0; i < 20; i++) {
                        let sx = ((i * 45 + frameCount * 0.3) % canvas.width);
                        let sy = ((i * 30 + frameCount * 0.5) % canvas.height);
                        ctx.fillRect(sx, sy, 2, 2);
                    }
                }
            } else if(biome.bgPattern === 'crystals') {
                // Crystal Mines - Cristais brilhantes
                ctx.fillStyle = "#0ff";
                if(!isMobileDevice) {
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = "#0ff";
                }
                const crystalCount = isMobileDevice ? 12 : 25;
                for(let i = 0; i < crystalCount; i++) {
                    let crx = (i * 70) % canvas.width;
                    let cry = (i * 50) % canvas.height;
                    ctx.beginPath();
                    ctx.moveTo(crx, cry);
                    ctx.lineTo(crx + 5, cry + 15);
                    ctx.lineTo(crx - 5, cry + 15);
                    ctx.fill();
                }
                ctx.shadowBlur = 0;
                // Brilhos
                if(!isMobileDevice && frameCount % 10 < 5) {
                    ctx.fillStyle = "#fff";
                    for(let i = 0; i < 10; i++) {
                        let bx = (i * 90) % canvas.width;
                        let by = (i * 60) % canvas.height;
                        ctx.fillRect(bx, by, 2, 2);
                    }
                }
            }
            // ===== 10 NOVOS PADRÕES DE BACKGROUND =====
            else if(biome.bgPattern === 'volcano') {
                // Vulcão - Lava e fumaça
                ctx.fillStyle = "#f40";
                const lavaStreams = isMobileDevice ? 3 : 6;
                for(let i = 0; i < lavaStreams; i++) {
                    let lx = (i * 150) % canvas.width;
                    let ly = canvas.height - 80 + Math.sin(frameCount * 0.08 + i) * 30;
                    ctx.fillRect(lx, ly, 40, 80);
                }
                // Fumaça
                if(!isMobileDevice) {
                    ctx.fillStyle = "rgba(100,100,100,0.3)";
                    for(let i = 0; i < 8; i++) {
                        let sx = ((i * 110 + frameCount * 0.5) % canvas.width);
                        let sy = canvas.height - ((frameCount * 2 + i * 50) % canvas.height);
                        ctx.beginPath(); ctx.arc(sx, sy, 15, 0, Math.PI * 2); ctx.fill();
                    }
                }
            } else if(biome.bgPattern === 'snowstorm') {
                // Tempestade de neve
                ctx.fillStyle = "#fff";
                const snowCount = isMobileDevice ? 30 : 60;
                for(let i = 0; i < snowCount; i++) {
                    let sx = ((i * 17 + frameCount * 3) % canvas.width);
                    let sy = ((i * 23 + frameCount * 4) % canvas.height);
                    ctx.fillRect(sx, sy, 3, 3);
                }
                // Vento
                if(!isMobileDevice) {
                    ctx.strokeStyle = "rgba(200,200,255,0.2)";
                    for(let i = 0; i < 5; i++) {
                        let wx = ((i * 200 + frameCount * 5) % canvas.width);
                        ctx.beginPath();
                        ctx.moveTo(wx, i * 90);
                        ctx.lineTo(wx + 100, i * 90 + 20);
                        ctx.stroke();
                    }
                }
            } else if(biome.bgPattern === 'forest') {
                // Floresta - Árvores e folhas
                ctx.fillStyle = "#360";
                const treeCount = isMobileDevice ? 5 : 10;
                for(let i = 0; i < treeCount; i++) {
                    let tx = (i * 90) % canvas.width;
                    ctx.fillRect(tx, canvas.height - 100, 15, 100);
                    // Copa
                    ctx.fillStyle = "#0a0";
                    ctx.beginPath(); ctx.arc(tx + 7, canvas.height - 100, 30, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = "#360";
                }
                // Folhas caindo
                if(!isMobileDevice) {
                    ctx.fillStyle = "#0a0";
                    for(let i = 0; i < 15; i++) {
                        let fx = ((i * 60 + frameCount * 0.8) % canvas.width);
                        let fy = ((i * 40 + frameCount * 1.5) % canvas.height);
                        ctx.fillRect(fx, fy, 4, 3);
                    }
                }
            } else if(biome.bgPattern === 'sandstorm') {
                // Tempestade de areia
                ctx.fillStyle = "rgba(218,160,0,0.3)";
                const sandCount = isMobileDevice ? 40 : 80;
                for(let i = 0; i < sandCount; i++) {
                    let sx = ((i * 13 + frameCount * 4) % canvas.width);
                    let sy = ((i * 19 + frameCount * 3) % canvas.height);
                    ctx.fillRect(sx, sy, 2, 2);
                }
                // Dunas ao fundo
                if(!isMobileDevice) {
                    ctx.fillStyle = "rgba(218,160,0,0.1)";
                    for(let i = 0; i < 5; i++) {
                        let dx = (i * 200) % canvas.width;
                        ctx.beginPath();
                        ctx.arc(dx, canvas.height - 50, 80, Math.PI, 0);
                        ctx.fill();
                    }
                }
            } else if(biome.bgPattern === 'waves') {
                // Ondas do oceano
                ctx.strokeStyle = "#08f";
                ctx.lineWidth = 2;
                const waveCount = isMobileDevice ? 3 : 6;
                for(let i = 0; i < waveCount; i++) {
                    ctx.beginPath();
                    for(let x = 0; x < canvas.width; x += 20) {
                        let y = canvas.height - 100 - i * 40 + Math.sin((x + frameCount * 2) * 0.02 + i) * 15;
                        if(x === 0) ctx.moveTo(x, y);
                        else ctx.lineTo(x, y);
                    }
                    ctx.stroke();
                }
                ctx.lineWidth = 1;
                // Peixes
                if(!isMobileDevice && frameCount % 5 === 0) {
                    ctx.fillStyle = "#0af";
                    for(let i = 0; i < 3; i++) {
                        let fx = ((i * 300 + frameCount * 2) % canvas.width);
                        let fy = 200 + i * 60;
                        ctx.fillRect(fx, fy, 8, 4);
                    }
                }
            } else if(biome.bgPattern === 'circuit') {
                // Circuito eletrônico
                ctx.strokeStyle = "#0f0";
                const circuitLines = isMobileDevice ? 10 : 20;
                for(let i = 0; i < circuitLines; i++) {
                    let cx = (i * 45) % canvas.width;
                    let cy = (i * 30) % canvas.height;
                    ctx.strokeRect(cx, cy, 30, 20);
                    ctx.beginPath();
                    ctx.moveTo(cx + 30, cy + 10);
                    ctx.lineTo(cx + 50, cy + 10);
                    ctx.stroke();
                }
                // Pulsos elétricos
                if(!isMobileDevice && frameCount % 10 < 5) {
                    ctx.fillStyle = "#0f0";
                    for(let i = 0; i < 10; i++) {
                        let px = ((i * 90 + frameCount * 5) % canvas.width);
                        let py = (i * 45) % canvas.height;
                        ctx.fillRect(px, py, 4, 4);
                    }
                }
            } else if(biome.bgPattern === 'stars') {
                // Espaço com estrelas cadentes
                ctx.fillStyle = "#fff";
                const starCount = isMobileDevice ? 30 : 60;
                for(let i = 0; i < starCount; i++) {
                    let sx = ((i * 47 + frameCount * 0.5) % canvas.width);
                    let sy = (i * 31) % canvas.height;
                    ctx.fillRect(sx, sy, 2, 2);
                }
                // Estrelas cadentes
                if(!isMobileDevice) {
                    ctx.strokeStyle = "rgba(255,255,255,0.5)";
                    for(let i = 0; i < 3; i++) {
                        let mx = ((i * 300 + frameCount * 8) % canvas.width);
                        let my = (i * 150) % canvas.height;
                        ctx.beginPath();
                        ctx.moveTo(mx, my);
                        ctx.lineTo(mx - 30, my + 30);
                        ctx.stroke();
                    }
                }
            } else if(biome.bgPattern === 'carnival') {
                // Carnival - Luzes coloridas
                const colors = ['#f00', '#0f0', '#00f', '#ff0', '#f0f', '#0ff'];
                const lightCount = isMobileDevice ? 15 : 30;
                for(let i = 0; i < lightCount; i++) {
                    ctx.fillStyle = colors[i % colors.length];
                    let lx = (i * 60) % canvas.width;
                    let ly = 20 + Math.sin(frameCount * 0.1 + i) * 10;
                    ctx.beginPath(); ctx.arc(lx, ly, 8, 0, Math.PI * 2); ctx.fill();
                }
                // Confetes
                if(!isMobileDevice) {
                    for(let i = 0; i < 20; i++) {
                        ctx.fillStyle = colors[i % colors.length];
                        let cx = ((i * 45 + frameCount) % canvas.width);
                        let cy = ((i * 30 + frameCount * 2) % canvas.height);
                        ctx.fillRect(cx, cy, 4, 4);
                    }
                }
            } else if(biome.bgPattern === 'flames') {
                // Inferno - Chamas
                ctx.fillStyle = "#f00";
                const flameCount = isMobileDevice ? 8 : 15;
                for(let i = 0; i < flameCount; i++) {
                    let fx = (i * 60) % canvas.width;
                    let fy = canvas.height - 60 + Math.sin(frameCount * 0.15 + i) * 20;
                    ctx.beginPath();
                    ctx.moveTo(fx, canvas.height);
                    ctx.lineTo(fx + 10, fy);
                    ctx.lineTo(fx + 20, canvas.height);
                    ctx.fill();
                }
                // Brasas
                if(!isMobileDevice) {
                    ctx.fillStyle = "#fa0";
                    for(let i = 0; i < 25; i++) {
                        let bx = ((i * 36 + frameCount * 0.5) % canvas.width);
                        let by = canvas.height - ((frameCount + i * 40) % canvas.height);
                        ctx.fillRect(bx, by, 3, 3);
                    }
                }
            } else if(biome.bgPattern === 'divine') {
                // Celestial - Luz divina
                ctx.fillStyle = "rgba(255,255,255,0.1)";
                const rayCount = isMobileDevice ? 4 : 8;
                for(let i = 0; i < rayCount; i++) {
                    let angle = (i / rayCount) * Math.PI * 2 + frameCount * 0.01;
                    let rx = canvas.width / 2 + Math.cos(angle) * 300;
                    let ry = canvas.height / 2 + Math.sin(angle) * 300;
                    ctx.beginPath();
                    ctx.moveTo(canvas.width / 2, canvas.height / 2);
                    ctx.lineTo(rx, ry);
                    ctx.lineWidth = 20;
                    ctx.strokeStyle = "rgba(255,255,255,0.1)";
                    ctx.stroke();
                    ctx.lineWidth = 1;
                }
                // Partículas de luz
                if(!isMobileDevice) {
                    ctx.fillStyle = "#fff";
                    for(let i = 0; i < 20; i++) {
                        let px = ((i * 45 + Math.sin(frameCount * 0.05 + i) * 100) % canvas.width);
                        let py = ((i * 35 + Math.cos(frameCount * 0.05 + i) * 100) % canvas.height);
                        ctx.fillRect(px, py, 2, 2);
                    }
                }
            }
            ctx.globalAlpha = 1;
        }
    }
    
    // Background Stars (Simulado) - DESABILITADO NO MOBILE
    if(!isMobileDevice) {
        ctx.fillStyle = "#fff";
        for(let i=0; i<50; i++) {
            let sx = ((i*137 + cameraX*0.2) % canvas.width + canvas.width)%canvas.width;
            let sy = (i*43) % canvas.height;
            ctx.fillRect(sx, sy, 1, 1);
        }
    }
    
    // Weather - SIMPLIFICADO NO MOBILE
    if(weatherType !== "none") {
        ctx.fillStyle = weatherType === "rain" ? "rgba(100,100,255,0.5)" : "rgba(255,255,255,0.8)";
        const weatherCount = isMobileDevice ? 30 : 100;
        for(let i=0; i<weatherCount; i++) {
            let wx = ((i*71 + frameCount*2 + cameraX) % canvas.width);
            let wy = ((i*33 + frameCount*5) % canvas.height);
            if(weatherType === "rain") ctx.fillRect(wx, wy, 1, 10);
            else ctx.fillRect(wx, wy, 3, 3);
        }
    }

    if(gameState === "EDITOR") {
        ctx.strokeStyle = "rgba(255,255,255,0.05)"; ctx.beginPath();
        for(let i=0; i<canvas.width; i+=50) { ctx.moveTo(i,0); ctx.lineTo(i,canvas.height); }
        for(let i=0; i<canvas.height; i+=50) { ctx.moveTo(0,i); ctx.lineTo(canvas.width,i); }
        ctx.stroke();
    }

    ctx.save(); 
    
    // --- EFEITOS DE EVENTOS CLIMÁTICOS ---
    
    // 🌫️ NEBLINA
    if(currentEvent === "fog") {
        const gradient = ctx.createRadialGradient(
            player.x + player.w/2, player.y + player.h/2, 100,
            player.x + player.w/2, player.y + player.h/2, 400
        );
        gradient.addColorStop(0, "rgba(200,200,200,0)");
        gradient.addColorStop(0.5, "rgba(200,200,200,0.5)");
        gradient.addColorStop(1, "rgba(200,200,200,0.9)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    
    // --- EFEITO ECLIPSE ---
    if(currentEvent === "eclipse") {
        ctx.fillStyle = "rgba(0,0,0,0.7)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    
    // --- MUNDO INVERTIDO ---
    if(currentEvent === "inverted_world") {
        ctx.translate(0, canvas.height);
        ctx.scale(1, -1);
    }
    
    // Screen Shake Apply
    let shakeX = (Math.random()-0.5) * screenShake;
    let shakeY = (Math.random()-0.5) * screenShake;
    ctx.translate(-cameraX + shakeX, shakeY);
    
    if(!boss) { ctx.fillStyle = "#0f0"; ctx.fillRect(goal.x, goal.y, goal.w, goal.h); }

    // Geysers
    geysers.forEach(g => {
        ctx.fillStyle = "#334"; ctx.fillRect(g.x, g.y, g.w, g.h);
        ctx.fillStyle = "rgba(100, 200, 255, 0.2)"; ctx.fillRect(g.x, g.y-100, g.w, 100);
    });
    // Lava
    lavas.forEach(l => {
        ctx.fillStyle = "#f30";
        ctx.beginPath();
        ctx.moveTo(l.x, l.y + l.h);
        ctx.lineTo(l.x + l.w, l.y + l.h);
        ctx.lineTo(l.x + l.w, l.y);
        ctx.lineTo(l.x, l.y);
        ctx.fill();
        ctx.fillStyle = "#fa0";
        ctx.beginPath();
        ctx.arc(l.x + (frameCount%l.w), l.y, 5, 0, Math.PI*2);
        ctx.fill();
    });
    // Explosions
    explosions.forEach(ex => {
        ctx.fillStyle = `rgba(255, 100, 0, ${ex.timer/10})`;
        ctx.beginPath();
        ctx.arc(ex.x, ex.y, ex.r, 0, Math.PI*2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(ex.x, ex.y, ex.r/2, 0, Math.PI*2);
        ctx.fill();
    });
    // Global Laser
    if(mapLaser) {
        if(mapLaser.state === 'warning') {
            ctx.fillStyle = "rgba(255, 0, 0, 0.3)";
            ctx.fillRect(mapLaser.x, 0, 5, canvas.height);
            ctx.fillStyle = "#fff"; ctx.font="20px Arial"; ctx.fillText("⚠", mapLaser.x, 100);
        } else if (mapLaser.state === 'firing') {
            ctx.fillStyle = "rgba(255, 50, 50, 0.8)";
            ctx.shadowBlur = 20; ctx.shadowColor = "red";
            ctx.fillRect(mapLaser.x-2, 0, 6, canvas.height);
            ctx.shadowBlur = 0;
        }
    }

    // Dragon
    if(dragon) {
        ctx.fillStyle = "#a00";
        ctx.beginPath();
        ctx.moveTo(dragon.x, dragon.y + dragon.h/2);
        ctx.lineTo(dragon.x + dragon.w, dragon.y);
        ctx.lineTo(dragon.x + dragon.w, dragon.y + dragon.h);
        ctx.fill();
        ctx.fillStyle = "#500";
        ctx.beginPath();
        ctx.moveTo(dragon.x + 20, dragon.y + dragon.h/2);
        ctx.lineTo(dragon.x + 60, dragon.y - 40);
        ctx.lineTo(dragon.x + 80, dragon.y + dragon.h/2);
        ctx.fill();
    }

    // Ladders
    ladders.forEach(l => {
        ctx.fillStyle = "#642";
        ctx.fillRect(l.x, l.y, 5, l.h);
        ctx.fillRect(l.x+l.w-5, l.y, 5, l.h);
        for(let ly=l.y; ly<l.y+l.h; ly+=15) {
            ctx.fillRect(l.x, ly, l.w, 3);
        }
    });

    // Entrances
    entrances.forEach(e => {
        if(e.type === 'cave_down') {
            ctx.fillStyle = "#000";
            ctx.beginPath(); ctx.arc(e.x+e.w/2, e.y+e.h, e.w/2+5, Math.PI, 0); ctx.fill();
            ctx.fillStyle = "#222"; ctx.fillRect(e.x+5, e.y+10, e.w-10, e.h-10);
            ctx.fillStyle = "#fff"; ctx.font="10px Arial"; ctx.fillText("▼", e.x+10, e.y);
        }
        if(e.type === 'ladder_up') {
             ctx.fillStyle = "#642";
             ctx.fillRect(e.x+5, e.y-40, 5, 80);
             ctx.fillRect(e.x+e.w-10, e.y-40, 5, 80);
             for(let ly=e.y-40; ly<e.y+40; ly+=10) {
                 ctx.fillRect(e.x+5, ly, e.w-15, 3);
             }
        }
    });

    // Plataformas
    platforms.forEach(p => {
        if(p.active === false && p.type === 'blink') return; // Não desenha se invisível

        ctx.fillStyle = (gameState==="EDITOR") ? "#666" : (p.isGoal?"#222":"#333");
        if(p.type === 'ghost') ctx.fillStyle = "rgba(100,100,255,0.3)";
        if(p.type === 'blink') ctx.fillStyle = "#553"; 
        if(p.type === 'fragile') ctx.fillStyle = "#852";
        if(p.type === 'spring') ctx.fillStyle = "#252";
        if(p.type === 'conveyorR' || p.type === 'conveyorL') ctx.fillStyle = "#335";
        if(p.type === 'ice') ctx.fillStyle = "#66a";
        if(p.type === 'sticky') ctx.fillStyle = "#363";
        if(p.type === 'bouncer') ctx.fillStyle = "#2a2";
        
        ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.strokeStyle = "#555"; ctx.strokeRect(p.x, p.y, p.w, p.h);
    });
    
    // ===== PAREDES FALSAS (UPDATE 17.0) =====
    renderFakeWalls();
    
    // ===== PORTAIS ALTERNATIVOS (UPDATE 17.0) =====
    renderAlternatePortals();
    
    // Itens
    items.forEach(it => {
        if(it.type === 'powerup_14' && it.powerUpType && typeof powerUpTypes !== 'undefined') {
            // UPDATE 14.0: Power-ups do Sistema Novo
            const powerUp = powerUpTypes[it.powerUpType];
            if(powerUp) {
                ctx.shadowBlur = 10;
                ctx.shadowColor = powerUp.color;
                ctx.fillStyle = powerUp.color;
                ctx.beginPath();
                ctx.arc(it.x+12, it.y+12, 12+Math.sin(frameCount/8)*2, 0, Math.PI*2);
                ctx.fill();
                ctx.shadowBlur = 0;
                ctx.fillStyle = "#fff";
                ctx.font = "bold 16px Arial";
                ctx.textAlign = "center";
                ctx.fillText(powerUp.icon, it.x+12, it.y+17);
                ctx.textAlign = "left";
            }
        } else if(it.type === 'powerup' && it.powerupType) {
            // Power-ups lendários com efeito especial
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#ff0";
            ctx.fillStyle = "linear-gradient(45deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f)";
            ctx.beginPath();
            ctx.arc(it.x+15, it.y+15, 15+Math.sin(frameCount/10)*3, 0, Math.PI*2);
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.fillStyle = "#fff";
            ctx.font = "bold 12px Arial";
            ctx.fillText("★", it.x+10, it.y+20);
        } else if(it.type === 'collectible_16' && it.collectibleType) {
            // ===== UPDATE 16.0: NOVOS ITENS COLECIONÁVEIS =====
            const collectibleColors = {
                relic_shard: "#fa0", skill_book: "#0af", blueprint: "#888",
                essence_orb: "#f0f", memory_crystal: "#0ff", ancient_coin: "#ff0",
                star_fragment: "#fff", soul_gem: "#a0f", time_shard: "#0af", chaos_core: "#f00"
            };
            const collectibleIcons = {
                relic_shard: "◆", skill_book: "📖", blueprint: "📋",
                essence_orb: "●", memory_crystal: "💎", ancient_coin: "◉",
                star_fragment: "✦", soul_gem: "♦", time_shard: "⏳", chaos_core: "☢"
            };
            const color = collectibleColors[it.collectibleType] || "#fff";
            const icon = collectibleIcons[it.collectibleType] || "?";
            ctx.shadowBlur = 8;
            ctx.shadowColor = color;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(it.x+10, it.y+10, 10+Math.sin(frameCount/12)*2, 0, Math.PI*2);
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.fillStyle = "#000";
            ctx.font = "bold 14px Arial";
            ctx.textAlign = "center";
            ctx.fillText(icon, it.x+10, it.y+14);
            ctx.textAlign = "left";
        } else {
            ctx.fillStyle = it.type==='shield'?"#0ff":"#ff0";
            ctx.beginPath(); ctx.arc(it.x+10, it.y+10, 10, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = "#000"; ctx.font="10px Arial"; ctx.fillText(it.type==='shield'?"S":"V", it.x+5, it.y+15);
        }
    });
    
    // ===== UPDATE 11.0: DESENHO DOS OBJETOS INTERATIVOS =====
    interactiveObjects.forEach(obj => {
        if(obj.type === 'teleporter') {
            ctx.fillStyle = "#0ff";
            ctx.globalAlpha = 0.7;
            ctx.beginPath();
            ctx.arc(obj.x + obj.w/2, obj.y + obj.h/2, obj.w/2, 0, Math.PI*2);
            ctx.fill();
            ctx.globalAlpha = 1;
            // Efeito de portal
            for(let i = 0; i < 3; i++) {
                ctx.strokeStyle = "#0ff";
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(obj.x + obj.w/2, obj.y + obj.h/2, (obj.w/2 - 5) + i*5 + Math.sin(frameCount/10 + i)*3, 0, Math.PI*2);
                ctx.stroke();
            }
            ctx.lineWidth = 1;
        }
        else if(obj.type === 'bounce_pad') {
            ctx.fillStyle = "#0f0";
            ctx.fillRect(obj.x, obj.y, obj.w, obj.h);
            // Mola
            ctx.strokeStyle = "#0a0";
            ctx.lineWidth = 3;
            for(let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.moveTo(obj.x + 10 + i*6, obj.y + 5);
                ctx.lineTo(obj.x + 10 + i*6, obj.y + 15);
                ctx.stroke();
            }
            ctx.lineWidth = 1;
        }
        else if(obj.type === 'speed_boost') {
            ctx.fillStyle = "#ff0";
            ctx.fillRect(obj.x, obj.y, obj.w, obj.h);
            // Setas
            for(let i = 0; i < 3; i++) {
                ctx.fillStyle = "#f80";
                ctx.beginPath();
                ctx.moveTo(obj.x + 10 + i*10, obj.y + 10);
                ctx.lineTo(obj.x + 15 + i*10, obj.y + 5);
                ctx.lineTo(obj.x + 15 + i*10, obj.y + 15);
                ctx.fill();
            }
        }
        else if(obj.type === 'healing_fountain') {
            ctx.fillStyle = "#0af";
            ctx.fillRect(obj.x, obj.y, obj.w, obj.h);
            // Cruz médica
            ctx.fillStyle = "#f00";
            ctx.fillRect(obj.x + obj.w/2 - 3, obj.y + 10, 6, 30);
            ctx.fillRect(obj.x + 10, obj.y + obj.h/2 - 3, 30, 6);
            // Partículas de cura
            if(frameCount % 10 === 0) {
                ctx.fillStyle = "rgba(0,255,0,0.5)";
                ctx.beginPath();
                ctx.arc(obj.x + obj.w/2 + Math.random()*20-10, obj.y + Math.random()*20-10, 3, 0, Math.PI*2);
                ctx.fill();
            }
        }
        else if(obj.type === 'checkpoint') {
            ctx.fillStyle = obj.activated ? "#0f0" : "#888";
            ctx.fillRect(obj.x + obj.w/2 - 3, obj.y, 6, obj.h);
            // Bandeira
            ctx.fillStyle = obj.activated ? "#0f0" : "#666";
            ctx.beginPath();
            ctx.moveTo(obj.x + obj.w/2, obj.y + 10);
            ctx.lineTo(obj.x + obj.w/2 + 30, obj.y + 20);
            ctx.lineTo(obj.x + obj.w/2, obj.y + 30);
            ctx.fill();
        }
        else if(obj.type === 'gravity_inverter') {
            ctx.fillStyle = "#f0f";
            ctx.beginPath();
            ctx.arc(obj.x + obj.w/2, obj.y + obj.h/2, obj.w/2, 0, Math.PI*2);
            ctx.fill();
            // Setas para cima e para baixo
            ctx.fillStyle = "#fff";
            ctx.beginPath();
            ctx.moveTo(obj.x + obj.w/2, obj.y + 10);
            ctx.lineTo(obj.x + obj.w/2 - 5, obj.y + 15);
            ctx.lineTo(obj.x + obj.w/2 + 5, obj.y + 15);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(obj.x + obj.w/2, obj.y + obj.h - 10);
            ctx.lineTo(obj.x + obj.w/2 - 5, obj.y + obj.h - 15);
            ctx.lineTo(obj.x + obj.w/2 + 5, obj.y + obj.h - 15);
            ctx.fill();
        }
        else if(obj.type === 'time_slow') {
            ctx.fillStyle = "rgba(0,255,255,0.2)";
            ctx.beginPath();
            ctx.arc(obj.x + obj.w/2, obj.y + obj.h/2, obj.w/2, 0, Math.PI*2);
            ctx.fill();
            ctx.strokeStyle = "#0ff";
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.lineWidth = 1;
            // Relógio
            ctx.fillStyle = "#0ff";
            ctx.beginPath();
            ctx.arc(obj.x + obj.w/2, obj.y + obj.h/2, 15, 0, Math.PI*2);
            ctx.fill();
            ctx.strokeStyle = "#000";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(obj.x + obj.w/2, obj.y + obj.h/2);
            ctx.lineTo(obj.x + obj.w/2, obj.y + obj.h/2 - 10);
            ctx.stroke();
            ctx.lineWidth = 1;
        }
        else if(obj.type === 'shield_gen') {
            ctx.fillStyle = "#08f";
            ctx.fillRect(obj.x, obj.y, obj.w, obj.h);
            // Escudo
            ctx.strokeStyle = "#0ff";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(obj.x + obj.w/2, obj.y + obj.h/2, 20, 0, Math.PI*2);
            ctx.stroke();
            ctx.lineWidth = 1;
        }
        else if(obj.type === 'coin_multiplier') {
            ctx.fillStyle = "#ff0";
            ctx.beginPath();
            ctx.arc(obj.x + obj.w/2, obj.y + obj.h/2, obj.w/2, 0, Math.PI*2);
            ctx.fill();
            ctx.fillStyle = "#000";
            ctx.font = "bold 16px Arial";
            ctx.fillText("x2", obj.x + obj.w/2 - 10, obj.y + obj.h/2 + 5);
        }
    });

    minions.forEach(m => { ctx.fillStyle = "#d0f"; ctx.fillRect(m.x, m.y, m.w, m.h); });
    enemies.forEach(e => {
        let colorMap = {
            patrol: "#d44", shooter: "#da4", grenade: "#482", laser: "#a2a", flyer: "#4ad",
            saber: "#f80", jumper: "#0f8", pusher: "#888", triple: "#f0f", mini_boss: "#b00",
            slammer: "#f08", summoner: "#a0f", hunter: "#fa0", ghost: "rgba(255,255,255,0.5)",
            bat: "#555", tank: "#222", slime: "#0f0", turret: "#888", megazord: "#008",
            machinegunner: "#f55", scientist: "#0af", zigzag_shooter: "#a0f",
            time_warden: "#0ff", parasite: "#a0f", engineer: "#fd0", mirror: "#0ff", black_hole: "#000",
            mutant: "#f0f", kamikaze: "#f50", hydra: "#0f0", hydra_mini: "#0f0", storm: "#aaa", mind_hacker: "#f0f",
            
            robot_grunt: "#aaa", drone: "#0ff", cyborg: "#a00",
            void_walker: "#000", shadow_beast: "#222", phantom: "rgba(0,0,0,0.5)",
            alien_gray: "#ccc", alien_reptile: "#0f0", xenomorph: "#000",
            chaos_knight: "#500", doom_eye: "#f00", final_guard: "#300",
            spider: "#000", snake: "#0f0", ent: "#630",
            scorpion: "#ca0", mummy: "#ffc", sand_worm: "#da0",
            crab: "#f44", fish_man: "#0aa", siren: "#f0f",
            skeleton: "#eee", gargoyle: "#777", mimic: "#a52",
            crystal_golem: "#0ff", prism_flyer: "#f0f", shard_thrower: "#00f",
            wraith: "#404", nightmare: "#000", dark_mage: "#303",
            spirit: "#aff", wisp: "#ff0", poltergeist: "#fff",
            mecha_suit: "#444", turret_v2: "#888", saw_bot: "#ccc",
            steam_punk: "#b84", gear_head: "#864", piston_crusher: "#543",
            neon_rider: "#f0f", laser_shark: "#0ff", grid_bug: "#0f0",
            fire_elemental: "#f40", magma_slime: "#f00", salamander: "#fa0",
            harpy: "#ff0", griffin: "#da4", angel_warrior: "#fff",
            deep_one: "#044", kraken_tentacle: "#808", angler_fish: "#004",
            agent: "#000", code_virus: "#0f0", glitch_mob: "#f0f",
            monk: "#fa0", ninja_master: "#000", samurai_lord: "#d00",
            freddy_clone: "#a00", slender_man: "#fff", bogeyman: "#000",
            pixel_invader: "#0f0", pong_paddle: "#fff", pac_ghost: "#f00",
            missing_no: "#f0f", corrupted_file: "#000", error_404: "#00f",
            valkyrie: "#ff0", zeus_bolt: "#ff0", titan: "#eee",
            time_keeper: "#aa0", galaxy_eater: "#000", entropy: "#fff",
            
            // NEW 40+ ENEMIES (LEVEL 100+)
            void_crawler: "#202", void_floater: "#404", void_construct: "#606", void_lord: "#808",
            plasma_wisp: "#0ff", plasma_guard: "#0aa", plasma_cannon: "#088", plasma_titan: "#0ee",
            cyber_wolf: "#aaa", cyber_ninja: "#222", cyber_monk: "#444", cyber_demon: "#666",
            ancient_guardian: "#cb0", ancient_turret: "#b84", ancient_spirit: "#fd0", ancient_lich: "#960",
            inferno_skull: "#f40", inferno_knight: "#a20", inferno_dragon: "#f00", inferno_king: "#800",
            frost_wraith: "#adf", frost_golem: "#8cf", frost_queen: "#fff", frost_wyrm: "#ace",
            storm_cloud: "#888", storm_elemental: "#aa0", storm_bringer: "#cc0", storm_god: "#ff0",
            mutant_rat: "#484", mutant_ooze: "#2f2", mutant_plant: "#0a0", mutant_beast: "#050",
            gear_walker: "#b84", steam_drone: "#d95", tesla_coil: "#00f", mech_titan: "#445",
            shadow_assassin: "#111", shadow_stalker: "#222", shadow_master: "#333", shadow_god: "#000",
            
            // UPDATE 8.0: ASCENSÃO DO INFINITO (200+)
            void_stalker: "#102", time_devourer: "#055", plasma_juggernaut: "#f80", chaos_architect: "#808", 
            mirror_revenant: "#0ff", gravity_reaper: "#333", void_swarm: "#a0f", storm_colossus: "#ff0", 
            necro_titan: "#242", oblivion_sentinel: "#400",
            
            // ===== UPDATE 10.0: 100+ NOVOS INIMIGOS COM CORES ÚNICAS =====
            // 🌋 BIOMA VULCÃO
            lava_golem: "#f40", fire_elemental: "#f80", magma_worm: "#a30", 
            ash_wraith: "#666", volcano_bat: "#f50",
            
            // ❄️ BIOMA GELO
            ice_golem: "#0af", frost_spirit: "#aef", snow_wolf: "#eee", 
            blizzard_mage: "#08f", frozen_knight: "#0cf",
            
            // 🌿 BIOMA FLORESTA
            treant: "#360", poison_mushroom: "#0a0", vine_monster: "#080", 
            forest_spirit: "#0f0", wild_boar: "#630",
            
            // 🏜️ BIOMA DESERTO
            sand_worm: "#da0", scorpion: "#a80", mummy: "#ca8", 
            sand_golem: "#db8", desert_bandit: "#a60",
            
            // 🌊 BIOMA OCEANO
            shark: "#048", jellyfish: "#f8f", kraken: "#306", 
            mermaid: "#0af", water_elemental: "#08f", tentacle: "#508",
            
            // 🏭 BIOMA TECH
            security_bot: "#aaa", laser_turret: "#f00", hacker: "#0f0", 
            mech_spider: "#666", ai_core: "#0ff",
            
            // 🌌 BIOMA ESPAÇO
            asteroid: "#888", space_pirate: "#f80", alien_queen: "#0f0", 
            cosmic_horror: "#a0f", star_eater: "#ff0",
            
            // 🎪 BIOMA CARNIVAL
            clown: "#f00", juggler: "#fa0", strongman: "#a00", 
            acrobat: "#f0f", ringmaster: "#800",
            
            // 😈 BIOMA INFERNO
            demon: "#f00", hellhound: "#a00", imp: "#f50", 
            succubus: "#f0a", devil: "#800",
            
            // 😇 BIOMA CELESTIAL
            fallen_angel: "#fff", seraph: "#ff0", cherub: "#faa", 
            archangel: "#0ff", divine_beast: "#fa0",
            
            // MINI INIMIGOS
            mini_mummy: "#ffd", void_crawler: "#303",
            
            // ===== UPDATE 11.0: 100 NOVAS IMPLEMENTAÇÕES =====
            // MINI-BOSSES
            iron_colossus: "#888", shadow_reaper: "#111", crystal_guardian: "#0ff", 
            flame_lord: "#f40", ice_titan: "#0af", storm_king: "#ff0", 
            void_herald: "#a0f", nature_warden: "#0a0", tech_overlord: "#0ff", 
            chaos_spawn: "#f0f",
            
            // BOSSES ÉPICOS
            ancient_dragon: "#f00", lich_king: "#0a0", mech_destroyer: "#444", 
            eldritch_horror: "#a0f", celestial_emperor: "#ff0", infernal_tyrant: "#800", 
            ocean_leviathan: "#08f", sky_sovereign: "#0ff", earth_colossus: "#a52", 
            time_devourer_prime: "#0af",
            
            // INIMIGOS ESPECIAIS
            mimic_chest: "#a52", necromancer: "#0a0", berserker: "#a00", 
            sniper: "#444", healer: "#0f0", shield_bearer: "#08f", 
            assassin: "#111", bomber: "#f80", illusionist: "#f0f", 
            puppeteer: "#a0f"
        };
        ctx.fillStyle = colorMap[e.type] || "#f00";

        // Mecânica de Invisibilidade do Void Stalker
        if(e.type === 'void_stalker') {
            ctx.globalAlpha = (e.timer % 100 < 20) ? 0.8 : 0.05;
        }
        
        // ===== RENDERIZAÇÃO NOVOS INIMIGOS NÍVEL 200+ =====
        if(e.type === 'void_reaper') {
            ctx.fillStyle = "#000";
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#800080";
            ctx.fillRect(e.x, e.y, e.w, e.h);
            ctx.strokeStyle = "#800080";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(e.x + e.w/2, e.y + e.h/2);
            ctx.lineTo(e.x + e.w + 15, e.y - 10);
            ctx.stroke();
            ctx.fillStyle = "#800080";
            ctx.beginPath();
            ctx.arc(e.x + e.w + 15, e.y - 10, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = 1;
            ctx.fillStyle = "#ff0000";
            ctx.shadowBlur = 15;
            ctx.fillRect(e.x + 8, e.y + 10, 6, 6);
            ctx.fillRect(e.x + e.w - 14, e.y + 10, 6, 6);
            ctx.shadowBlur = 0;
        }
        else if(e.type === 'quantum_shifter') {
            ctx.globalAlpha = 0.7 + Math.sin(frameCount * 0.2) * 0.3;
            ctx.fillStyle = "#00FFFF";
            ctx.shadowBlur = 25;
            ctx.shadowColor = "#00FFFF";
            for(let i = 0; i < 3; i++) {
                let offset = Math.sin(frameCount * 0.1 + i) * 5;
                ctx.fillRect(e.x + offset, e.y + i * 10, e.w, 10);
            }
            for(let i = 0; i < 5; i++) {
                let angle = (i / 5) * Math.PI * 2 + frameCount * 0.1;
                ctx.fillStyle = "#0ff";
                ctx.beginPath();
                ctx.arc(e.x + e.w/2 + Math.cos(angle) * 20, e.y + e.h/2 + Math.sin(angle) * 20, 3, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
        }
        else if(e.type === 'quantum_clone') {
            ctx.globalAlpha = 0.5;
            ctx.fillStyle = "#00FFFF";
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#00FFFF";
            ctx.fillRect(e.x, e.y, e.w, e.h);
            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
        }
        else if(e.type === 'reality_bender') {
            ctx.fillStyle = "#FF00FF";
            ctx.shadowBlur = 30;
            ctx.shadowColor = "#FF00FF";
            ctx.save();
            ctx.translate(e.x + e.w/2, e.y + e.h/2);
            ctx.rotate(Math.sin(frameCount * 0.05) * 0.3);
            ctx.fillRect(-e.w/2, -e.h/2, e.w, e.h);
            ctx.restore();
            for(let i = 0; i < 3; i++) {
                ctx.strokeStyle = `rgba(255, 0, 255, ${0.5 - i * 0.15})`;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(e.x + e.w/2, e.y + e.h/2, 20 + i * 15 + Math.sin(frameCount * 0.1 + i) * 5, 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
        }
        else if(e.type === 'dimension_walker') {
            ctx.fillStyle = "#4B0082";
            ctx.shadowBlur = 25;
            ctx.shadowColor = "#8A2BE2";
            ctx.fillRect(e.x, e.y, e.w, e.h);
            ctx.strokeStyle = "#8A2BE2";
            ctx.lineWidth = 2;
            for(let i = 0; i < 4; i++) {
                ctx.beginPath();
                ctx.moveTo(e.x + i * 10, e.y);
                ctx.lineTo(e.x + i * 10 + 5, e.y + e.h);
                ctx.stroke();
            }
            ctx.lineWidth = 1;
            ctx.fillStyle = "#FFFFFF";
            ctx.shadowBlur = 20;
            ctx.beginPath();
            ctx.arc(e.x + 10, e.y + 15, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(e.x + e.w - 10, e.y + 15, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
        else if(e.type === 'chaos_spawn') {
            let chaosColor = e.chaosForm === 0 ? '#FF4500' : e.chaosForm === 1 ? '#00CED1' : '#FFD700';
            ctx.fillStyle = chaosColor;
            ctx.shadowBlur = 30;
            ctx.shadowColor = chaosColor;
            ctx.beginPath();
            for(let i = 0; i < 8; i++) {
                let angle = (i / 8) * Math.PI * 2;
                let radius = 20 + Math.sin(frameCount * 0.1 + i) * 8;
                let px = e.x + e.w/2 + Math.cos(angle) * radius;
                let py = e.y + e.h/2 + Math.sin(angle) * radius;
                if(i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = "#FFFFFF";
            ctx.shadowBlur = 20;
            ctx.beginPath();
            ctx.arc(e.x + e.w/2, e.y + e.h/2, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        ctx.fillRect(e.x, e.y, e.w, e.h);
        
        // Efeito de Escudo do Plasma Juggernaut
        if(e.type === 'plasma_juggernaut' && e.shieldActive) {
            ctx.strokeStyle = "#f80"; ctx.lineWidth = 3;
            ctx.strokeRect(e.x - 5, e.y - 5, e.w + 10, e.h + 10);
            ctx.lineWidth = 1;
        }

        // Efeito do Mirror Revenant (Clone visual)
        if(e.type === 'mirror_revenant' && e.isClone) {
            ctx.globalAlpha = 0.5;
        }

        ctx.fillStyle="#fff"; ctx.fillRect(e.x+5, e.y+5, 5, 5);
        ctx.globalAlpha = 1.0; // Reset alpha
        if(e.type==='pusher') { ctx.fillStyle="#555"; ctx.fillRect(e.x-5, e.y, 5, 30); } 
        if(e.type==='saber') { ctx.fillStyle="#fff"; ctx.fillRect(e.x+20, e.y+10, 15, 2); } 
        if(e.type==='summoner') { ctx.fillStyle="#000"; ctx.fillRect(e.x+5, e.y+10, 20, 10); }
        if(e.type==='megazord') { ctx.fillStyle="#f00"; ctx.fillRect(e.x+20, e.y+20, 10, 10); ctx.fillRect(e.x+70, e.y+20, 10, 10); } 
        if(e.type==='turret' || e.type==='turret_v2') { ctx.fillStyle="#000"; ctx.fillRect(e.x+10, e.y-10, 10, 10); }
        if(e.type==='machinegunner') { ctx.fillStyle="#444"; ctx.fillRect(e.x + (e.dx > 0 ? 25 : -10), e.y+15, 15, 5); }
        if(e.type==='scientist') { ctx.fillStyle="#fff"; ctx.fillRect(e.x+10, e.y+5, 10, 10); ctx.fillStyle="#0af"; ctx.fillRect(e.x+12, e.y+7, 6, 6); }
        if(e.type==='zigzag_shooter') { ctx.strokeStyle="#a0f"; ctx.strokeRect(e.x-2, e.y-2, e.w+4, e.h+4); }
        if(e.type==='time_warden') { ctx.strokeStyle="#0ff"; ctx.strokeRect(e.x-5, e.y-5, e.w+10, e.h+10); if(frameCount%10<5) ctx.fillRect(e.x+5, e.y+5, 20, 20); }
        if(e.type==='parasite') { ctx.fillStyle="#505"; ctx.beginPath(); ctx.arc(e.x+15, e.y+15, 10+Math.sin(frameCount/10)*5, 0, Math.PI*2); ctx.fill(); }
        if(e.type==='engineer') { ctx.fillStyle="#444"; ctx.fillRect(e.x+5, e.y-10, 20, 10); ctx.fillStyle="#fd0"; ctx.fillRect(e.x+10, e.y-5, 10, 5); }
        if(e.type==='mirror') { ctx.globalAlpha = 0.6; ctx.fillStyle=playerColor; ctx.fillRect(e.x, e.y, e.w, e.h); ctx.globalAlpha = 1.0; }
        if(e.type==='black_hole') { ctx.shadowBlur = 20; ctx.shadowColor = "#a0f"; ctx.fillStyle="#000"; ctx.beginPath(); ctx.arc(e.x+15, e.y+15, 20, 0, Math.PI*2); ctx.fill(); ctx.shadowBlur = 0; }
        if(e.type==='kamikaze') { ctx.globalAlpha = e.alpha || 1; ctx.fillStyle="#f50"; ctx.fillRect(e.x, e.y, e.w, e.h); ctx.globalAlpha = 1; }
        if(e.type==='void_shadow') { 
            ctx.fillStyle = e.isReal ? "rgba(40,0,80,0.7)" : "rgba(0,0,0,0.6)"; 
            ctx.fillRect(e.x, e.y, e.w, e.h); 
            ctx.strokeStyle = e.isReal ? "#f0f" : "#a0f"; 
            if(e.isReal) {
                ctx.shadowBlur = 10 + Math.sin(frameCount/5)*5;
                ctx.shadowColor = "#f0f";
            }
            ctx.strokeRect(e.x, e.y, e.w, e.h); 
            ctx.shadowBlur = 0;
        }
        
        // ===== UPDATE 10.0: DESIGNS ÚNICOS PARA CADA INIMIGO =====
        
        // 🌋 BIOMA VULCÃO
        if(e.type === 'lava_golem') {
            // Corpo rochoso com lava
            ctx.fillStyle = "#200"; ctx.fillRect(e.x+5, e.y+5, e.w-10, e.h-10);
            ctx.fillStyle = "#f40"; 
            ctx.fillRect(e.x+10, e.y+10, 5, 5); // Olhos de lava
            ctx.fillRect(e.x+e.w-15, e.y+10, 5, 5);
            // Rachaduras com lava
            for(let i = 0; i < 3; i++) {
                ctx.fillRect(e.x+8+i*8, e.y+20+i*5, 3, 8);
            }
        }
        if(e.type === 'fire_elemental') {
            // Forma flamejante
            ctx.globalAlpha = 0.8;
            ctx.fillStyle = "#ff0";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+15, 15+Math.sin(frameCount/5)*3, 0, Math.PI*2);
            ctx.fill();
            ctx.fillStyle = "#f80";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+15, 10+Math.sin(frameCount/5)*2, 0, Math.PI*2);
            ctx.fill();
            ctx.globalAlpha = 1;
        }
        if(e.type === 'magma_worm') {
            // Corpo segmentado
            ctx.globalAlpha = e.alpha || 1;
            for(let i = 0; i < 3; i++) {
                ctx.fillStyle = i % 2 === 0 ? "#a30" : "#f40";
                ctx.beginPath();
                ctx.arc(e.x+15, e.y+10+i*10, 12, 0, Math.PI*2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
        }
        if(e.type === 'ash_wraith') {
            // Forma etérea
            ctx.globalAlpha = e.alpha || 0.5;
            ctx.fillStyle = "#666";
            ctx.fillRect(e.x, e.y, e.w, e.h);
            ctx.fillStyle = "#aaa";
            ctx.fillRect(e.x+5, e.y+5, 5, 5); // Olhos
            ctx.fillRect(e.x+20, e.y+5, 5, 5);
            ctx.globalAlpha = 1;
        }
        if(e.type === 'volcano_bat') {
            // Asas de fogo
            ctx.fillStyle = "#f50";
            ctx.beginPath();
            ctx.moveTo(e.x, e.y+10);
            ctx.lineTo(e.x-10, e.y);
            ctx.lineTo(e.x, e.y+5);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(e.x+e.w, e.y+10);
            ctx.lineTo(e.x+e.w+10, e.y);
            ctx.lineTo(e.x+e.w, e.y+5);
            ctx.fill();
        }
        
        // ❄️ BIOMA GELO
        if(e.type === 'ice_golem') {
            // Corpo de gelo cristalino
            ctx.strokeStyle = "#0ff";
            ctx.lineWidth = 2;
            ctx.strokeRect(e.x+5, e.y+5, e.w-10, e.h-10);
            ctx.fillStyle = "#0af";
            ctx.fillRect(e.x+10, e.y+10, 5, 5); // Olhos
            ctx.fillRect(e.x+e.w-15, e.y+10, 5, 5);
            ctx.lineWidth = 1;
        }
        if(e.type === 'frost_spirit') {
            // Aura congelante
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#0af";
            ctx.fillStyle = "#aef";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+15, 12, 0, Math.PI*2);
            ctx.fill();
            ctx.shadowBlur = 0;
            // Cristais flutuantes
            for(let i = 0; i < 4; i++) {
                let angle = (i/4)*Math.PI*2 + frameCount/20;
                ctx.fillStyle = "#0ff";
                ctx.fillRect(e.x+15+Math.cos(angle)*20, e.y+15+Math.sin(angle)*20, 3, 3);
            }
        }
        if(e.type === 'snow_wolf') {
            // Pelagem branca
            ctx.fillStyle = "#fff";
            ctx.fillRect(e.x+5, e.y+5, e.w-10, e.h-10);
            ctx.fillStyle = "#08f"; // Olhos azuis
            ctx.fillRect(e.x+8, e.y+8, 3, 3);
            ctx.fillRect(e.x+e.w-11, e.y+8, 3, 3);
            // Cauda
            ctx.fillStyle = "#eee";
            ctx.fillRect(e.x-8, e.y+15, 10, 5);
        }
        if(e.type === 'blizzard_mage') {
            // Cajado de gelo
            ctx.fillStyle = "#08f";
            ctx.fillRect(e.x+e.w+5, e.y+5, 3, 25);
            ctx.fillStyle = "#0ff";
            ctx.beginPath();
            ctx.arc(e.x+e.w+6, e.y+5, 5, 0, Math.PI*2);
            ctx.fill();
            // Capuz
            ctx.fillStyle = "#08f";
            ctx.fillRect(e.x+5, e.y, e.w-10, 10);
        }
        if(e.type === 'frozen_knight') {
            // Armadura de gelo
            ctx.strokeStyle = "#0cf";
            ctx.lineWidth = 3;
            ctx.strokeRect(e.x, e.y, e.w, e.h);
            ctx.lineWidth = 1;
            // Escudo
            if(e.shieldActive) {
                ctx.fillStyle = "rgba(0,255,255,0.3)";
                ctx.beginPath();
                ctx.arc(e.x+15, e.y+15, 25, 0, Math.PI*2);
                ctx.fill();
            }
        }
        
        // 🌿 BIOMA FLORESTA
        if(e.type === 'treant') {
            // Textura de madeira
            ctx.fillStyle = "#630";
            for(let i = 0; i < 5; i++) {
                ctx.fillRect(e.x+5+i*5, e.y+5, 2, e.h-10);
            }
            // Folhas no topo
            ctx.fillStyle = "#0a0";
            ctx.fillRect(e.x-5, e.y-10, e.w+10, 10);
            // Raízes quando enraizado
            if(e.rooted) {
                ctx.fillStyle = "#420";
                ctx.fillRect(e.x+5, e.y+e.h, 5, 10);
                ctx.fillRect(e.x+e.w-10, e.y+e.h, 5, 10);
            }
        }
        if(e.type === 'poison_mushroom') {
            // Chapéu de cogumelo
            ctx.fillStyle = "#0a0";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+10, 15, Math.PI, 0);
            ctx.fill();
            // Pintas venenosas
            ctx.fillStyle = "#0f0";
            for(let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.arc(e.x+8+i*7, e.y+8, 2, 0, Math.PI*2);
                ctx.fill();
            }
            // Tronco
            ctx.fillStyle = "#efe";
            ctx.fillRect(e.x+12, e.y+15, 6, 15);
        }
        if(e.type === 'vine_monster') {
            // Vinhas entrelaçadas
            ctx.strokeStyle = "#080";
            ctx.lineWidth = 3;
            for(let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.moveTo(e.x+10+i*5, e.y);
                ctx.lineTo(e.x+10+i*5, e.y+e.h);
                ctx.stroke();
            }
            ctx.lineWidth = 1;
            // Espinhos
            ctx.fillStyle = "#0a0";
            for(let i = 0; i < 6; i++) {
                ctx.fillRect(e.x+5+i*4, e.y+5+i*4, 3, 3);
            }
        }
        if(e.type === 'forest_spirit') {
            // Aura verde
            ctx.globalAlpha = e.alpha || 1;
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#0f0";
            ctx.fillStyle = "#0f0";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+15, 15, 0, Math.PI*2);
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.globalAlpha = 1;
        }
        if(e.type === 'wild_boar') {
            // Presas
            ctx.fillStyle = "#fff";
            ctx.fillRect(e.x+(e.dx>0?e.w:0), e.y+15, 5, 3);
            ctx.fillRect(e.x+(e.dx>0?e.w:0), e.y+20, 5, 3);
            // Pelo
            ctx.fillStyle = "#420";
            for(let i = 0; i < 4; i++) {
                ctx.fillRect(e.x+5+i*6, e.y, 2, 5);
            }
        }
        
        // 🏜️ BIOMA DESERTO
        if(e.type === 'sand_worm') {
            // Corpo segmentado de areia
            ctx.globalAlpha = e.alpha || 1;
            for(let i = 0; i < 4; i++) {
                ctx.fillStyle = i % 2 === 0 ? "#da0" : "#ca0";
                ctx.fillRect(e.x, e.y+i*8, e.w, 8);
            }
            // Boca
            ctx.fillStyle = "#000";
            ctx.fillRect(e.x+10, e.y+5, 10, 5);
            ctx.globalAlpha = 1;
        }
        if(e.type === 'scorpion') {
            // Pinças
            ctx.fillStyle = "#a80";
            ctx.fillRect(e.x-8, e.y+10, 8, 5);
            ctx.fillRect(e.x+e.w, e.y+10, 8, 5);
            // Ferrão
            ctx.fillStyle = "#000";
            ctx.fillRect(e.x+e.w/2, e.y-10, 3, 10);
            ctx.fillStyle = "#f00";
            ctx.fillRect(e.x+e.w/2, e.y-12, 3, 3);
        }
        if(e.type === 'mummy') {
            // Bandagens
            ctx.strokeStyle = "#fff";
            ctx.lineWidth = 2;
            for(let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.moveTo(e.x, e.y+i*6);
                ctx.lineTo(e.x+e.w, e.y+i*6);
                ctx.stroke();
            }
            ctx.lineWidth = 1;
            // Olhos verdes
            ctx.fillStyle = "#0f0";
            ctx.fillRect(e.x+8, e.y+8, 3, 5);
            ctx.fillRect(e.x+e.w-11, e.y+8, 3, 5);
        }
        if(e.type === 'sand_golem') {
            // Corpo de areia compactada
            ctx.fillStyle = "#ca0";
            ctx.fillRect(e.x+5, e.y+5, e.w-10, e.h-10);
            // Olhos de pedra
            ctx.fillStyle = "#000";
            ctx.fillRect(e.x+10, e.y+10, 5, 5);
            ctx.fillRect(e.x+e.w-15, e.y+10, 5, 5);
            // Rachaduras
            ctx.strokeStyle = "#a80";
            ctx.beginPath();
            ctx.moveTo(e.x+15, e.y+20);
            ctx.lineTo(e.x+20, e.y+30);
            ctx.stroke();
        }
        if(e.type === 'desert_bandit') {
            // Turbante
            ctx.fillStyle = "#a60";
            ctx.fillRect(e.x+5, e.y, e.w-10, 8);
            // Máscara
            ctx.fillStyle = "#630";
            ctx.fillRect(e.x+5, e.y+8, e.w-10, 15);
            // Olhos
            ctx.fillStyle = "#fff";
            ctx.fillRect(e.x+8, e.y+12, 3, 3);
            ctx.fillRect(e.x+e.w-11, e.y+12, 3, 3);
            // Adaga
            ctx.fillStyle = "#aaa";
            ctx.fillRect(e.x+(e.dx>0?e.w:0), e.y+15, 8, 2);
        }
        
        // 🌊 BIOMA OCEANO
        if(e.type === 'shark') {
            // Barbatana dorsal
            ctx.fillStyle = "#036";
            ctx.beginPath();
            ctx.moveTo(e.x+e.w/2, e.y-10);
            ctx.lineTo(e.x+e.w/2-5, e.y);
            ctx.lineTo(e.x+e.w/2+5, e.y);
            ctx.fill();
            // Dentes
            ctx.fillStyle = "#fff";
            for(let i = 0; i < 5; i++) {
                ctx.fillRect(e.x+5+i*5, e.y+20, 2, 4);
            }
        }
        if(e.type === 'jellyfish') {
            // Corpo translúcido
            ctx.globalAlpha = 0.6;
            ctx.fillStyle = "#f8f";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+10, 12, Math.PI, 0);
            ctx.fill();
            ctx.globalAlpha = 1;
            // Tentáculos
            ctx.strokeStyle = "#f8f";
            for(let i = 0; i < 4; i++) {
                ctx.beginPath();
                ctx.moveTo(e.x+8+i*6, e.y+15);
                ctx.lineTo(e.x+8+i*6+Math.sin(frameCount/10+i)*3, e.y+30);
                ctx.stroke();
            }
        }
        if(e.type === 'kraken') {
            // Corpo massivo
            ctx.fillStyle = "#204";
            ctx.fillRect(e.x+10, e.y+10, e.w-20, e.h-20);
            // Olhos grandes
            ctx.fillStyle = "#ff0";
            ctx.beginPath();
            ctx.arc(e.x+20, e.y+20, 8, 0, Math.PI*2);
            ctx.fill();
            ctx.arc(e.x+e.w-20, e.y+20, 8, 0, Math.PI*2);
            ctx.fill();
        }
        if(e.type === 'tentacle') {
            // Tentáculo ondulante
            ctx.strokeStyle = "#508";
            ctx.lineWidth = e.w;
            ctx.beginPath();
            ctx.moveTo(e.x, e.y);
            ctx.lineTo(e.x+Math.sin(frameCount/10)*5, e.y+e.h);
            ctx.stroke();
            ctx.lineWidth = 1;
            // Ventosas
            ctx.fillStyle = "#a0a";
            for(let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.arc(e.x, e.y+i*20, 4, 0, Math.PI*2);
                ctx.fill();
            }
        }
        if(e.type === 'mermaid') {
            // Cabelo
            ctx.fillStyle = "#0af";
            ctx.fillRect(e.x+5, e.y, e.w-10, 10);
            // Rosto
            ctx.fillStyle = "#fcc";
            ctx.fillRect(e.x+8, e.y+10, e.w-16, 10);
            // Cauda de peixe
            ctx.fillStyle = "#0af";
            ctx.beginPath();
            ctx.moveTo(e.x+e.w/2, e.y+e.h);
            ctx.lineTo(e.x+e.w/2-8, e.y+e.h+10);
            ctx.lineTo(e.x+e.w/2+8, e.y+e.h+10);
            ctx.fill();
        }
        if(e.type === 'water_elemental') {
            // Forma líquida ondulante
            ctx.globalAlpha = e.alpha || 0.7;
            ctx.fillStyle = "#08f";
            for(let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.arc(e.x+10+i*5, e.y+15+Math.sin(frameCount/10+i)*5, 8, 0, Math.PI*2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
        }
        
        // 🏭 BIOMA TECH
        if(e.type === 'security_bot') {
            // Corpo robótico
            ctx.strokeStyle = "#fff";
            ctx.strokeRect(e.x+5, e.y+5, e.w-10, e.h-10);
            // Olho vermelho
            ctx.fillStyle = e.alarmActive ? "#f00" : "#0f0";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+15, 5, 0, Math.PI*2);
            ctx.fill();
            // Antena
            ctx.strokeStyle = "#aaa";
            ctx.beginPath();
            ctx.moveTo(e.x+15, e.y);
            ctx.lineTo(e.x+15, e.y-10);
            ctx.stroke();
        }
        if(e.type === 'laser_turret') {
            // Base
            ctx.fillStyle = "#666";
            ctx.fillRect(e.x+5, e.y+e.h-10, e.w-10, 10);
            // Canhão
            ctx.fillStyle = "#f00";
            ctx.fillRect(e.x+10, e.y+10, 10, 5);
            // Luz de mira
            ctx.fillStyle = "#f00";
            ctx.beginPath();
            ctx.arc(e.x+20, e.y+12, 2, 0, Math.PI*2);
            ctx.fill();
        }
        if(e.type === 'hacker') {
            // Capuz
            ctx.fillStyle = "#000";
            ctx.fillRect(e.x+5, e.y, e.w-10, 12);
            // Tela de código
            ctx.fillStyle = "#0f0";
            for(let i = 0; i < 3; i++) {
                ctx.fillRect(e.x+8+i*6, e.y+15+i*3, 4, 2);
            }
        }
        if(e.type === 'mech_spider') {
            // Pernas mecânicas
            ctx.strokeStyle = "#666";
            ctx.lineWidth = 2;
            for(let i = 0; i < 4; i++) {
                let side = i < 2 ? -1 : 1;
                ctx.beginPath();
                ctx.moveTo(e.x+e.w/2, e.y+e.h/2);
                ctx.lineTo(e.x+e.w/2+side*15, e.y+e.h+10);
                ctx.stroke();
            }
            ctx.lineWidth = 1;
            // Corpo central
            ctx.fillStyle = "#444";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+15, 10, 0, Math.PI*2);
            ctx.fill();
        }
        if(e.type === 'ai_core') {
            // Núcleo pulsante
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#0ff";
            ctx.fillStyle = "#0ff";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+15, 12+Math.sin(frameCount/10)*3, 0, Math.PI*2);
            ctx.fill();
            ctx.shadowBlur = 0;
            // Circuitos
            ctx.strokeStyle = "#0af";
            for(let i = 0; i < 4; i++) {
                let angle = (i/4)*Math.PI*2 + frameCount/30;
                ctx.beginPath();
                ctx.moveTo(e.x+15, e.y+15);
                ctx.lineTo(e.x+15+Math.cos(angle)*20, e.y+15+Math.sin(angle)*20);
                ctx.stroke();
            }
        }
        
        // 🌌 BIOMA ESPAÇO
        if(e.type === 'asteroid') {
            // Superfície rochosa irregular
            ctx.fillStyle = "#666";
            ctx.fillRect(e.x+3, e.y+3, e.w-6, e.h-6);
            ctx.fillStyle = "#888";
            ctx.fillRect(e.x+8, e.y+8, 5, 5);
            ctx.fillRect(e.x+18, e.y+15, 4, 4);
            // Crateras
            ctx.strokeStyle = "#444";
            ctx.beginPath();
            ctx.arc(e.x+10, e.y+10, 4, 0, Math.PI*2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(e.x+20, e.y+20, 3, 0, Math.PI*2);
            ctx.stroke();
        }
        if(e.type === 'space_pirate') {
            // Capacete espacial
            ctx.fillStyle = "#444";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+10, 10, 0, Math.PI*2);
            ctx.fill();
            // Visor
            ctx.fillStyle = "#0af";
            ctx.fillRect(e.x+8, e.y+8, 14, 6);
            // Jetpack
            ctx.fillStyle = "#f80";
            ctx.fillRect(e.x+5, e.y+20, 5, 10);
            ctx.fillRect(e.x+20, e.y+20, 5, 10);
            // Chamas do jetpack
            if(frameCount % 4 < 2) {
                ctx.fillStyle = "#ff0";
                ctx.fillRect(e.x+6, e.y+30, 3, 5);
                ctx.fillRect(e.x+21, e.y+30, 3, 5);
            }
        }
        if(e.type === 'alien_queen') {
            // Cabeça alongada
            ctx.fillStyle = "#0a0";
            ctx.fillRect(e.x+5, e.y, e.w-10, 15);
            ctx.fillRect(e.x+10, e.y-5, e.w-20, 5);
            // Olhos compostos
            ctx.fillStyle = "#000";
            for(let i = 0; i < 4; i++) {
                ctx.fillRect(e.x+8+i*4, e.y+5, 2, 2);
            }
            // Abdômen de ovos
            ctx.fillStyle = "#0f0";
            ctx.fillRect(e.x+5, e.y+20, e.w-10, 10);
            for(let i = 0; i < 3; i++) {
                ctx.fillStyle = "#afa";
                ctx.beginPath();
                ctx.arc(e.x+10+i*6, e.y+25, 3, 0, Math.PI*2);
                ctx.fill();
            }
        }
        if(e.type === 'cosmic_horror') {
            // Forma incompreensível
            ctx.globalAlpha = 0.8;
            ctx.shadowBlur = 25;
            ctx.shadowColor = "#a0f";
            ctx.fillStyle = "#a0f";
            // Múltiplos olhos flutuantes
            for(let i = 0; i < 5; i++) {
                let angle = (i/5)*Math.PI*2 + frameCount/20;
                ctx.beginPath();
                ctx.arc(e.x+15+Math.cos(angle)*12, e.y+15+Math.sin(angle)*12, 4, 0, Math.PI*2);
                ctx.fill();
            }
            // Tentáculos dimensionais
            ctx.strokeStyle = "#a0f";
            ctx.lineWidth = 2;
            for(let i = 0; i < 4; i++) {
                ctx.beginPath();
                ctx.moveTo(e.x+15, e.y+15);
                ctx.lineTo(e.x+15+Math.sin(frameCount/10+i)*20, e.y+15+Math.cos(frameCount/10+i)*20);
                ctx.stroke();
            }
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
            ctx.globalAlpha = 1;
        }
        if(e.type === 'star_eater') {
            // Núcleo estelar
            ctx.shadowBlur = 30;
            ctx.shadowColor = "#ff0";
            ctx.fillStyle = "#ff0";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+15, 15+Math.sin(frameCount/8)*5, 0, Math.PI*2);
            ctx.fill();
            // Camada interna
            ctx.fillStyle = "#f80";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+15, 10+Math.sin(frameCount/8)*3, 0, Math.PI*2);
            ctx.fill();
            ctx.shadowBlur = 0;
            // Raios de luz
            ctx.strokeStyle = "#ff0";
            ctx.lineWidth = 2;
            for(let i = 0; i < 8; i++) {
                let angle = (i/8)*Math.PI*2 + frameCount/15;
                ctx.beginPath();
                ctx.moveTo(e.x+15, e.y+15);
                ctx.lineTo(e.x+15+Math.cos(angle)*25, e.y+15+Math.sin(angle)*25);
                ctx.stroke();
            }
            ctx.lineWidth = 1;
        }
        
        // 🎪 BIOMA CARNIVAL
        if(e.type === 'clown') {
            // Nariz vermelho
            ctx.fillStyle = "#f00";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+15, 4, 0, Math.PI*2);
            ctx.fill();
            // Cabelo colorido
            ctx.fillStyle = "#fa0";
            ctx.fillRect(e.x+2, e.y+2, 5, 8);
            ctx.fillRect(e.x+23, e.y+2, 5, 8);
            // Sorriso
            ctx.strokeStyle = "#000";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+18, 8, 0, Math.PI);
            ctx.stroke();
            ctx.lineWidth = 1;
        }
        if(e.type === 'juggler') {
            // Bolas de malabarismo
            if(e.balls) {
                e.balls.forEach(ball => {
                    ctx.fillStyle = ball.color || "#f0f";
                    ctx.beginPath();
                    ctx.arc(ball.x, ball.y, 4, 0, Math.PI*2);
                    ctx.fill();
                });
            }
            // Mãos levantadas
            ctx.fillStyle = "#fcc";
            ctx.fillRect(e.x-5, e.y+10, 5, 3);
            ctx.fillRect(e.x+e.w, e.y+10, 5, 3);
        }
        if(e.type === 'strongman') {
            // Músculos grandes
            ctx.fillStyle = "#fcc";
            ctx.fillRect(e.x+5, e.y+10, e.w-10, e.h-10);
            // Bigode
            ctx.fillStyle = "#000";
            ctx.fillRect(e.x+8, e.y+15, 6, 2);
            ctx.fillRect(e.x+16, e.y+15, 6, 2);
            // Halteres
            ctx.fillStyle = "#444";
            ctx.fillRect(e.x-10, e.y+15, 8, 3);
            ctx.fillRect(e.x+e.w+2, e.y+15, 8, 3);
            ctx.fillStyle = "#666";
            ctx.fillRect(e.x-12, e.y+13, 3, 7);
            ctx.fillRect(e.x+e.w+8, e.y+13, 3, 7);
        }
        if(e.type === 'acrobat') {
            // Roupa de acrobata
            ctx.fillStyle = "#f0f";
            ctx.fillRect(e.x+8, e.y+8, e.w-16, e.h-16);
            // Fita
            ctx.strokeStyle = "#fa0";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(e.x+15, e.y+5);
            ctx.lineTo(e.x+15+Math.sin(frameCount/5)*10, e.y-10);
            ctx.stroke();
            ctx.lineWidth = 1;
            // Pose dinâmica (braços estendidos)
            ctx.fillStyle = "#fcc";
            ctx.fillRect(e.x-8, e.y+12, 8, 3);
            ctx.fillRect(e.x+e.w, e.y+12, 8, 3);
        }
        if(e.type === 'ringmaster') {
            // Cartola
            ctx.fillStyle = "#000";
            ctx.fillRect(e.x+8, e.y-8, 14, 8);
            ctx.fillRect(e.x+5, e.y-2, 20, 3);
            // Bigode elegante
            ctx.fillStyle = "#000";
            ctx.fillRect(e.x+5, e.y+15, 8, 2);
            ctx.fillRect(e.x+17, e.y+15, 8, 2);
            // Bengala
            ctx.strokeStyle = "#fff";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(e.x+e.w+5, e.y+10);
            ctx.lineTo(e.x+e.w+5, e.y+25);
            ctx.stroke();
            ctx.lineWidth = 1;
            // Aura de comando
            if(e.commandAura) {
                ctx.strokeStyle = "rgba(255,215,0,0.5)";
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(e.x+15, e.y+15, 40, 0, Math.PI*2);
                ctx.stroke();
                ctx.lineWidth = 1;
            }
        }
        
        // 😈 BIOMA INFERNO
        if(e.type === 'demon') {
            // Chifres
            ctx.fillStyle = "#800";
            ctx.beginPath();
            ctx.moveTo(e.x+5, e.y+5);
            ctx.lineTo(e.x+2, e.y-5);
            ctx.lineTo(e.x+8, e.y+5);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(e.x+e.w-5, e.y+5);
            ctx.lineTo(e.x+e.w-2, e.y-5);
            ctx.lineTo(e.x+e.w-8, e.y+5);
            ctx.fill();
            // Olhos vermelhos brilhantes
            ctx.shadowBlur = 10;
            ctx.shadowColor = "#f00";
            ctx.fillStyle = "#f00";
            ctx.fillRect(e.x+8, e.y+10, 4, 4);
            ctx.fillRect(e.x+18, e.y+10, 4, 4);
            ctx.shadowBlur = 0;
            // Cauda
            ctx.strokeStyle = "#a00";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(e.x+e.w/2, e.y+e.h);
            ctx.lineTo(e.x+e.w/2+Math.sin(frameCount/10)*8, e.y+e.h+15);
            ctx.stroke();
            ctx.lineWidth = 1;
        }
        if(e.type === 'hellhound') {
            // Pelagem flamejante
            ctx.fillStyle = "#a00";
            ctx.fillRect(e.x+5, e.y+5, e.w-10, e.h-10);
            // Chamas no corpo
            ctx.fillStyle = "#f50";
            for(let i = 0; i < 4; i++) {
                ctx.fillRect(e.x+5+i*5, e.y+2, 3, 5);
            }
            // Olhos de fogo
            ctx.fillStyle = "#ff0";
            ctx.fillRect(e.x+8, e.y+8, 3, 3);
            ctx.fillRect(e.x+e.w-11, e.y+8, 3, 3);
            // Presas
            ctx.fillStyle = "#fff";
            ctx.fillRect(e.x+(e.dx>0?e.w:0), e.y+15, 4, 3);
            ctx.fillRect(e.x+(e.dx>0?e.w:0), e.y+19, 4, 3);
        }
        if(e.type === 'imp') {
            // Corpo pequeno e ágil
            ctx.fillStyle = "#f50";
            ctx.fillRect(e.x+8, e.y+8, e.w-16, e.h-16);
            // Chifres pequenos
            ctx.fillStyle = "#800";
            ctx.fillRect(e.x+8, e.y+5, 2, 5);
            ctx.fillRect(e.x+20, e.y+5, 2, 5);
            // Tridente
            ctx.strokeStyle = "#000";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(e.x+e.w+5, e.y+15);
            ctx.lineTo(e.x+e.w+15, e.y+15);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(e.x+e.w+13, e.y+12);
            ctx.lineTo(e.x+e.w+15, e.y+15);
            ctx.lineTo(e.x+e.w+13, e.y+18);
            ctx.stroke();
            ctx.lineWidth = 1;
        }
        if(e.type === 'succubus') {
            // Asas demoníacas
            ctx.fillStyle = "#800";
            ctx.beginPath();
            ctx.moveTo(e.x, e.y+10);
            ctx.lineTo(e.x-12, e.y+5);
            ctx.lineTo(e.x-8, e.y+15);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(e.x+e.w, e.y+10);
            ctx.lineTo(e.x+e.w+12, e.y+5);
            ctx.lineTo(e.x+e.w+8, e.y+15);
            ctx.fill();
            // Aura de charme
            if(e.charmAura) {
                ctx.strokeStyle = "rgba(255,0,170,0.5)";
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(e.x+15, e.y+15, 35, 0, Math.PI*2);
                ctx.stroke();
                ctx.lineWidth = 1;
            }
            // Cabelo longo
            ctx.fillStyle = "#f0a";
            ctx.fillRect(e.x+5, e.y, e.w-10, 8);
        }
        if(e.type === 'devil') {
            // Forma imponente
            ctx.fillStyle = "#800";
            ctx.fillRect(e.x+5, e.y+5, e.w-10, e.h-10);
            // Chifres grandes
            ctx.fillStyle = "#400";
            ctx.beginPath();
            ctx.moveTo(e.x+8, e.y+8);
            ctx.lineTo(e.x+5, e.y-10);
            ctx.lineTo(e.x+12, e.y+8);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(e.x+e.w-8, e.y+8);
            ctx.lineTo(e.x+e.w-5, e.y-10);
            ctx.lineTo(e.x+e.w-12, e.y+8);
            ctx.fill();
            // Olhos flamejantes
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#f00";
            ctx.fillStyle = "#ff0";
            ctx.fillRect(e.x+10, e.y+12, 5, 5);
            ctx.fillRect(e.x+e.w-15, e.y+12, 5, 5);
            ctx.shadowBlur = 0;
            // Indicador de fase (se for boss multi-fase)
            if(e.phase && e.phase > 1) {
                ctx.fillStyle = "#f00";
                for(let i = 0; i < e.phase; i++) {
                    ctx.fillRect(e.x+8+i*6, e.y-5, 4, 3);
                }
            }
        }
        
        // 😇 BIOMA CELESTIAL
        if(e.type === 'fallen_angel') {
            // Asas caídas (cinzas)
            ctx.fillStyle = "#aaa";
            ctx.beginPath();
            ctx.moveTo(e.x, e.y+10);
            ctx.lineTo(e.x-15, e.y+5);
            ctx.lineTo(e.x-10, e.y+20);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(e.x+e.w, e.y+10);
            ctx.lineTo(e.x+e.w+15, e.y+5);
            ctx.lineTo(e.x+e.w+10, e.y+20);
            ctx.fill();
            // Halo quebrado
            ctx.strokeStyle = "#666";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(e.x+15, e.y-5, 8, 0, Math.PI);
            ctx.stroke();
            ctx.lineWidth = 1;
            // Olhos tristes
            ctx.fillStyle = "#08f";
            ctx.fillRect(e.x+10, e.y+12, 3, 3);
            ctx.fillRect(e.x+17, e.y+12, 3, 3);
        }
        if(e.type === 'seraph') {
            // Múltiplas asas douradas
            ctx.fillStyle = "#ff0";
            for(let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.moveTo(e.x, e.y+8+i*6);
                ctx.lineTo(e.x-12-i*3, e.y+5+i*6);
                ctx.lineTo(e.x-8-i*3, e.y+15+i*6);
                ctx.fill();
                ctx.beginPath();
                ctx.moveTo(e.x+e.w, e.y+8+i*6);
                ctx.lineTo(e.x+e.w+12+i*3, e.y+5+i*6);
                ctx.lineTo(e.x+e.w+8+i*3, e.y+15+i*6);
                ctx.fill();
            }
            // Halo brilhante
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#ff0";
            ctx.strokeStyle = "#ff0";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(e.x+15, e.y-5, 10, 0, Math.PI*2);
            ctx.stroke();
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
        }
        if(e.type === 'cherub') {
            // Corpo pequeno e fofo
            ctx.fillStyle = "#fcc";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+15, 12, 0, Math.PI*2);
            ctx.fill();
            // Asas pequenas
            ctx.fillStyle = "#faa";
            ctx.beginPath();
            ctx.moveTo(e.x, e.y+12);
            ctx.lineTo(e.x-8, e.y+8);
            ctx.lineTo(e.x-5, e.y+16);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(e.x+e.w, e.y+12);
            ctx.lineTo(e.x+e.w+8, e.y+8);
            ctx.lineTo(e.x+e.w+5, e.y+16);
            ctx.fill();
            // Halo pequeno
            ctx.strokeStyle = "#fa0";
            ctx.beginPath();
            ctx.arc(e.x+15, e.y+3, 6, 0, Math.PI*2);
            ctx.stroke();
            // Olhos grandes
            ctx.fillStyle = "#000";
            ctx.fillRect(e.x+10, e.y+12, 3, 3);
            ctx.fillRect(e.x+17, e.y+12, 3, 3);
        }
        if(e.type === 'archangel') {
            // Armadura divina
            ctx.strokeStyle = "#0ff";
            ctx.lineWidth = 3;
            ctx.strokeRect(e.x+5, e.y+5, e.w-10, e.h-10);
            ctx.lineWidth = 1;
            // Asas majestosas
            ctx.fillStyle = "#0ff";
            ctx.beginPath();
            ctx.moveTo(e.x, e.y+15);
            ctx.lineTo(e.x-20, e.y);
            ctx.lineTo(e.x-15, e.y+25);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(e.x+e.w, e.y+15);
            ctx.lineTo(e.x+e.w+20, e.y);
            ctx.lineTo(e.x+e.w+15, e.y+25);
            ctx.fill();
            // Espada flamejante
            ctx.strokeStyle = "#ff0";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(e.x+e.w+5, e.y+10);
            ctx.lineTo(e.x+e.w+20, e.y+10);
            ctx.stroke();
            ctx.lineWidth = 1;
            // Halo poderoso
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#0ff";
            ctx.strokeStyle = "#0ff";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(e.x+15, e.y-8, 12, 0, Math.PI*2);
            ctx.stroke();
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
        }
        if(e.type === 'divine_beast') {
            // Corpo leonino
            ctx.fillStyle = "#fa0";
            ctx.fillRect(e.x+5, e.y+10, e.w-10, e.h-10);
            // Juba flamejante
            ctx.fillStyle = "#ff0";
            for(let i = 0; i < 6; i++) {
                let angle = (i/6)*Math.PI*2 + frameCount/15;
                ctx.fillRect(e.x+15+Math.cos(angle)*15, e.y+10+Math.sin(angle)*15, 4, 4);
            }
            // Asas divinas
            ctx.fillStyle = "#fff";
            ctx.beginPath();
            ctx.moveTo(e.x, e.y+15);
            ctx.lineTo(e.x-18, e.y+5);
            ctx.lineTo(e.x-12, e.y+25);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(e.x+e.w, e.y+15);
            ctx.lineTo(e.x+e.w+18, e.y+5);
            ctx.lineTo(e.x+e.w+12, e.y+25);
            ctx.fill();
            // Olhos divinos
            ctx.shadowBlur = 10;
            ctx.shadowColor = "#fa0";
            ctx.fillStyle = "#ff0";
            ctx.fillRect(e.x+10, e.y+12, 4, 4);
            ctx.fillRect(e.x+e.w-14, e.y+12, 4, 4);
            ctx.shadowBlur = 0;
        }
        
        // ===== UPDATE 11.0: DESIGNS ÚNICOS PARA NOVOS INIMIGOS =====
        
        // 👹 MINI-BOSSES (tamanho maior que inimigos normais)
        if(e.type === 'iron_colossus') {
            ctx.strokeStyle = "#aaa"; ctx.lineWidth = 4;
            ctx.strokeRect(e.x+5, e.y+5, e.w-10, e.h-10); ctx.lineWidth = 1;
            ctx.fillStyle = "#f00";
            ctx.fillRect(e.x+15, e.y+15, 8, 8); ctx.fillRect(e.x+e.w-23, e.y+15, 8, 8);
            ctx.fillStyle = "#666";
            ctx.fillRect(e.x-15, e.y+e.h/2, 15, 20); ctx.fillRect(e.x+e.w, e.y+e.h/2, 15, 20);
        }
        if(e.type === 'shadow_reaper') {
            ctx.globalAlpha = 0.7; ctx.shadowBlur = 20; ctx.shadowColor = "#f00";
            ctx.fillStyle = "#111"; ctx.fillRect(e.x, e.y, e.w, e.h);
            ctx.shadowBlur = 0; ctx.globalAlpha = 1;
            ctx.strokeStyle = "#f00"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(e.x+e.w+20, e.y+20, 15, Math.PI, Math.PI*1.5); ctx.stroke(); ctx.lineWidth = 1;
        }
        if(e.type === 'crystal_guardian') {
            ctx.strokeStyle = "#0ff"; ctx.lineWidth = 3;
            for(let i = 0; i < 3; i++) ctx.strokeRect(e.x+10+i*5, e.y+10+i*5, e.w-20-i*10, e.h-20-i*10);
            ctx.lineWidth = 1;
            for(let i = 0; i < 6; i++) {
                let angle = (i/6)*Math.PI*2 + frameCount/15;
                ctx.fillStyle = "#0ff"; ctx.fillRect(e.x+e.w/2+Math.cos(angle)*40, e.y+e.h/2+Math.sin(angle)*40, 8, 8);
            }
        }
        if(e.type === 'flame_lord') {
            ctx.shadowBlur = 25; ctx.shadowColor = "#f80"; ctx.fillStyle = "#f40";
            ctx.fillRect(e.x+10, e.y+10, e.w-20, e.h-20); ctx.shadowBlur = 0;
            for(let i = 0; i < 8; i++) {
                let angle = (i/8)*Math.PI*2 + frameCount/10;
                ctx.fillStyle = "#ff0"; ctx.fillRect(e.x+e.w/2+Math.cos(angle)*35, e.y+e.h/2+Math.sin(angle)*35, 6, 12);
            }
        }
        if(e.type === 'ice_titan') {
            ctx.strokeStyle = "#0ff"; ctx.lineWidth = 4; ctx.strokeRect(e.x, e.y, e.w, e.h); ctx.lineWidth = 1;
            for(let i = 0; i < 5; i++) {
                ctx.fillStyle = "#0af"; ctx.beginPath();
                ctx.moveTo(e.x+i*15, e.y); ctx.lineTo(e.x+i*15+7, e.y-15); ctx.lineTo(e.x+i*15+14, e.y); ctx.fill();
            }
        }
        if(e.type === 'storm_king') {
            ctx.shadowBlur = 20; ctx.shadowColor = "#ff0"; ctx.fillStyle = "#ff0";
            ctx.fillRect(e.x+10, e.y+10, e.w-20, e.h-20); ctx.shadowBlur = 0;
            if(frameCount % 10 < 3) {
                ctx.strokeStyle = "#fff"; ctx.lineWidth = 3;
                for(let i = 0; i < 4; i++) {
                    ctx.beginPath(); ctx.moveTo(e.x+e.w/2, e.y+e.h/2);
                    ctx.lineTo(e.x+e.w/2+Math.random()*60-30, e.y+e.h+Math.random()*40); ctx.stroke();
                }
                ctx.lineWidth = 1;
            }
        }
        if(e.type === 'void_herald') {
            ctx.globalAlpha = 0.8; ctx.shadowBlur = 30; ctx.shadowColor = "#a0f"; ctx.fillStyle = "#a0f";
            ctx.beginPath(); ctx.arc(e.x+e.w/2, e.y+e.h/2, e.w/2, 0, Math.PI*2); ctx.fill();
            ctx.shadowBlur = 0; ctx.globalAlpha = 1;
            for(let i = 0; i < 3; i++) {
                ctx.fillStyle = "#000"; ctx.beginPath();
                ctx.arc(e.x+20+i*10, e.y+20, 5, 0, Math.PI*2); ctx.fill();
            }
        }
        if(e.type === 'nature_warden') {
            ctx.fillStyle = "#630"; ctx.fillRect(e.x+15, e.y+15, e.w-30, e.h-30);
            ctx.fillStyle = "#0a0";
            for(let i = 0; i < 8; i++) {
                let angle = (i/8)*Math.PI*2 + frameCount/20;
                ctx.fillRect(e.x+e.w/2+Math.cos(angle)*30, e.y+e.h/2+Math.sin(angle)*30, 10, 10);
            }
        }
        if(e.type === 'tech_overlord') {
            ctx.fillStyle = "#444"; ctx.fillRect(e.x+10, e.y+10, e.w-20, e.h-20);
            ctx.strokeStyle = "#0ff"; ctx.lineWidth = 2;
            for(let i = 0; i < 4; i++) {
                ctx.beginPath(); ctx.moveTo(e.x+15+i*15, e.y+15); ctx.lineTo(e.x+15+i*15, e.y+e.h-15); ctx.stroke();
            }
            ctx.lineWidth = 1; ctx.fillStyle = "#f00";
            ctx.beginPath(); ctx.arc(e.x+e.w/2, e.y+e.h/2, 10, 0, Math.PI*2); ctx.fill();
        }
        if(e.type === 'chaos_spawn') {
            ctx.globalAlpha = 0.9;
            for(let i = 0; i < 5; i++) {
                ctx.fillStyle = ['#f00', '#0f0', '#00f', '#ff0', '#f0f'][i];
                ctx.fillRect(e.x+Math.sin(frameCount/10+i)*10, e.y+i*10, e.w-20, 10);
            }
            ctx.globalAlpha = 1;
        }
        
        // ⚔️ INIMIGOS ESPECIAIS
        if(e.type === 'mimic_chest') {
            ctx.fillStyle = "#a52"; ctx.fillRect(e.x, e.y+10, e.w, e.h-10);
            ctx.fillStyle = "#630"; ctx.fillRect(e.x, e.y, e.w, 10);
            if(e.attacking) {
                ctx.fillStyle = "#fff";
                for(let i = 0; i < 5; i++) ctx.fillRect(e.x+5+i*5, e.y+10, 3, 5);
            }
        }
        if(e.type === 'necromancer') {
            ctx.fillStyle = "#000"; ctx.fillRect(e.x+5, e.y, e.w-10, 15);
            ctx.strokeStyle = "#0a0"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(e.x+e.w+5, e.y+10); ctx.lineTo(e.x+e.w+5, e.y+30); ctx.stroke(); ctx.lineWidth = 1;
            ctx.fillStyle = "#0f0"; ctx.beginPath(); ctx.arc(e.x+e.w+5, e.y+8, 5, 0, Math.PI*2); ctx.fill();
        }
        if(e.type === 'berserker') {
            ctx.fillStyle = "#a00"; ctx.fillRect(e.x+5, e.y+5, e.w-10, e.h-10);
            ctx.fillStyle = "#888"; ctx.fillRect(e.x-10, e.y+15, 10, 3); ctx.fillRect(e.x+e.w, e.y+15, 10, 3);
            if(e.raging) {
                ctx.shadowBlur = 15; ctx.shadowColor = "#f00"; ctx.fillStyle = "#f00";
                ctx.fillRect(e.x+10, e.y+10, 4, 4); ctx.fillRect(e.x+e.w-14, e.y+10, 4, 4); ctx.shadowBlur = 0;
            }
        }
        if(e.type === 'sniper') {
            ctx.strokeStyle = "#444"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(e.x+(e.dx>0?e.w:0), e.y+15); ctx.lineTo(e.x+(e.dx>0?e.w+40:0-40), e.y+15); ctx.stroke(); ctx.lineWidth = 1;
            if(e.aiming) {
                ctx.strokeStyle = "#f00"; ctx.setLineDash([5, 5]);
                ctx.beginPath(); ctx.moveTo(e.x+(e.dx>0?e.w+40:0-40), e.y+15); ctx.lineTo(e.x+(e.dx>0?e.w+400:0-400), e.y+15); ctx.stroke();
                ctx.setLineDash([]);
            }
        }
        if(e.type === 'healer') {
            ctx.fillStyle = "#f00"; ctx.fillRect(e.x+12, e.y+8, 6, 14); ctx.fillRect(e.x+8, e.y+12, 14, 6);
            if(e.healing) {
                ctx.strokeStyle = "rgba(0,255,0,0.5)"; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.arc(e.x+15, e.y+15, 50, 0, Math.PI*2); ctx.stroke(); ctx.lineWidth = 1;
            }
        }
        if(e.type === 'shield_bearer') {
            ctx.fillStyle = "#08f"; ctx.fillRect(e.x+(e.dx>0?-15:e.w), e.y+5, 15, e.h-10);
            ctx.strokeStyle = "#0ff"; ctx.strokeRect(e.x+(e.dx>0?-15:e.w), e.y+5, 15, e.h-10);
        }
        if(e.type === 'assassin') {
            ctx.globalAlpha = e.invisible ? 0.2 : 1; ctx.fillStyle = "#111"; ctx.fillRect(e.x, e.y, e.w, e.h); ctx.globalAlpha = 1;
            if(!e.invisible) {
                ctx.fillStyle = "#aaa"; ctx.fillRect(e.x+5, e.y+15, 8, 2); ctx.fillRect(e.x+e.w-13, e.y+15, 8, 2);
            }
        }
        if(e.type === 'bomber') {
            ctx.fillStyle = "#f80"; ctx.beginPath(); ctx.arc(e.x+15, e.y+15, 12, 0, Math.PI*2); ctx.fill();
            ctx.strokeStyle = "#ff0"; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(e.x+15, e.y+3); ctx.lineTo(e.x+15, e.y-5); ctx.stroke(); ctx.lineWidth = 1;
            if(frameCount % 10 < 5) {
                ctx.fillStyle = "#ff0"; ctx.beginPath(); ctx.arc(e.x+15, e.y-5, 3, 0, Math.PI*2); ctx.fill();
            }
        }
        if(e.type === 'illusionist') {
            ctx.globalAlpha = 0.7; ctx.fillStyle = "#f0f"; ctx.fillRect(e.x, e.y, e.w, e.h); ctx.globalAlpha = 1;
            for(let i = 0; i < 3; i++) {
                let angle = (i/3)*Math.PI*2 + frameCount/15;
                ctx.fillStyle = "#fff"; ctx.fillRect(e.x+15+Math.cos(angle)*20, e.y+15+Math.sin(angle)*20, 4, 4);
            }
        }
        if(e.type === 'puppeteer') {
            ctx.strokeStyle = "#a0f"; ctx.lineWidth = 1;
            for(let i = 0; i < 4; i++) {
                ctx.beginPath(); ctx.moveTo(e.x+8+i*6, e.y); ctx.lineTo(e.x+8+i*6, e.y-30); ctx.stroke();
            }
            ctx.fillStyle = "#f0f"; ctx.fillRect(e.x+5, e.y-35, 8, 5); ctx.fillRect(e.x+e.w-13, e.y-35, 8, 5);
        }
        
        // ===== UPDATE 16.0: NOVOS TIPOS DE INIMIGOS =====
        if(e.type === 'sniper_enemy') {
            ctx.fillStyle = "#666"; ctx.fillRect(e.x, e.y, e.w, e.h);
            // Rifle sniper
            ctx.strokeStyle = "#444"; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(e.x+e.w/2, e.y+e.h/2); ctx.lineTo(e.x+e.w+50, e.y+e.h/2); ctx.stroke(); ctx.lineWidth = 1;
            // Mira laser
            if(e.aimTimer > 0) {
                ctx.strokeStyle = `rgba(255,0,0,${e.aimTimer/120})`;
                ctx.setLineDash([5, 5]);
                ctx.beginPath(); ctx.moveTo(e.x+e.w+50, e.y+e.h/2); ctx.lineTo(e.aimX, e.aimY); ctx.stroke();
                ctx.setLineDash([]);
                // Ponto de mira
                ctx.fillStyle = "#f00";
                ctx.beginPath(); ctx.arc(e.aimX, e.aimY, 5, 0, Math.PI*2); ctx.fill();
            }
        }
        if(e.type === 'healer_enemy') {
            ctx.fillStyle = "#0f8"; ctx.fillRect(e.x, e.y, e.w, e.h);
            // Cruz de cura
            ctx.fillStyle = "#fff";
            ctx.fillRect(e.x+e.w/2-2, e.y+5, 4, e.h-10);
            ctx.fillRect(e.x+5, e.y+e.h/2-2, e.w-10, 4);
            // Aura de cura
            if(e.timer % 180 < 60) {
                ctx.strokeStyle = "rgba(0,255,136,0.3)";
                ctx.lineWidth = 2;
                ctx.beginPath(); ctx.arc(e.x+e.w/2, e.y+e.h/2, 40 + (e.timer % 60), 0, Math.PI*2); ctx.stroke();
                ctx.lineWidth = 1;
            }
        }
        if(e.type === 'summoner_enemy') {
            ctx.fillStyle = "#a0f"; ctx.fillRect(e.x, e.y, e.w, e.h);
            // Cajado mágico
            ctx.strokeStyle = "#f0f"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(e.x+e.w/2, e.y); ctx.lineTo(e.x+e.w/2, e.y-20); ctx.stroke(); ctx.lineWidth = 1;
            // Orbe no topo
            ctx.fillStyle = "#f0f";
            ctx.shadowBlur = 10; ctx.shadowColor = "#f0f";
            ctx.beginPath(); ctx.arc(e.x+e.w/2, e.y-20, 5, 0, Math.PI*2); ctx.fill();
            ctx.shadowBlur = 0;
            // Círculo de invocação
            if(e.timer % 300 < 60) {
                ctx.strokeStyle = "rgba(160,0,255,0.5)";
                ctx.beginPath(); ctx.arc(e.x+e.w/2, e.y+e.h, 30, 0, Math.PI*2); ctx.stroke();
            }
        }
        if(e.type === 'berserker_enemy') {
            let color = e.enraged ? "#c00" : "#800";
            ctx.fillStyle = color; ctx.fillRect(e.x, e.y, e.w, e.h);
            // Machados duplos
            ctx.fillStyle = "#888";
            ctx.fillRect(e.x-10, e.y+10, 8, 3);
            ctx.fillRect(e.x+e.w+2, e.y+10, 8, 3);
            // Olhos vermelhos
            ctx.fillStyle = e.enraged ? "#ff0" : "#f00";
            ctx.fillRect(e.x+8, e.y+8, 4, 4);
            ctx.fillRect(e.x+e.w-12, e.y+8, 4, 4);
            // Aura de raiva
            if(e.enraged && frameCount % 5 === 0) {
                ctx.strokeStyle = "rgba(200,0,0,0.5)";
                ctx.lineWidth = 3;
                ctx.strokeRect(e.x-5, e.y-5, e.w+10, e.h+10);
                ctx.lineWidth = 1;
            }
        }
        if(e.type === 'teleporter_enemy') {
            ctx.globalAlpha = e.teleportCooldown > 0 ? 0.5 : 1;
            ctx.fillStyle = "#f0f"; ctx.fillRect(e.x, e.y, e.w, e.h);
            ctx.globalAlpha = 1;
            // Partículas de teleporte
            for(let i = 0; i < 3; i++) {
                let angle = (i/3)*Math.PI*2 + frameCount/10;
                ctx.fillStyle = "#f0f";
                ctx.fillRect(e.x+e.w/2+Math.cos(angle)*25, e.y+e.h/2+Math.sin(angle)*25, 3, 3);
            }
        }
        if(e.type === 'shield_enemy') {
            ctx.fillStyle = "#09f"; ctx.fillRect(e.x, e.y, e.w, e.h);
            // Escudo
            if(!e.shieldBroken) {
                ctx.fillStyle = "rgba(0,153,255,0.5)";
                ctx.fillRect(e.x-10, e.y-5, 15, e.h+10);
                ctx.strokeStyle = "#0ff";
                ctx.strokeRect(e.x-10, e.y-5, 15, e.h+10);
                // Barra de HP do escudo
                ctx.fillStyle = "#0ff";
                ctx.fillRect(e.x-10, e.y-10, (e.shieldHp/80)*15, 3);
            }
        }
        if(e.type === 'flying_fortress') {
            ctx.fillStyle = "#888"; ctx.fillRect(e.x, e.y, e.w, e.h);
            // Asas/propulsores
            ctx.fillStyle = "#666";
            ctx.fillRect(e.x-15, e.y+10, 15, 8);
            ctx.fillRect(e.x+e.w, e.y+10, 15, 8);
            // Canhões
            for(let i = 0; i < 3; i++) {
                ctx.fillStyle = "#444";
                ctx.fillRect(e.x+10+i*20, e.y+e.h, 8, 10);
            }
            // Luzes piscando
            if(frameCount % 20 < 10) {
                ctx.fillStyle = "#f00";
                ctx.fillRect(e.x+5, e.y+5, 4, 4);
                ctx.fillRect(e.x+e.w-9, e.y+5, 4, 4);
            }
        }
        if(e.type === 'swarm_enemy') {
            ctx.fillStyle = "#fa0"; ctx.fillRect(e.x, e.y, e.w, e.h);
            // Asas de inseto
            ctx.fillStyle = "rgba(255,170,0,0.3)";
            ctx.fillRect(e.x-5, e.y+5, 5, 10);
            ctx.fillRect(e.x+e.w, e.y+5, 5, 10);
            // Antenas
            ctx.strokeStyle = "#fa0";
            ctx.beginPath(); ctx.moveTo(e.x+5, e.y); ctx.lineTo(e.x+3, e.y-5); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(e.x+e.w-5, e.y); ctx.lineTo(e.x+e.w-3, e.y-5); ctx.stroke();
        }
        if(e.type === 'swarm_mini') {
            ctx.fillStyle = "#fa0";
            ctx.fillRect(e.x, e.y, e.w, e.h);
        }
        if(e.type === 'kamikaze_enemy') {
            let blinkColor = (e.blinking && frameCount % 10 < 5) ? "#ff0" : "#f00";
            ctx.fillStyle = blinkColor;
            ctx.shadowBlur = e.blinking ? 20 : 0;
            ctx.shadowColor = "#f00";
            ctx.beginPath(); ctx.arc(e.x+e.w/2, e.y+e.h/2, e.w/2, 0, Math.PI*2); ctx.fill();
            ctx.shadowBlur = 0;
            // Símbolo de perigo
            ctx.fillStyle = "#000";
            ctx.font = "bold 16px Arial";
            ctx.fillText("!", e.x+e.w/2-4, e.y+e.h/2+5);
            // Rastro de fumaça
            if(frameCount % 3 === 0) {
                ctx.fillStyle = "rgba(100,100,100,0.3)";
                ctx.beginPath(); ctx.arc(e.x+e.w/2, e.y+e.h, 5, 0, Math.PI*2); ctx.fill();
            }
        }
    });

    if(boss) { 
        // ===== DESIGNS VISUAIS DOS BOSSES LENDÁRIOS =====
        
        // 🔥 LEGENDARY PHOENIX
        if(boss.type === 'legendary_phoenix') {
            if(!boss.flyOffset) boss.flyOffset = 0;
            boss.flyOffset += 0.05;
            boss.y = 150 + Math.sin(boss.flyOffset) * 50;
            ctx.fillStyle = "#FF4500";
            ctx.shadowBlur = 30;
            ctx.shadowColor = "#FF4500";
            ctx.fillRect(boss.x, boss.y, boss.w, boss.h);
            for(let i = 0; i < 3; i++) {
                let wingOffset = Math.sin(frameCount * 0.1 + i) * 20;
                ctx.fillStyle = `rgba(255, ${100 + i * 50}, 0, ${0.7 - i * 0.2})`;
                ctx.beginPath();
                ctx.moveTo(boss.x, boss.y + 30);
                ctx.lineTo(boss.x - 40 - wingOffset, boss.y + 10 + i * 15);
                ctx.lineTo(boss.x - 30 - wingOffset, boss.y + 50 + i * 15);
                ctx.fill();
                ctx.beginPath();
                ctx.moveTo(boss.x + boss.w, boss.y + 30);
                ctx.lineTo(boss.x + boss.w + 40 + wingOffset, boss.y + 10 + i * 15);
                ctx.lineTo(boss.x + boss.w + 30 + wingOffset, boss.y + 50 + i * 15);
                ctx.fill();
            }
            ctx.fillStyle = "#FFD700";
            ctx.beginPath();
            ctx.arc(boss.x + boss.w/2, boss.y + 20, 25, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#FF0000";
            ctx.fillRect(boss.x + boss.w/2 - 15, boss.y + 15, 8, 8);
            ctx.fillRect(boss.x + boss.w/2 + 7, boss.y + 15, 8, 8);
            for(let i = 0; i < 5; i++) {
                ctx.fillStyle = `rgba(255, ${150 - i * 30}, 0, ${0.5 - i * 0.1})`;
                ctx.beginPath();
                ctx.arc(boss.x + boss.w/2 + (Math.random() - 0.5) * 40, boss.y + boss.h + i * 10, 15 - i * 2, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.shadowBlur = 0;
        }
        else if(boss.type === 'legendary_kraken') {
            if(!boss.floatOffset) boss.floatOffset = 0;
            boss.floatOffset += 0.03;
            boss.y = 200 + Math.sin(boss.floatOffset) * 30;
            boss.x += Math.cos(boss.floatOffset * 0.5) * 2;
            ctx.fillStyle = "#004466";
            ctx.shadowBlur = 25;
            ctx.shadowColor = "#0088AA";
            ctx.fillRect(boss.x, boss.y, boss.w, boss.h);
            for(let i = 0; i < 8; i++) {
                ctx.strokeStyle = `rgba(0, ${68 + i * 10}, ${102 + i * 10}, 0.8)`;
                ctx.lineWidth = 8 - i * 0.5;
                ctx.beginPath();
                let angle = (i / 8) * Math.PI * 2;
                let baseX = boss.x + boss.w/2;
                let baseY = boss.y + boss.h/2;
                ctx.moveTo(baseX, baseY);
                for(let seg = 1; seg <= 3; seg++) {
                    let segAngle = angle + Math.sin(frameCount * 0.05 + i + seg) * 0.5;
                    let segLength = 40 * seg;
                    ctx.lineTo(baseX + Math.cos(segAngle) * segLength, baseY + Math.sin(segAngle) * segLength);
                }
                ctx.stroke();
                for(let v = 1; v <= 3; v++) {
                    let segAngle = angle + Math.sin(frameCount * 0.05 + i + v) * 0.5;
                    let segLength = 40 * v;
                    ctx.fillStyle = "#006688";
                    ctx.beginPath();
                    ctx.arc(baseX + Math.cos(segAngle) * segLength, baseY + Math.sin(segAngle) * segLength, 5, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            ctx.lineWidth = 1;
            ctx.fillStyle = "#00FFFF";
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#00FFFF";
            ctx.beginPath();
            ctx.arc(boss.x + 40, boss.y + 40, 12, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(boss.x + boss.w - 40, boss.y + 40, 12, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
        else if(boss.type === 'legendary_dragon') {
            if(!boss.circleAngle) boss.circleAngle = 0;
            boss.circleAngle += 0.02;
            boss.x = canvas.width/2 + cameraX + Math.cos(boss.circleAngle) * 200 - boss.w/2;
            boss.y = 200 + Math.sin(boss.circleAngle * 2) * 80;
            ctx.fillStyle = "#8B0000";
            ctx.shadowBlur = 30;
            ctx.shadowColor = "#FF0000";
            ctx.fillRect(boss.x, boss.y, boss.w, boss.h);
            for(let i = 0; i < 6; i++) {
                for(let j = 0; j < 6; j++) {
                    ctx.fillStyle = `rgba(${139 + i * 10}, 0, 0, 0.8)`;
                    ctx.beginPath();
                    ctx.arc(boss.x + 15 + i * 15, boss.y + 15 + j * 15, 6, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            let wingFlap = Math.sin(frameCount * 0.15) * 30;
            ctx.fillStyle = "#4B0000";
            ctx.beginPath();
            ctx.moveTo(boss.x, boss.y + 30);
            ctx.lineTo(boss.x - 60, boss.y - wingFlap);
            ctx.lineTo(boss.x - 50, boss.y + 60 - wingFlap);
            ctx.lineTo(boss.x, boss.y + 70);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(boss.x + boss.w, boss.y + 30);
            ctx.lineTo(boss.x + boss.w + 60, boss.y - wingFlap);
            ctx.lineTo(boss.x + boss.w + 50, boss.y + 60 - wingFlap);
            ctx.lineTo(boss.x + boss.w, boss.y + 70);
            ctx.fill();
            ctx.fillStyle = "#A00000";
            ctx.fillRect(boss.x + 30, boss.y - 20, 40, 30);
            ctx.fillStyle = "#000";
            ctx.beginPath();
            ctx.moveTo(boss.x + 35, boss.y - 20);
            ctx.lineTo(boss.x + 30, boss.y - 40);
            ctx.lineTo(boss.x + 40, boss.y - 20);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(boss.x + 65, boss.y - 20);
            ctx.lineTo(boss.x + 70, boss.y - 40);
            ctx.lineTo(boss.x + 60, boss.y - 20);
            ctx.fill();
            ctx.fillStyle = "#FFD700";
            ctx.shadowBlur = 15;
            ctx.fillRect(boss.x + 38, boss.y - 10, 8, 8);
            ctx.fillRect(boss.x + 54, boss.y - 10, 8, 8);
            ctx.shadowBlur = 0;
        }
        else if(boss.type === 'legendary_titan') {
            if(!boss.stepTimer) boss.stepTimer = 0;
            boss.stepTimer++;
            if(boss.stepTimer % 60 === 0) {
                screenShake = 15;
                for(let i = 0; i < 3; i++) {
                    particles.push({x: boss.x + boss.w/2, y: boss.y + boss.h, dx: (Math.random() - 0.5) * 10, dy: -Math.random() * 5, life: 30, color: "#888", size: 8});
                }
            }
            ctx.fillStyle = "#555";
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#888";
            ctx.fillRect(boss.x, boss.y, boss.w, boss.h);
            for(let i = 0; i < 20; i++) {
                ctx.fillStyle = `rgba(${100 + Math.random() * 50}, ${100 + Math.random() * 50}, ${100 + Math.random() * 50}, 0.6)`;
                ctx.fillRect(boss.x + Math.random() * boss.w, boss.y + Math.random() * boss.h, 10, 10);
            }
            ctx.strokeStyle = "#FFD700";
            ctx.lineWidth = 3;
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#FFD700";
            ctx.beginPath();
            ctx.moveTo(boss.x + boss.w/2, boss.y);
            ctx.lineTo(boss.x + boss.w/2 + 10, boss.y + boss.h/3);
            ctx.lineTo(boss.x + boss.w/2 - 10, boss.y + 2*boss.h/3);
            ctx.lineTo(boss.x + boss.w/2, boss.y + boss.h);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(boss.x, boss.y + boss.h/3);
            ctx.lineTo(boss.x + boss.w, boss.y + boss.h/3);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(boss.x, boss.y + 2*boss.h/3);
            ctx.lineTo(boss.x + boss.w, boss.y + 2*boss.h/3);
            ctx.stroke();
            ctx.lineWidth = 1;
            ctx.fillStyle = "#FFFF00";
            ctx.shadowBlur = 25;
            ctx.beginPath();
            ctx.arc(boss.x + 35, boss.y + 35, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(boss.x + boss.w - 35, boss.y + 35, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
        else if(boss.type === 'legendary_god') {
            if(!boss.etherealTimer) boss.etherealTimer = 0;
            boss.etherealTimer++;
            if(boss.etherealTimer % 180 === 0) {
                boss.x = player.x + (Math.random() - 0.5) * 400;
                boss.y = 150 + Math.random() * 100;
                spawnParticles(boss.x + boss.w/2, boss.y + boss.h/2, 30, "#A0F");
            }
            ctx.globalAlpha = 0.7 + Math.sin(frameCount * 0.05) * 0.2;
            ctx.fillStyle = "#4B0082";
            ctx.shadowBlur = 40;
            ctx.shadowColor = "#A0F";
            ctx.fillRect(boss.x, boss.y, boss.w, boss.h);
            for(let i = 0; i < 5; i++) {
                ctx.strokeStyle = `rgba(160, 0, 255, ${0.5 - i * 0.1})`;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(boss.x + boss.w/2, boss.y + boss.h/2, 50 + i * 20 + Math.sin(frameCount * 0.1 + i) * 10, 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.lineWidth = 1;
            ctx.fillStyle = "#FFFFFF";
            ctx.shadowBlur = 30;
            ctx.shadowColor = "#FFF";
            ctx.beginPath();
            ctx.arc(boss.x + boss.w/2, boss.y + boss.h/2, 35, 0, Math.PI * 2);
            ctx.fill();
            let eyeAngle = Math.atan2(player.y - boss.y, player.x - boss.x);
            ctx.fillStyle = "#8B008B";
            ctx.beginPath();
            ctx.arc(boss.x + boss.w/2 + Math.cos(eyeAngle) * 12, boss.y + boss.h/2 + Math.sin(eyeAngle) * 12, 18, 0, Math.PI * 2);
            ctx.fill();
            for(let i = 0; i < 8; i++) {
                let starAngle = (i / 8) * Math.PI * 2 + frameCount * 0.05;
                let starDist = 80;
                ctx.fillStyle = "#FFD700";
                ctx.shadowBlur = 15;
                ctx.beginPath();
                ctx.arc(boss.x + boss.w/2 + Math.cos(starAngle) * starDist, boss.y + boss.h/2 + Math.sin(starAngle) * starDist, 5, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
        }
        
        // ===== DESIGNS VISUAIS DOS BOSSES ÉPICOS =====
        
        // 🐉 ANCIENT DRAGON
        else if(boss.type === 'boss_ancient_dragon') {
            // Corpo do dragão
            ctx.fillStyle = "#8B0000";
            ctx.fillRect(boss.x, boss.y, boss.w, boss.h);
            
            // Asas
            ctx.fillStyle = "#A52A2A";
            ctx.beginPath();
            ctx.moveTo(boss.x, boss.y + 20);
            ctx.lineTo(boss.x - 40, boss.y - 20);
            ctx.lineTo(boss.x, boss.y + 40);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(boss.x + boss.w, boss.y + 20);
            ctx.lineTo(boss.x + boss.w + 40, boss.y - 20);
            ctx.lineTo(boss.x + boss.w, boss.y + 40);
            ctx.fill();
            
            // Cabeça
            ctx.fillStyle = "#DC143C";
            ctx.fillRect(boss.x + boss.w/2 - 25, boss.y - 20, 50, 40);
            
            // Olhos flamejantes
            ctx.fillStyle = frameCount % 10 < 5 ? "#FF4500" : "#FFD700";
            ctx.fillRect(boss.x + boss.w/2 - 15, boss.y - 10, 10, 10);
            ctx.fillRect(boss.x + boss.w/2 + 5, boss.y - 10, 10, 10);
            
            // Aura de fogo
            ctx.strokeStyle = `rgba(255, ${100 + Math.sin(frameCount * 0.1) * 100}, 0, 0.6)`;
            ctx.lineWidth = 3;
            ctx.strokeRect(boss.x - 5, boss.y - 5, boss.w + 10, boss.h + 10);
            ctx.lineWidth = 1;
        }
        
        // 💀 LICH KING
        else if(boss.type === 'boss_lich_king') {
            // Manto
            ctx.fillStyle = "#1a1a2e";
            ctx.fillRect(boss.x, boss.y + 30, boss.w, boss.h - 30);
            
            // Corpo esquelético
            ctx.fillStyle = "#e0e0e0";
            ctx.fillRect(boss.x + 20, boss.y, boss.w - 40, 60);
            
            // Caveira
            ctx.fillStyle = "#f0f0f0";
            ctx.beginPath();
            ctx.arc(boss.x + boss.w/2, boss.y + 20, 25, 0, Math.PI * 2);
            ctx.fill();
            
            // Olhos verdes brilhantes
            ctx.fillStyle = "#00ff00";
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#00ff00";
            ctx.fillRect(boss.x + boss.w/2 - 15, boss.y + 15, 8, 12);
            ctx.fillRect(boss.x + boss.w/2 + 7, boss.y + 15, 8, 12);
            ctx.shadowBlur = 0;
            
            // Coroa
            ctx.fillStyle = "#4a4a4a";
            for(let i = 0; i < 5; i++) {
                ctx.fillRect(boss.x + boss.w/2 - 20 + i * 10, boss.y - 5, 6, 15);
            }
            
            // Aura necrótica
            if(boss.deathZone) {
                ctx.fillStyle = "rgba(0, 255, 0, 0.1)";
                ctx.fillRect(boss.deathZone.x - cameraX, boss.deathZone.y, boss.deathZone.w, boss.deathZone.h);
                ctx.strokeStyle = "#0f0";
                ctx.lineWidth = 2;
                ctx.strokeRect(boss.deathZone.x - cameraX, boss.deathZone.y, boss.deathZone.w, boss.deathZone.h);
                ctx.lineWidth = 1;
            }
        }
        
        // 🤖 MECH DESTROYER
        else if(boss.type === 'boss_mech_destroyer') {
            // Corpo metálico
            ctx.fillStyle = "#2c3e50";
            ctx.fillRect(boss.x, boss.y, boss.w, boss.h);
            
            // Detalhes tecnológicos
            ctx.fillStyle = "#34495e";
            ctx.fillRect(boss.x + 10, boss.y + 10, boss.w - 20, boss.h - 20);
            
            // Luzes LED
            ctx.fillStyle = frameCount % 20 < 10 ? "#00ffff" : "#0088ff";
            for(let i = 0; i < 4; i++) {
                ctx.fillRect(boss.x + 15 + i * 20, boss.y + 15, 10, 5);
            }
            
            // Canhões
            ctx.fillStyle = "#1a1a1a";
            ctx.fillRect(boss.x - 15, boss.y + 30, 15, 20);
            ctx.fillRect(boss.x + boss.w, boss.y + 30, 15, 20);
            
            // Campo de força (quando ativo)
            if(boss.shield) {
                ctx.strokeStyle = "rgba(0, 255, 255, 0.6)";
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(boss.x + boss.w/2, boss.y + boss.h/2, boss.w/2 + 20, 0, Math.PI * 2);
                ctx.stroke();
                ctx.lineWidth = 1;
            }
            
            // Efeito de energia
            ctx.shadowBlur = 10;
            ctx.shadowColor = "#0ff";
            ctx.strokeStyle = "#0ff";
            ctx.strokeRect(boss.x, boss.y, boss.w, boss.h);
            ctx.shadowBlur = 0;
        }
        
        // 👁️ ELDRITCH HORROR
        else if(boss.type === 'boss_eldritch_horror') {
            // Forma amorfa
            ctx.fillStyle = "#4a0e4e";
            for(let i = 0; i < 5; i++) {
                let offset = Math.sin(frameCount * 0.05 + i) * 15;
                ctx.beginPath();
                ctx.arc(
                    boss.x + boss.w/2 + offset,
                    boss.y + boss.h/2 + Math.cos(frameCount * 0.05 + i) * 15,
                    20 + i * 5,
                    0, Math.PI * 2
                );
                ctx.fill();
            }
            
            // Olho central gigante
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(boss.x + boss.w/2, boss.y + boss.h/2, 30, 0, Math.PI * 2);
            ctx.fill();
            
            // Pupila que segue o player
            let eyeAngle = Math.atan2(player.y - boss.y, player.x - boss.x);
            ctx.fillStyle = "#8b008b";
            ctx.beginPath();
            ctx.arc(
                boss.x + boss.w/2 + Math.cos(eyeAngle) * 10,
                boss.y + boss.h/2 + Math.sin(eyeAngle) * 10,
                15, 0, Math.PI * 2
            );
            ctx.fill();
            
            // Tentáculos flutuantes
            for(let i = 0; i < 6; i++) {
                ctx.strokeStyle = "#6a0dad";
                ctx.lineWidth = 5;
                ctx.beginPath();
                ctx.moveTo(boss.x + boss.w/2, boss.y + boss.h/2);
                let angle = (i / 6) * Math.PI * 2 + frameCount * 0.02;
                let length = 60 + Math.sin(frameCount * 0.05 + i) * 20;
                ctx.lineTo(
                    boss.x + boss.w/2 + Math.cos(angle) * length,
                    boss.y + boss.h/2 + Math.sin(angle) * length
                );
                ctx.stroke();
                ctx.lineWidth = 1;
            }
            
            // Portal dimensional
            if(boss.portal) {
                ctx.fillStyle = "rgba(138, 43, 226, 0.5)";
                ctx.beginPath();
                ctx.arc(boss.portal.x, boss.portal.y, boss.portal.size, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.strokeStyle = "#ff00ff";
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(boss.portal.x, boss.portal.y, boss.portal.size, 0, Math.PI * 2);
                ctx.stroke();
                ctx.lineWidth = 1;
            }
            
            // Aura de loucura
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#a0f";
            ctx.strokeStyle = `rgba(160, 0, 255, ${0.3 + Math.sin(frameCount * 0.1) * 0.2})`;
            ctx.lineWidth = 2;
            ctx.strokeRect(boss.x - 10, boss.y - 10, boss.w + 20, boss.h + 20);
            ctx.shadowBlur = 0;
            ctx.lineWidth = 1;
        }
        
        // ⚡ CELESTIAL EMPEROR
        else if(boss.type === 'boss_celestial_emperor') {
            // Corpo dourado
            ctx.fillStyle = "#FFD700";
            ctx.fillRect(boss.x, boss.y, boss.w, boss.h);
            
            // Aura celestial
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.5 + Math.sin(frameCount * 0.1) * 0.3})`;
            ctx.lineWidth = 3;
            for(let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.arc(boss.x + boss.w/2, boss.y + boss.h/2, 50 + i * 15, 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.lineWidth = 1;
            
            // Coroa
            ctx.fillStyle = "#FFA500";
            for(let i = 0; i < 7; i++) {
                ctx.fillRect(boss.x + 10 + i * 12, boss.y - 15, 8, 20);
            }
            
            // Olhos brilhantes
            ctx.fillStyle = "#fff";
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#fff";
            ctx.fillRect(boss.x + 25, boss.y + 30, 15, 15);
            ctx.fillRect(boss.x + 60, boss.y + 30, 15, 15);
            ctx.shadowBlur = 0;
        }
        
        // 🔥 INFERNAL TYRANT
        else if(boss.type === 'boss_infernal_tyrant') {
            // Corpo de lava
            ctx.fillStyle = "#8B0000";
            ctx.fillRect(boss.x, boss.y, boss.w, boss.h);
            
            // Lava pulsante
            ctx.fillStyle = `rgba(255, ${100 + Math.sin(frameCount * 0.1) * 100}, 0, 0.7)`;
            ctx.fillRect(boss.x + 10, boss.y + 10, boss.w - 20, boss.h - 20);
            
            // Chifres
            ctx.fillStyle = "#000";
            ctx.beginPath();
            ctx.moveTo(boss.x + 20, boss.y);
            ctx.lineTo(boss.x + 10, boss.y - 30);
            ctx.lineTo(boss.x + 30, boss.y);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(boss.x + boss.w - 20, boss.y);
            ctx.lineTo(boss.x + boss.w - 10, boss.y - 30);
            ctx.lineTo(boss.x + boss.w - 30, boss.y);
            ctx.fill();
            
            // Olhos de fogo
            ctx.fillStyle = "#ff0";
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#f00";
            ctx.fillRect(boss.x + 20, boss.y + 25, 15, 20);
            ctx.fillRect(boss.x + 65, boss.y + 25, 15, 20);
            ctx.shadowBlur = 0;
            
            // Aura de fogo
            if(frameCount % 10 < 5) {
                ctx.strokeStyle = "#f80";
                ctx.lineWidth = 2;
                ctx.strokeRect(boss.x - 5, boss.y - 5, boss.w + 10, boss.h + 10);
                ctx.lineWidth = 1;
            }
        }
        
        // 🌊 OCEAN LEVIATHAN
        else if(boss.type === 'boss_ocean_leviathan') {
            // Corpo aquático
            ctx.fillStyle = "#006994";
            ctx.fillRect(boss.x, boss.y, boss.w, boss.h);
            
            // Escamas
            ctx.fillStyle = "#0088AA";
            for(let i = 0; i < 5; i++) {
                for(let j = 0; j < 5; j++) {
                    ctx.beginPath();
                    ctx.arc(boss.x + 10 + i * 18, boss.y + 10 + j * 18, 8, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            
            // Barbatanas
            ctx.fillStyle = "#004466";
            ctx.beginPath();
            ctx.moveTo(boss.x, boss.y + 30);
            ctx.lineTo(boss.x - 30, boss.y + 50);
            ctx.lineTo(boss.x, boss.y + 70);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(boss.x + boss.w, boss.y + 30);
            ctx.lineTo(boss.x + boss.w + 30, boss.y + 50);
            ctx.lineTo(boss.x + boss.w, boss.y + 70);
            ctx.fill();
            
            // Olhos aquáticos
            ctx.fillStyle = "#0ff";
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#0ff";
            ctx.beginPath();
            ctx.arc(boss.x + 30, boss.y + 35, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(boss.x + 70, boss.y + 35, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
            
            // Redemoinho visual
            if(boss.whirlpool) {
                ctx.strokeStyle = "rgba(0, 150, 200, 0.5)";
                ctx.lineWidth = 3;
                for(let i = 0; i < 5; i++) {
                    ctx.beginPath();
                    ctx.arc(
                        boss.whirlpool.x + 100,
                        boss.whirlpool.y + 100,
                        30 + i * 20 + (frameCount % 30),
                        0, Math.PI * 2
                    );
                    ctx.stroke();
                }
                ctx.lineWidth = 1;
            }
        }
        
        // Visual Distinto por Boss (manter os existentes)
        else if(boss.type === 'absolute_void') {
            if(boss.currentPhase === 4) {
                // Fundo branco na fase 4 (Efeito de Vazio)
                ctx.save();
                ctx.setTransform(1,0,0,1,0,0);
                ctx.fillStyle = "rgba(255,255,255,0.9)";
                ctx.fillRect(0,0,canvas.width, canvas.height);
                ctx.restore();
                ctx.fillStyle = "#000";
            } else {
                ctx.fillStyle = "#000";
                ctx.shadowBlur = 30; ctx.shadowColor = (boss.currentPhase === 3 ? "#f00" : "#a0f");
            }
            
            ctx.beginPath();
            let radius = (boss.w/2) + Math.sin(frameCount/10)*15;
            ctx.arc(boss.x + boss.w/2, boss.y + boss.h/2, radius, 0, Math.PI*2);
            ctx.fill();
            ctx.shadowBlur = 0;
            
            // Núcleo instável
            ctx.fillStyle = (frameCount % 10 < 5) ? "#fff" : "#808";
            ctx.beginPath();
            ctx.arc(boss.x + boss.w/2, boss.y + boss.h/2, 15, 0, Math.PI*2);
            ctx.fill();
        }
        else if(boss.type === 'level100') ctx.fillStyle = "#600";
        else ctx.fillStyle = "#a00";
        
        if(boss.type !== 'absolute_void') ctx.fillRect(boss.x, boss.y, boss.w, boss.h); 
        
        // Detalhes visuais
        if(boss.type === 'level100') {
            ctx.fillStyle = "#f00";
            // Eyes
            ctx.fillRect(boss.x+20, boss.y+30, 20, 10);
            ctx.fillRect(boss.x+80, boss.y+30, 20, 10);
            // Corona
            if(frameCount%10<5) ctx.strokeStyle="#f80";
            else ctx.strokeStyle="#ff0";
            ctx.beginPath(); ctx.arc(boss.x+boss.w/2, boss.y+boss.h/2, 70, 0, Math.PI*2); ctx.stroke();
        }

        ctx.fillStyle = "red";
        ctx.fillRect(boss.x, boss.y-20, (boss.hp/boss.maxHp)*boss.w, 10); 
    }

    hazards.forEach(h => {
        if(h.type === 'saw') { 
            ctx.fillStyle = "#aaa"; ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, Math.PI*2); ctx.fill(); 
            ctx.strokeStyle = "#f00"; ctx.lineWidth=3; ctx.stroke(); ctx.lineWidth=1;
        }
        if(h.type === 'laser_v') {
            ctx.fillStyle = "rgba(255, 0, 0, 0.2)"; ctx.fillRect(h.x-2, h.y, h.w+4, h.h); 
            if(h.active || gameState === "EDITOR") {
                ctx.fillStyle = "#f00"; ctx.shadowBlur = 10; ctx.shadowColor = "red";
                ctx.fillRect(h.x, h.y, h.w, h.h); ctx.shadowBlur = 0;
            }
        }
        if(h.type === 'reality_distortion') {
            ctx.fillStyle = "rgba(255, 0, 255, 0.3)";
            ctx.strokeStyle = "#FF00FF";
            ctx.lineWidth = 3;
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#FF00FF";
            ctx.save();
            ctx.translate(h.x + h.w/2, h.y + h.h/2);
            ctx.rotate(frameCount * 0.05);
            ctx.fillRect(-h.w/2, -h.h/2, h.w, h.h);
            ctx.strokeRect(-h.w/2, -h.h/2, h.w, h.h);
            ctx.restore();
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
        }
        if(h.type === 'dimension_portal') {
            ctx.fillStyle = "rgba(138, 43, 226, 0.5)";
            ctx.shadowBlur = 25;
            ctx.shadowColor = "#8A2BE2";
            ctx.beginPath();
            ctx.arc(h.x + h.w/2, h.y + h.h/2, h.w/2, 0, Math.PI * 2);
            ctx.fill();
            for(let i = 0; i < 3; i++) {
                ctx.strokeStyle = `rgba(138, 43, 226, ${0.7 - i * 0.2})`;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(h.x + h.w/2, h.y + h.h/2, h.w/2 - i * 8 + Math.sin(frameCount * 0.1 + i) * 3, 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
        }
        if(h.type === 'ice_zone') {
            ctx.fillStyle = "rgba(0, 206, 209, 0.3)";
            ctx.strokeStyle = "#00CED1";
            ctx.lineWidth = 2;
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#00CED1";
            ctx.fillRect(h.x, h.y, h.w, h.h);
            ctx.strokeRect(h.x, h.y, h.w, h.h);
            for(let i = 0; i < 5; i++) {
                ctx.fillStyle = "#FFFFFF";
                ctx.beginPath();
                ctx.arc(h.x + Math.random() * h.w, h.y + Math.random() * h.h, 3, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
        }
        // ===== NOVOS HAZARDS DOS INIMIGOS NÃVEL 200+ =====
        if(h.type === 'reality_distortion') {
            ctx.fillStyle = "rgba(255, 0, 255, 0.3)";
            ctx.strokeStyle = "#FF00FF";
            ctx.lineWidth = 3;
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#FF00FF";
            ctx.save();
            ctx.translate(h.x + h.w/2, h.y + h.h/2);
            ctx.rotate(frameCount * 0.05);
            ctx.fillRect(-h.w/2, -h.h/2, h.w, h.h);
            ctx.strokeRect(-h.w/2, -h.h/2, h.w, h.h);
            ctx.restore();
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
        }
        if(h.type === 'dimension_portal') {
            ctx.fillStyle = "rgba(138, 43, 226, 0.5)";
            ctx.shadowBlur = 25;
            ctx.shadowColor = "#8A2BE2";
            ctx.beginPath();
            ctx.arc(h.x + h.w/2, h.y + h.h/2, h.w/2, 0, Math.PI * 2);
            ctx.fill();
            // AnÃ©is do portal
            for(let i = 0; i < 3; i++) {
                ctx.strokeStyle = `rgba(138, 43, 226, ${0.7 - i * 0.2})`;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(
                    h.x + h.w/2,
                    h.y + h.h/2,
                    h.w/2 - i * 8 + Math.sin(frameCount * 0.1 + i) * 3,
                    0, Math.PI * 2
                );
                ctx.stroke();
            }
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
        }
        if(h.type === 'ice_zone') {
            ctx.fillStyle = "rgba(0, 206, 209, 0.3)";
            ctx.strokeStyle = "#00CED1";
            ctx.lineWidth = 2;
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#00CED1";
            ctx.fillRect(h.x, h.y, h.w, h.h);
            ctx.strokeRect(h.x, h.y, h.w, h.h);
            // Cristais de gelo
            for(let i = 0; i < 5; i++) {
                ctx.fillStyle = "#FFFFFF";
                ctx.beginPath();
                ctx.arc(
                    h.x + Math.random() * h.w,
                    h.y + Math.random() * h.h,
                    3, 0, Math.PI * 2
                );
                ctx.fill();
            }
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
        }
    });
    
    bullets.forEach(b => { 
        if(b.type === 'megazord_laser') {
            ctx.fillStyle = "#0ff";
            ctx.fillRect(b.x, b.y, b.w, b.h);
            ctx.shadowBlur = 15; ctx.shadowColor = "#0ff"; ctx.fillRect(b.x, b.y, b.w, b.h); ctx.shadowBlur = 0;
        }
        else if(b.type === 'megazord_energy_ball') {
            ctx.fillStyle = "#f0f";
            ctx.beginPath(); ctx.arc(b.x + b.w/2, b.y + b.h/2, b.w/2, 0, Math.PI*2); ctx.fill();
            ctx.shadowBlur = 20; ctx.shadowColor = "#f0f"; ctx.beginPath(); ctx.arc(b.x + b.w/2, b.y + b.h/2, b.w/2, 0, Math.PI*2); ctx.fill(); ctx.shadowBlur = 0;
        }
        else if(b.type === 'net') {
            ctx.strokeStyle = "#fff"; ctx.beginPath();
            ctx.moveTo(b.x, b.y); ctx.lineTo(b.x+10, b.y+10); ctx.lineTo(b.x+20, b.y); ctx.stroke();
        } else if (b.type === 'dynamite') {
            ctx.fillStyle = "#f00"; ctx.fillRect(b.x, b.y, b.w, b.h);
            ctx.fillStyle="#ff0"; ctx.fillRect(b.x+5, b.y-5, 5, 5); // Fuse
        }
        // ===== PROJÉTEIS DOS BOSSES ÉPICOS =====
        else if(b.type === 'dragon_fireball') {
            ctx.fillStyle = "#FF4500";
            ctx.shadowBlur = 20; ctx.shadowColor = "#FF4500";
            ctx.beginPath(); ctx.arc(b.x + b.w/2, b.y + b.h/2, b.w/2, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = "#FFD700";
            ctx.beginPath(); ctx.arc(b.x + b.w/2, b.y + b.h/2, b.w/3, 0, Math.PI*2); ctx.fill();
            ctx.shadowBlur = 0;
        }
        else if(b.type === 'meteor') {
            ctx.fillStyle = "#8B4513";
            ctx.fillRect(b.x, b.y, b.w, b.h);
            ctx.fillStyle = "#FF4500";
            ctx.fillRect(b.x + 5, b.y + 5, b.w - 10, b.h - 10);
            // Rastro de fogo
            ctx.fillStyle = "rgba(255, 100, 0, 0.5)";
            ctx.fillRect(b.x + b.w/4, b.y - 10, b.w/2, 10);
        }
        else if(b.type === 'flame_breath') {
            ctx.fillStyle = `rgba(255, ${100 + Math.random() * 100}, 0, 0.7)`;
            ctx.fillRect(b.x, b.y, b.w, b.h);
            ctx.shadowBlur = 15; ctx.shadowColor = "#f80";
            ctx.fillRect(b.x, b.y, b.w, b.h);
            ctx.shadowBlur = 0;
        }
        else if(b.type === 'fire_wave') {
            ctx.strokeStyle = "#FF4500";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.w/2, 0, Math.PI*2);
            ctx.stroke();
            ctx.lineWidth = 1;
        }
        else if(b.type === 'necrotic_orb') {
            ctx.fillStyle = "#00ff00";
            ctx.shadowBlur = 15; ctx.shadowColor = "#00ff00";
            ctx.beginPath(); ctx.arc(b.x + b.w/2, b.y + b.h/2, b.w/2, 0, Math.PI*2); ctx.fill();
            ctx.shadowBlur = 0;
            // Aura pulsante
            ctx.strokeStyle = "rgba(0, 255, 0, 0.5)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(b.x + b.w/2, b.y + b.h/2, b.w/2 + Math.sin(frameCount * 0.2) * 5, 0, Math.PI*2);
            ctx.stroke();
            ctx.lineWidth = 1;
        }
        else if(b.type === 'death_bolt') {
            ctx.fillStyle = "#0a0";
            ctx.fillRect(b.x, b.y, b.w, b.h);
            ctx.strokeStyle = "#000";
            ctx.strokeRect(b.x, b.y, b.w, b.h);
        }
        else if(b.type === 'missile') {
            ctx.fillStyle = "#666";
            ctx.fillRect(b.x, b.y, b.w, b.h);
            ctx.fillStyle = "#f00";
            ctx.fillRect(b.x + 5, b.y + 5, b.w - 10, b.h - 15);
            // Chama do foguete
            ctx.fillStyle = "#ff0";
            ctx.fillRect(b.x + b.w/4, b.y + b.h, b.w/2, 8);
        }
        else if(b.type === 'emp_wave') {
            ctx.strokeStyle = "#0ff";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.w/2, 0, Math.PI*2);
            ctx.stroke();
            ctx.lineWidth = 1;
        }
        else if(b.type === 'madness_orb') {
            ctx.fillStyle = "#a0f";
            ctx.shadowBlur = 20; ctx.shadowColor = "#a0f";
            ctx.beginPath(); ctx.arc(b.x + b.w/2, b.y + b.h/2, b.w/2, 0, Math.PI*2); ctx.fill();
            ctx.shadowBlur = 0;
        }
        else if(b.type === 'eye_projectile') {
            // Desenhar olho
            ctx.fillStyle = "#fff";
            ctx.beginPath(); ctx.arc(b.x + b.w/2, b.y + b.h/2, b.w/2, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = "#8b008b";
            ctx.beginPath(); ctx.arc(b.x + b.w/2, b.y + b.h/2, b.w/3, 0, Math.PI*2); ctx.fill();
        }
        else if(b.type === 'eldritch_blast') {
            ctx.fillStyle = "#6a0dad";
            ctx.shadowBlur = 15; ctx.shadowColor = "#a0f";
            ctx.fillRect(b.x, b.y, b.w, b.h);
            ctx.shadowBlur = 0;
        }
        // Projéteis dos novos bosses
        else if(b.type === 'divine_ray') {
            ctx.fillStyle = "rgba(255, 255, 0, 0.8)";
            ctx.shadowBlur = 20; ctx.shadowColor = "#ff0";
            ctx.fillRect(b.x, b.y, b.w, b.h);
            ctx.shadowBlur = 0;
        }
        else if(b.type === 'celestial_sword') {
            ctx.fillStyle = "#fff";
            ctx.save();
            ctx.translate(b.x + b.w/2, b.y + b.h/2);
            ctx.rotate(Math.atan2(b.dy, b.dx) + Math.PI/2);
            ctx.fillRect(-b.w/2, -b.h/2, b.w, b.h);
            ctx.restore();
        }
        else if(b.type === 'judgment_orb') {
            ctx.fillStyle = "#FFD700";
            ctx.shadowBlur = 15; ctx.shadowColor = "#ff0";
            ctx.beginPath();
            ctx.arc(b.x + b.w/2, b.y + b.h/2, b.w/2, 0, Math.PI*2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
        else if(b.type === 'hellfire') {
            ctx.fillStyle = "#ff4500";
            ctx.shadowBlur = 20; ctx.shadowColor = "#f00";
            ctx.beginPath();
            ctx.arc(b.x + b.w/2, b.y + b.h/2, b.w/2, 0, Math.PI*2);
            ctx.fill();
            ctx.fillStyle = "#ff0";
            ctx.beginPath();
            ctx.arc(b.x + b.w/2, b.y + b.h/2, b.w/3, 0, Math.PI*2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
        else if(b.type === 'lava_burst') {
            ctx.fillStyle = "#ff4500";
            ctx.fillRect(b.x, b.y, b.w, b.h);
            ctx.fillStyle = "#8B0000";
            ctx.fillRect(b.x + 5, b.y + 5, b.w - 10, b.h - 10);
        }
        else if(b.type === 'water_jet') {
            ctx.fillStyle = "rgba(0, 150, 255, 0.7)";
            ctx.beginPath();
            ctx.arc(b.x + b.w/2, b.y + b.h/2, b.w/2, 0, Math.PI*2);
            ctx.fill();
        }
        else if(b.type === 'void_scythe') {
            ctx.fillStyle = "#800080";
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#800080";
            ctx.save();
            ctx.translate(b.x + b.w/2, b.y + b.h/2);
            ctx.rotate(frameCount * 0.2);
            ctx.beginPath();
            ctx.arc(0, 0, b.w/2, 0, Math.PI, false);
            ctx.lineTo(0, 0);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
            ctx.shadowBlur = 0;
        }
        else if(b.type === 'quantum_bolt') {
            ctx.fillStyle = "#00FFFF";
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#00FFFF";
            ctx.globalAlpha = 0.7 + Math.sin(frameCount * 0.3) * 0.3;
            ctx.fillRect(b.x, b.y, b.w, b.h);
            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
        }
        else if(b.type === 'dimension_blade') {
            ctx.fillStyle = "#8A2BE2";
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#8A2BE2";
            ctx.save();
            ctx.translate(b.x + b.w/2, b.y + b.h/2);
            ctx.rotate(Math.atan2(b.dy, b.dx));
            ctx.fillRect(-b.w/2, -b.h/2, b.w, b.h);
            ctx.restore();
            ctx.shadowBlur = 0;
        }
        else if(b.type === 'chaos_fire') {
            ctx.fillStyle = "#FF4500";
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#FF4500";
            ctx.beginPath();
            ctx.arc(b.x + b.w/2, b.y + b.h/2, b.w/2, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
        else if(b.type === 'chaos_lightning') {
            ctx.strokeStyle = "#FFD700";
            ctx.lineWidth = 3;
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#FFD700";
            ctx.beginPath();
            ctx.moveTo(b.x, b.y);
            ctx.lineTo(b.x + b.w, b.y + b.h);
            ctx.stroke();
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
        }
        else if(b.type === 'spin_blade') {
            ctx.fillStyle = "#FFD700";
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#FFD700";
            ctx.save();
            ctx.translate(b.x + b.w/2, b.y + b.h/2);
            ctx.rotate(frameCount * 0.3);
            ctx.fillRect(-b.w/2, -b.h/2, b.w, b.h);
            ctx.restore();
            ctx.shadowBlur = 0;
        }
        else if(b.type === 'laser_eye') {
            ctx.fillStyle = "#FF0000";
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#FF0000";
            ctx.fillRect(b.x, b.y, b.w, b.h);
            ctx.shadowBlur = 0;
        }
        else if(b.type === 'charged_shot') {
            let size = b.w * (1 + b.charge);
            ctx.fillStyle = "#FF4500";
            ctx.shadowBlur = 25;
            ctx.shadowColor = "#FF4500";
            ctx.beginPath();
            ctx.arc(b.x + b.w/2, b.y + b.h/2, size/2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#FFD700";
            ctx.beginPath();
            ctx.arc(b.x + b.w/2, b.y + b.h/2, size/3, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
        else if(b.type === 'acid_rain') {
            ctx.fillStyle = "#0f0";
            ctx.fillRect(b.x, b.y, b.w, b.h);
        }
        else {
            ctx.fillStyle = b.fromPlayer ? "#0ff" : (b.type==='grenade'?'#0f0':(b.type==='dragon_fire'?'#f80':'#f80')); 
            if(b.type === 'laser_beam') ctx.fillStyle = "#f0f";
            if(b.type === 'boss_laser') ctx.fillStyle = "#f00";
            if(b.type === 'grenade') { ctx.beginPath(); ctx.arc(b.x,b.y,6,0,Math.PI*2); ctx.fill(); }
            else if(b.type === 'dragon_fire') { ctx.fillRect(b.x,b.y, b.w, b.h); }
            else if(b.type === 'boss_laser') { ctx.shadowBlur=10; ctx.shadowColor="#f00"; ctx.fillRect(b.x,b.y,b.w,b.h); ctx.shadowBlur=0; }
            else ctx.fillRect(b.x, b.y, b.w, b.h);
        }
    });

    ctx.fillStyle = "#f00"; spikes.forEach(s => { ctx.beginPath(); ctx.moveTo(s.x, s.y+s.h); ctx.lineTo(s.x+s.w/2, s.y); ctx.lineTo(s.x+s.w, s.y+s.h); ctx.fill(); });
    ctx.fillStyle = "#ffd700"; coins.forEach(c => { if(!c.collected) { ctx.beginPath(); ctx.arc(c.x+10, c.y+10, 8, 0, Math.PI*2); ctx.fill(); } });
    // Partículas - otimizado para mobile
    if(isMobileDevice) {
        // Mobile: renderiza partículas maiores e mais simples
        particles.forEach(p => { 
            ctx.fillStyle = p.color; 
            ctx.fillRect(p.x, p.y, 6, 6); 
        });
    } else {
        // Desktop: renderiza partículas menores com mais detalhes
        particles.forEach(p => { 
            ctx.fillStyle = p.color; 
            ctx.globalAlpha = p.life / 40;
            ctx.fillRect(p.x, p.y, 4, 4); 
            ctx.globalAlpha = 1;
        });
    }
    
    // ⚡ RENDERIZAR RAIOS (Tempestade Elétrica)
    if(window.lightningBolts) {
        window.lightningBolts.forEach((bolt, index) => {
            ctx.strokeStyle = "#ff0";
            ctx.lineWidth = bolt.width;
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#ff0";
            
            ctx.beginPath();
            ctx.moveTo(bolt.x, bolt.y);
            
            // Criar raio em zigue-zague
            let segments = 8;
            for(let i = 0; i < segments; i++) {
                const segmentY = (canvas.height / segments) * i;
                const offsetX = (Math.random() - 0.5) * 30;
                ctx.lineTo(bolt.x + offsetX, segmentY);
            }
            
            ctx.stroke();
            ctx.shadowBlur = 0;
            ctx.lineWidth = 1;
            
            bolt.life--;
            if(bolt.life <= 0) {
                window.lightningBolts.splice(index, 1);
            }
        });
    }
    
    // ☄️ RENDERIZAR METEOROS
    if(window.meteors) {
        window.meteors.forEach(meteor => {
            ctx.save();
            ctx.translate(meteor.x, meteor.y);
            ctx.rotate(meteor.rotation);
            
            // Meteoro
            ctx.fillStyle = "#f80";
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#f80";
            ctx.beginPath();
            ctx.arc(0, 0, meteor.size, 0, Math.PI * 2);
            ctx.fill();
            
            // Núcleo brilhante
            ctx.fillStyle = "#ff0";
            ctx.beginPath();
            ctx.arc(0, 0, meteor.size * 0.5, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.shadowBlur = 0;
            ctx.restore();
            
            // Rastro de fogo
            for(let i = 0; i < 5; i++) {
                const trailX = meteor.x - meteor.dx * i * 2;
                const trailY = meteor.y - meteor.dy * i * 2;
                const trailSize = meteor.size * (1 - i * 0.15);
                const alpha = 1 - i * 0.2;
                
                ctx.fillStyle = `rgba(255, 100, 0, ${alpha})`;
                ctx.beginPath();
                ctx.arc(trailX, trailY, trailSize * 0.6, 0, Math.PI * 2);
                ctx.fill();
            }
        });
    }
    
    // 🌧️ RENDERIZAR CHUVA ESCORREGADIA
    if(currentEvent === "slippery_rain") {
        ctx.strokeStyle = "rgba(100, 150, 255, 0.6)";
        ctx.lineWidth = 2;
        for(let i = 0; i < 150; i++) {
            const x = ((i * 71 + frameCount * 3) % canvas.width);
            const y = ((i * 33 + frameCount * 8) % canvas.height);
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x - 2, y + 15);
            ctx.stroke();
        }
        ctx.lineWidth = 1;
    }
    
    // Floating Texts
    ctx.font = "bold 12px monospace";
    floatingTexts.forEach(ft => {
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
    });

    if(skills.rainbow) { rainbowHue = (rainbowHue + 10) % 360; playerColor = `hsl(${rainbowHue}, 100%, 50%)`; }
    
    // GOD MODE AURA
    if(difficultyMode === "GOD") {
        ctx.strokeStyle = `hsl(${frameCount % 360}, 100%, 50%)`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(player.x + player.w/2, player.y + player.h/2, 35 + Math.sin(frameCount*0.1)*5, 0, Math.PI*2);
        ctx.stroke();
        ctx.lineWidth = 1;
    }

    let visColor = playerColor;
    if(!skills.rainbow) {
        if(skills.skinKnight) visColor = "#ddd";
        else if(skills.skinRobot) visColor = "#0af";
        else if(skills.skinShadow) visColor = "#111";
    }
    
    // UPDATE 13.0: Renderizar Trail (atrás do jogador)
    if(typeof cosmeticSystem !== 'undefined') {
        cosmeticSystem.renderTrail(player.x, player.y);
    }
    
    // UPDATE 13.0: Renderizar Aura (atrás do jogador)
    if(typeof cosmeticSystem !== 'undefined') {
        cosmeticSystem.renderAura(player.x + player.w/2, player.y + player.h/2);
    }
    
    ctx.fillStyle = visColor; ctx.fillRect(player.x, player.y, player.w, player.h);
    
    // ===== INDICADOR VISUAL DE IMORTALIDADE =====
    if(player.invincible) {
        // Aura dourada pulsante
        ctx.strokeStyle = "#ff0";
        ctx.lineWidth = 3;
        setShadow(15, "#ff0");
        ctx.beginPath();
        ctx.arc(player.x + player.w/2, player.y + player.h/2, 30 + Math.sin(frameCount * 0.1) * 5, 0, Math.PI * 2);
        ctx.stroke();
        clearShadow();
        ctx.lineWidth = 1;
        
        // Texto "IMORTAL" acima do player
        if(frameCount % 60 < 30) {
            ctx.fillStyle = "#ff0";
            ctx.font = "bold 12px Arial";
            ctx.textAlign = "center";
            ctx.fillText("IMORTAL", player.x + player.w/2, player.y - 10);
            ctx.textAlign = "left";
        }
    }
    
    // Shield Visual
    if(player.hasShield) {
        ctx.strokeStyle = "#0ff"; ctx.lineWidth=2;
        ctx.beginPath(); ctx.arc(player.x+player.w/2, player.y+player.h/2, 25, 0, Math.PI*2); ctx.stroke();
        ctx.lineWidth=1;
    }
    if(skills.auraNeon) {
        ctx.strokeStyle = "#0ff"; ctx.lineWidth=2;
        ctx.shadowBlur = 12; ctx.shadowColor = "#0ff";
        ctx.beginPath(); ctx.arc(player.x+player.w/2, player.y+player.h/2, 28, 0, Math.PI*2); ctx.stroke();
        ctx.shadowBlur = 0; ctx.lineWidth = 1;
    }

    if(player.trappedTimer > 0) {
        ctx.strokeStyle = "#fff";
        ctx.beginPath();
        ctx.moveTo(player.x-10, player.y-10); ctx.lineTo(player.x+player.w+10, player.y+player.h+10);
        ctx.moveTo(player.x+player.w+10, player.y-10); ctx.lineTo(player.x-10, player.y+player.h+10);
        ctx.stroke();
    }

    ctx.fillStyle = "black"; ctx.fillRect(player.x + (player.facing===1?20:2), player.y+5, 4, 8);
    
    // UPDATE 14.0: Render Pet
    if(typeof petSystem !== 'undefined') petSystem.render(ctx);
    // UPDATE 14.0: Render Power-ups
    if(typeof renderPowerUps !== 'undefined') renderPowerUps(ctx);
    // UPDATE 14.0: Render Combo
    if(typeof comboSystem !== 'undefined') comboSystem.render(ctx);
    
    if(gameState === "EDITOR" && selectedObj) {
        ctx.strokeStyle = "#ff0"; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
        let o = selectedObj.obj;
        let ox = o.x, oy = o.y, ow = o.w||30, oh = o.h||30;
        if(selectedObj.type === 'hazard' && o.r) { ox = o.x-o.r; oy = o.y-o.r; ow = o.r*2; oh = o.r*2; }
        ctx.strokeRect(ox - 5, oy - 5, ow + 10, oh + 10);
        ctx.setLineDash([]); ctx.lineWidth = 1;
    }

    ctx.restore();
}

function drawEditorOverlay() {
    ctx.save();
    ctx.fillStyle = "white";
    ctx.font = "14px monospace";
    ctx.fillText("X: " + Math.floor(cameraX), 10, 20);
    ctx.fillText("TOOL: " + (editorTool==='select'?'SELECIONAR':editItem.toUpperCase()), 10, 40);
    ctx.restore();
}

// --- FUNÇÕES DE CONTROLE ---
function initGame(phase, mode) {
    // ===== RESET COMPLETO DE TODOS OS EFEITOS =====
    // Reset Events and Stats
    currentEvent = "none";
    eventTimer = 0;
    phaseStats = { time: 0, damage: 0, coins: 0, combo: 0 };
    
    // Reset Mode Flags
    if(mode === 'DAILY') {
        isDailyMode = true;
        isUnderground = false;
    } else {
        isDailyMode = false;
        isUnderground = false;
    }
    
    // Reset Game Mode Specific Variables
    survivalMode = false;
    survivalTimer = 0;
    survivalWave = 0;
    bossRushMode = false;
    bossRushIndex = 0;
    speedRunActive = false;
    speedRunTimer = 0;
    infiniteMode = false;
    
    // Reset Weather & Environment
    weatherType = "none";
    weatherIntensity = 1;
    lightningTimer = 0;
    lightningFlash = 0;
    tornadoActive = false;
    tornadoX = 0;
    
    // Reset Camera & Visual Effects
    cameraX = 0;
    screenShake = 0;
    zoomLevel = 1;
    targetZoom = 1;
    globalAlpha = 0;
    rainbowHue = 0;
    
    // Reset Player State Completely
    currentPhase = phase;
    player.life = (difficultyMode==="HARDCORE")?1:3;
    player.maxLife = (difficultyMode==="HARDCORE")?1:3;
    if(difficultyMode==="GOD") { player.maxLife = 999; player.life = 999; }
    
    // Reset Character Props
    player.scale = 1;
    player.skillCooldown = 0;
    player.skillActive = 0;
    player.dx = 0;
    player.dy = 0;
    player.jumps = 0;
    player.dashTimer = 0;
    player.dashCooldown = 0;
    player.trappedTimer = 0;
    player.speedBoost = 0;
    player.combo = 0;
    player.comboTimer = 0;
    player.hasShield = false;
    player.invincible = false;
    player.parasite = null;
    player.bulletDmg = 1;
    player.luck = 0;
    
    // Reset Physics
    gravity = 0.5;
    gameSpeed = 1;
    
    // Reset Wall Jump State
    playerTouchingWall = false;
    playerWallSide = 0;
    isStomping = false;
    stompActive = false;
    isSliding = false;
    slideTimer = 0;
    
    // Reset Special Abilities
    teleportCooldown = 0;
    bulletTimeActive = false;
    bulletTimeTimer = 0;
    
    // Reset Kill Streak
    killStreak = 0;
    killStreakTimer = 0;
    
    // Reset Powerups
    activePowerups = [];
    activePowerUps = [];
    
    // Clear All Entity Arrays
    platforms = [];
    spikes = [];
    coins = [];
    enemies = [];
    bullets = [];
    hazards = [];
    particles = [];
    geysers = [];
    minions = [];
    items = [];
    floatingTexts = [];
    entrances = [];
    lavas = [];
    explosions = [];
    treasureChests = [];
    afterimages = [];
    damageNumbers = [];
    ladders = [];
    
    // Reset Boss & Special Entities
    boss = null;
    dragon = null;
    mapLaser = null;
    
    // Reset Minimap
    levelProgress = 0;
    levelLength = 0;

    let c = characters[selectedCharacter];
    if(c) {
        if(difficultyMode!=="HARDCORE" && difficultyMode!=="GOD") {
             player.maxLife = c.hp;
             player.life = player.maxLife;
        }
        player.maxJumps = c.jump;
        playerColor = c.color;
        
        if(selectedCharacter === 'titan') player.scale = 1.5;
        if(selectedCharacter === 'ant') player.scale = 0.5;
    }
    
    document.getElementById("menuScreen").classList.add("hidden");
    const ws = document.getElementById("worldScreen"); if(ws) ws.classList.add("hidden");
    const cs = document.getElementById("characterSelectScreen"); if(cs) cs.classList.add("hidden");
    const ss = document.getElementById("shopScreen"); if(ss) ss.classList.add("hidden");
    document.getElementById("ui-overlay").classList.remove("hidden");
    document.getElementById("pauseBtn").classList.remove("hidden");
    canvas.classList.remove("hidden");
    
    // UPDATE 13.0: Mostrar barra de XP
    const xpBar = document.getElementById("xp-bar-container");
    if(xpBar) xpBar.classList.remove("hidden");
    
    // Show Skill Button if character has skill
    let hasSkill = (selectedCharacter !== 'classic' && selectedCharacter !== 'ninja' && selectedCharacter !== 'tank');
    if(hasSkill) document.getElementById("btnSkill").classList.remove("hidden");
    else document.getElementById("btnSkill").classList.add("hidden");

    document.getElementById("toggleEditorBtn").style.display = "none";
    gameState = "PLAYING"; isPaused = false;
    setupMobileEvents();
    applyMobileSettings();
    loadPhase(currentPhase);
    startLoop();
}

function startNGPlus() {
    isNGPlus = true;
    ngPlusCount++;
    currentPhase = 1;
    isEndgame = false;
    
    // Unlock Meta Skins
    let metaSkins = ['void_meta', 'glitch_meta', 'deus_caido', 'desenvolvedor'];
    metaSkins.forEach(s => { if(characters[s]) characters[s].unlocked = true; });
    
    // Relíquias do Void (Bônus que acumulam)
    let relicTypes = ['damage', 'health', 'speed', 'luck'];
    let chosen = relicTypes[Math.floor(Math.random()*relicTypes.length)];
    relics[chosen]++;
    
    // Rank Infinito
    rankInfinito += 1000; 

    localStorage.setItem("ngPlusCount", ngPlusCount);
    localStorage.setItem("relics", JSON.stringify(relics));
    localStorage.setItem("rankInfinito", rankInfinito);
    
    alert("PARABÉNS! VOCÊ ALCANÇOU A ASCENSÃO DO INFINITO.\nIniciando New Game ∞ +" + ngPlusCount);
    
    saveAll();
    location.reload(); // Reload to apply all changes and reset state cleanly
}

function nextLevel() {
    if(isCustomLevel) { alert("Fase Testada com Sucesso!"); openEditor(); return; }

    // UPDATE 13.0: XP por completar fase
    progressionSystem.addXP(100);
    
    // --- CÁLCULO DE RANK ---
    let timeBonus = Math.max(0, 3000 - phaseStats.time);
    let dmgPenalty = phaseStats.damage * 200;
    let score = timeBonus + (phaseStats.coins * 100) + (phaseStats.combo * 50) - dmgPenalty;
    let rank = "C";
    if(score > 4000) rank = "S";
    else if(score > 3000) rank = "A";
    else if(score > 2000) rank = "B";
    
    addFloatingText(player.x, player.y, "RANK: " + rank, rank === "S" ? "#fd0" : "#fff");
    
    // Reset stats for next phase
    phaseStats = { time: 0, damage: 0, coins: 0, combo: 0 };

    if(isUnderground) {
        isUnderground = false; // Return to surface logic (Cave is 1 level only)
        // Keep currentPhase same to "return" to it, or advance. 
        // User request: "só entre por 1 nível, depois você sai da caverna e volta para a jogabilidade normal"
        // Interpretation: Cave is a side-area. Exiting it puts you back on main path (next phase or same phase reloaded).
        // Let's advance phase to avoid infinite loop of same level, or just treat as progression.
    }
    
    currentPhase++;
    if (currentPhase > 300) {
        if(isEndgame) {
            startNGPlus();
            return;
        }
        gameOver(true);
        return;
    }

    if(currentPhase > maxPhaseReached) { 
        maxPhaseReached = currentPhase;
        localStorage.setItem("maxPhaseReached", maxPhaseReached); 
    }

    localStorage.setItem("savePhase", currentPhase);
    localStorage.setItem("coinsTotal", coinsTotal);
    setTimeout(() => { loadPhase(currentPhase); }, 100);
}

function takeDamage() {
    // ===== CHEAT: IMORTALIDADE =====
    if(player.invincible) {
        addFloatingText(player.x, player.y, "IMORTAL!", "#ff0");
        spawnParticles(player.x, player.y, 5, "#ff0");
        return; // Não toma dano
    }
    
    phaseStats.damage++;
    if(navigator.vibrate) navigator.vibrate(20);
    if(player.hasShield) {
        player.hasShield = false;
        addFloatingText(player.x, player.y, "BLOCK!", "#0ff");
        player.dy = -5; player.x = cameraX + 50; player.y = 100;
        return;
    }
    
    // UPDATE 14.0: Phoenix Revive
    if(typeof petSystem !== 'undefined' && activePet === 'phoenix' && petSystem.pets.phoenix.canRevive) {
        petSystem.pets.phoenix.canRevive = false;
        player.life = Math.ceil(player.maxLife / 2);
        addFloatingText(player.x, player.y, "PHOENIX REVIVE!", "#f80");
        spawnParticles(player.x, player.y, 20, "#f80");
        player.dy = -10;
        return;
    }
    
    player.life--;
    screenShake = 10;
    if(player.life <= 0) {
        if(isCustomLevel) { alert("Você morreu no teste."); openEditor(); }
        else {
            let msg = "TENTE NOVAMENTE";
            if(difficultyMode === "HARDCORE") msg = "HARDCORE É IMPLACÁVEL!";
            if(difficultyMode === "GOD") {
                 msg = "DEUS NÃO PERDOA. MUNDO REINICIADO.";
                 let world = Math.floor((currentPhase-1)/10) + 1;
                 currentPhase = ((world-1)*10) + 1;
            }
            
            document.getElementById("deathMsg").innerText = msg;
            document.getElementById("gameOverScreen").classList.remove("hidden");
            gameState = "GAMEOVER";
            setTimeout(() => { document.getElementById("gameOverScreen").classList.add("hidden"); gameState = "PLAYING"; loadPhase(currentPhase); }, 2500);
        }
    } else { player.dy = -5; player.x = cameraX + 50; player.y = 100; }
}

// MENUS E EDITOR
function openWorldMenu() {
    let grid = document.getElementById("worldGrid"); grid.innerHTML = "";
    let names = [
        "TERRA", "LUA", "FÁBRICA", "CAOS", "GELO", "MAGMA", "CYBER", "VAZIO", "ALIEN", "O FIM",
        "FLORESTA", "DESERTO", "OCEANO", "RUÍNAS", "CRISTAL", "SOMBRA", "ÉTER", "METAL", "VAPOR", "NEON",
        "VULCÃO", "CÉU", "ABISMO", "MATRIX", "ZEN", "PESADELO", "RETRO", "GLITCH", "DIVINO", "INFINITO"
    ];
    for(let i=0; i<30; i++) {
        let btn = document.createElement("button"); btn.className = "world-btn";
        let unlocked = maxPhaseReached >= (i*10 + 1);
        if(!unlocked) btn.classList.add("locked");
        btn.innerHTML = `MUNDO ${i+1}<br><span style="font-size:10px">${names[i]||"MUNDO "+(i+1)}</span>`;
        if(!unlocked) btn.innerHTML += '<div style="font-size:20px; color:red; position:absolute; top:30%; left:45%">🔒</div>';
        btn.onclick = () => { if(unlocked) { setDifficulty('NORMAL'); initGame((i*10)+1); } };
        grid.appendChild(btn);
    }
    toggleScreen('menuScreen', 'worldScreen');
}

function openEditor() {
    gameState = "EDITOR"; isPaused = false;
    document.getElementById("menuScreen").classList.add("hidden");
    document.getElementById("editorBar").style.display = "block"; document.getElementById("toggleEditorBtn").style.display = "block"; document.getElementById("ui-overlay").classList.add("hidden"); document.getElementById("pauseBtn").classList.add("hidden");
    canvas.classList.remove("hidden");
    if(platforms.length === 0) platforms = [{x:0, y:400, w:1000, h:50}];
    cameraX = 0; selectedObj = null;
    startLoop();
}

function toggleEditorUI() {
    const bar = document.getElementById("editorBar");
    const btn = document.getElementById("toggleEditorBtn"); bar.classList.toggle("minimized");
    if(bar.classList.contains("minimized")) { btn.innerHTML = "▶"; btn.classList.add("minimized-btn"); } else { btn.innerHTML = "◀"; btn.classList.remove("minimized-btn"); }
}

function handleEditorClick(e) {
    const rect = canvas.getBoundingClientRect(); const x = e.clientX - rect.left + cameraX;
    const y = e.clientY - rect.top;
    if(editorTool === 'select') {
        selectedObj = null;
        const check = (list, type) => { for(let i=list.length-1; i>=0; i--) { let o = list[i];
        let w = o.w||30, h = o.h||30; if(type === 'hazard' && o.r) { if(Math.hypot(x-o.x, y-o.y) < o.r) return {type, index:i, obj:o};
        } else if(rectIntersect(x,y,1,1, o.x, o.y, w, h)) return {type, index:i, obj:o}; } return null; }
        selectedObj = check(enemies, 'enemy') || check(coins, 'coin') || check(hazards, 'hazard') ||
        check(spikes, 'spike') || check(geysers, 'geyser') || check(lavas, 'lava') || check(platforms, 'platform');
        if(selectedObj) document.getElementById('btnDeleteObj').classList.remove('hidden'); else document.getElementById('btnDeleteObj').classList.add('hidden');
    } else {
        if(editItem === 'platform') platforms.push({x:x, y:y, w:100, h:20, type:'static'});
        if(editItem === 'movingH') platforms.push({x:x, y:y, w:100, h:20, type:'movingH', mx:2, startX:x, range:150});
        if(editItem === 'movingD') platforms.push({x:x, y:y, w:100, h:20, type:'diagonal', dx:2, dy:2, startX:x, startY:y, range:200, rangeV:100});
        if(editItem === 'plat_ghost') platforms.push({x:x, y:y, w:100, h:20, type:'ghost'});
        if(editItem === 'plat_blink') platforms.push({x:x, y:y, w:100, h:20, type:'blink', active:true});
        if(editItem === 'plat_fragile') platforms.push({x:x, y:y, w:100, h:20, type:'fragile', active:true});
        if(editItem === 'plat_spring') platforms.push({x:x, y:y, w:100, h:20, type:'spring', active:true});
        
        if(editItem === 'spike') spikes.push({x:x, y:y, w:30, h:20});
        if(editItem === 'coin') coins.push({x:x, y:y, collected:false});
        if(editItem === 'geyser') geysers.push({x:x, y:y, w:30, h:10});
        if(editItem === 'lava') lavas.push({x:x, y:y, w:100, h:20});
        if(editItem === 'saw') hazards.push({type:'saw', x:x, y:y, r:20});
        if(editItem === 'laser_v') hazards.push({type:'laser_v', x:x, y:y, w:10, h:150, alwaysOn:true});
        if(editItem === 'goal') { goal.x = x; goal.y = y; platforms.push({x:x, y:y+80, w:100, h:20, isGoal:true}); }
        if(editItem === 'dragon_spawn') dragon = { x: x, y: y, dx: -5, startY: y, timer:0, w:120, h:60 };
        if(editItem === 'global_laser_trigger') mapLaser = { x: x, timer:0, state:'warning' };
        if(editItem.startsWith('item_')) items.push({x:x, y:y, w:20, h:20, type:editItem.split('_')[1]});
        
        // Mechanics
        if(editItem === 'ladder') ladders.push({x:x, y:y, w:30, h:100});
        if(editItem === 'cave_down') entrances.push({x:x, y:y, w:30, h:40, type:'cave_down'});
        if(editItem === 'ladder_up') entrances.push({x:x, y:y, w:30, h:40, type:'ladder_up'});

        // Boss Spawns
        if(editItem === 'boss_level10') spawnBoss(x, 50, 'level10');
        if(editItem === 'boss_level100') spawnBoss(x, 100, 'level100');
        if(editItem === 'boss_absolute_void') spawnBoss(x, 500, 'absolute_void');
        
        // Bosses Épicos
        if(editItem === 'boss_ancient_dragon') spawnBoss(x, 150, 'boss_ancient_dragon');
        if(editItem === 'boss_lich_king') spawnBoss(x, 150, 'boss_lich_king');
        if(editItem === 'boss_mech_destroyer') spawnBoss(x, 150, 'boss_mech_destroyer');
        if(editItem === 'boss_eldritch_horror') spawnBoss(x, 150, 'boss_eldritch_horror');
        if(editItem === 'boss_celestial_emperor') spawnBoss(x, 150, 'boss_celestial_emperor');
        if(editItem === 'boss_infernal_tyrant') spawnBoss(x, 150, 'boss_infernal_tyrant');
        if(editItem === 'boss_ocean_leviathan') spawnBoss(x, 150, 'boss_ocean_leviathan');
        if(editItem === 'boss_void_emperor') spawnBoss(x, 150, 'boss_void_emperor');
        if(editItem === 'boss_cosmic_guardian') spawnBoss(x, 150, 'boss_cosmic_guardian');
        if(editItem === 'boss_stone_colossus') spawnBoss(x, 150, 'boss_stone_colossus');
        
        // Bosses Lendários
        if(editItem === 'legendary_phoenix') spawnBoss(x, 200, 'legendary_phoenix');
        if(editItem === 'legendary_kraken') spawnBoss(x, 200, 'legendary_kraken');
        if(editItem === 'legendary_dragon') spawnBoss(x, 200, 'legendary_dragon');
        if(editItem === 'legendary_titan') spawnBoss(x, 200, 'legendary_titan');
        if(editItem === 'legendary_god') spawnBoss(x, 200, 'legendary_god');
        
        if(editItem === 'miniboss_spawn') enemies.push({x:x, y:y-50, w:50, h:50, type:'mini_boss', dx:3, startX:x-100, range:200, hp:15, timer:0, startY:y-50});
        if(editItem.startsWith('enemy')) {
            let type = editItem.replace('enemy_', '');
            if(type === 'basic') type = 'patrol';
            let hp = 3;
            let w = 30, h = 30;
            
            // Especial HP/Size para novos inimigos
            if(['void_stalker', 'time_devourer', 'plasma_juggernaut'].includes(type)) hp = 50;
            if(['chaos_architect', 'mirror_revenant', 'gravity_reaper'].includes(type)) hp = 40;
            if(['storm_colossus', 'necro_titan', 'oblivion_sentinel'].includes(type)) { hp = 100; w = 50; h = 50; }
            if(type === 'void_swarm') hp = 10;
            // NOVOS INIMIGOS NÃVEL 200+
            if(['void_reaper', 'quantum_shifter', 'reality_bender', 'dimension_walker', 'chaos_spawn'].includes(type)) { hp = 30; w = 35; h = 40; }
            if(type === 'megazord') { hp = 50; w = 80; h = 80; }
            if(['galaxy_eater', 'entropy', 'time_keeper'].includes(type)) { hp = 60; w = 40; h = 40; }
            if(['chaos_knight', 'final_guard', 'xenomorph'].includes(type)) hp = 20;

            let eObj = {x:x, y:y, w:w, h:h, type:type, dx:2, startX:x-50, range:100, hp:hp, timer:0, startY:y, dy:0, state:'ground'};
            if(['flyer', 'void_swarm', 'void_floater', 'plasma_wisp', 'drone', 'phantom', 'ghost', 'bat'].includes(type)) { eObj.dy = 2; eObj.startY = y-50; }
            if(type === 'tank') { eObj.hp = 10; eObj.w = 40; eObj.h = 40; }
            if(type === 'pusher') eObj.hp = 999;
            
            // ===== UPDATE 11.0: NOVOS INIMIGOS =====
            // Mini-Bosses
            if(['iron_colossus', 'shadow_reaper', 'crystal_guardian', 'flame_lord', 'ice_titan', 
                'storm_king', 'void_herald', 'nature_warden', 'tech_overlord', 'chaos_spawn'].includes(type)) {
                eObj.hp = {
                    iron_colossus: 50, shadow_reaper: 35, crystal_guardian: 60,
                    flame_lord: 40, ice_titan: 55, storm_king: 45,
                    void_herald: 50, nature_warden: 55, tech_overlord: 45, chaos_spawn: 40
                }[type];
                eObj.maxHp = eObj.hp;
                eObj.w = 60; eObj.h = 60;
            }
            
            // Bosses Épicos
            if(['ancient_dragon', 'lich_king', 'mech_destroyer', 'eldritch_horror', 'celestial_emperor',
                'infernal_tyrant', 'ocean_leviathan', 'sky_sovereign', 'earth_colossus', 'time_devourer_prime'].includes(type)) {
                eObj.hp = {
                    ancient_dragon: 500, lich_king: 400, mech_destroyer: 600,
                    eldritch_horror: 450, celestial_emperor: 550, infernal_tyrant: 500,
                    ocean_leviathan: 480, sky_sovereign: 420, earth_colossus: 700, time_devourer_prime: 800
                }[type];
                eObj.maxHp = eObj.hp;
                eObj.w = 120; eObj.h = 120;
                eObj.phases = {
                    ancient_dragon: 3, lich_king: 3, mech_destroyer: 4,
                    eldritch_horror: 3, celestial_emperor: 4, infernal_tyrant: 3,
                    ocean_leviathan: 3, sky_sovereign: 3, earth_colossus: 4, time_devourer_prime: 5
                }[type];
                eObj.currentPhase = 1;
            }
            
            // Inimigos Especiais
            if(['mimic_chest', 'necromancer', 'berserker', 'sniper', 'healer',
                'shield_bearer', 'assassin', 'bomber', 'illusionist', 'puppeteer'].includes(type)) {
                eObj.hp = {
                    mimic_chest: 50, necromancer: 60, berserker: 80, sniper: 40, healer: 50,
                    shield_bearer: 100, assassin: 30, bomber: 40, illusionist: 45, puppeteer: 55
                }[type];
                eObj.maxHp = eObj.hp;
            }
            
            enemies.push(eObj);
        }
        
        // ===== UPDATE 11.0: NOVOS OBJETOS INTERATIVOS =====
        if(editItem === 'obj_teleporter_pair') {
            // Cria par de teleportadores
            interactiveObjects.push({type: 'teleporter', x: x, y: y, w: 40, h: 40, pairId: Date.now()});
            interactiveObjects.push({type: 'teleporter', x: x + 200, y: y, w: 40, h: 40, pairId: Date.now()});
        }
        if(editItem === 'obj_bounce_pad_super') {
            interactiveObjects.push({type: 'bounce_pad', x: x, y: y, w: 40, h: 20, power: 3});
        }
        if(editItem === 'obj_speed_boost_pad') {
            interactiveObjects.push({type: 'speed_boost', x: x, y: y, w: 40, h: 20, duration: 180});
        }
        if(editItem === 'obj_healing_fountain') {
            interactiveObjects.push({type: 'healing_fountain', x: x, y: y, w: 50, h: 50, rate: 1});
        }
        if(editItem === 'obj_mana_crystal') {
            interactiveObjects.push({type: 'mana_crystal', x: x, y: y, w: 30, h: 30, amount: 50});
        }
        if(editItem === 'obj_checkpoint_flag') {
            interactiveObjects.push({type: 'checkpoint', x: x, y: y, w: 60, h: 60});
        }
        if(editItem === 'obj_gravity_inverter') {
            interactiveObjects.push({type: 'gravity_inverter', x: x, y: y, w: 40, h: 40, duration: 300});
        }
        if(editItem === 'obj_time_slow_zone') {
            interactiveObjects.push({type: 'time_slow', x: x, y: y, w: 80, h: 80, factor: 0.5});
        }
        if(editItem === 'obj_shield_generator') {
            interactiveObjects.push({type: 'shield_gen', x: x, y: y, w: 50, h: 50, duration: 600});
        }
        if(editItem === 'obj_coin_multiplier') {
            interactiveObjects.push({type: 'coin_multiplier', x: x, y: y, w: 40, h: 40, duration: 300});
        }
        
        // ===== UPDATE 11.0: ARMADILHAS MORTAIS =====
        if(editItem === 'trap_spike_wall') {
            hazards.push({type: 'spike_wall', x: x, y: y, w: 20, h: 100, dx: 2, damage: 5});
        }
        if(editItem === 'trap_flame_jet') {
            hazards.push({type: 'flame_jet', x: x, y: y, w: 30, h: 30, interval: 120, damage: 3});
        }
        if(editItem === 'trap_poison_gas') {
            hazards.push({type: 'poison_gas', x: x, y: y, w: 80, h: 80, damage: 1, duration: 300});
        }
        if(editItem === 'trap_crushing_ceiling') {
            hazards.push({type: 'crushing_ceiling', x: x, y: y, w: 100, h: 20, dy: 0, damage: 10});
        }
        if(editItem === 'trap_electric_fence') {
            hazards.push({type: 'electric_fence', x: x, y: y, w: 100, h: 20, interval: 60, damage: 4});
        }
        if(editItem === 'trap_ice_spikes') {
            hazards.push({type: 'ice_spikes', x: x, y: y, w: 40, h: 40, interval: 180, damage: 3});
        }
        if(editItem === 'trap_laser_grid') {
            hazards.push({type: 'laser_grid', x: x, y: y, w: 150, h: 150, rotation: 0, damage: 6});
        }
        if(editItem === 'trap_pendulum_blade') {
            hazards.push({type: 'pendulum', x: x, y: y, w: 30, h: 60, angle: 0, damage: 8});
        }
        if(editItem === 'trap_arrow_trap') {
            hazards.push({type: 'arrow_trap', x: x, y: y, w: 30, h: 30, interval: 90, damage: 4});
        }
        if(editItem === 'trap_void_pit') {
            hazards.push({type: 'void_pit', x: x, y: y, w: 100, h: 100, damage: 999});
        }
        
        // ===== UPDATE 11.0: POWER-UPS LENDÁRIOS =====
        if(editItem.startsWith('powerup_')) {
            let powerupType = editItem.replace('powerup_', '');
            items.push({
                x: x, y: y, w: 30, h: 30,
                type: 'powerup',
                powerupType: powerupType,
                rarity: 'legendary'
            });
        }
        
        // ===== UPDATE 11.0: MINI-BOSSES =====
        if(editItem.startsWith('miniboss_')) {
            let mbType = editItem.replace('miniboss_', '');
            enemies.push({
                x: x, y: y, w: 60, h: 60,
                type: mbType,
                hp: {
                    iron_colossus: 50, shadow_reaper: 35, crystal_guardian: 60,
                    flame_lord: 40, ice_titan: 55, storm_king: 45,
                    void_herald: 50, nature_warden: 55, tech_overlord: 45, chaos_spawn: 40
                }[mbType] || 100,
                maxHp: 100,
                dx: 2, startX: x - 100, range: 200,
                timer: 0, startY: y, dy: 0, state: 'ground'
            });
        }
        
        // ===== UPDATE 11.0: BOSSES ÉPICOS =====
        if(editItem.startsWith('boss_') && !['boss_level10', 'boss_level100', 'boss_absolute_void'].includes(editItem)) {
            // Manter o prefixo 'boss_' no tipo - HP REDUZIDO
            spawnBoss(x, {
                boss_ancient_dragon: 150, boss_lich_king: 120, boss_mech_destroyer: 180,
                boss_eldritch_horror: 135, boss_celestial_emperor: 165, boss_infernal_tyrant: 150,
                boss_ocean_leviathan: 144, boss_sky_sovereign: 126, boss_earth_colossus: 210, boss_time_devourer_prime: 240
            }[editItem] || 150, editItem);
        }
    }
}

function deleteSelected() {
    if(!selectedObj) return;
    let list = (selectedObj.type==='enemy')?enemies:(selectedObj.type==='coin')?coins:(selectedObj.type==='hazard')?hazards:(selectedObj.type==='spike')?spikes:(selectedObj.type==='geyser')?geysers:(selectedObj.type==='lava')?lavas:platforms;
    list.splice(selectedObj.index, 1);
    selectedObj = null; document.getElementById('btnDeleteObj').classList.add('hidden');
}

function rectIntersect(x1, y1, w1, h1, x2, y2, w2, h2) { return x2 < x1 + w1 && x2 + w2 > x1 && y2 < y1 + h1 && y2 + h2 > y1; }
function collide(a, b) { return rectIntersect(a.x, a.y, a.w||30, a.h||30, b.x, b.y, b.w||30, b.h||30); }

// ===== OTIMIZAÇÃO MOBILE: Wrapper para shadowBlur =====
function setShadow(blur, color) {
    if(!isMobileDevice) {
        ctx.shadowBlur = blur;
        ctx.shadowColor = color;
    }
}
function clearShadow() {
    if(!isMobileDevice) {
        ctx.shadowBlur = 0;
    }
}
function toggleScreen(h, s) { 
    const hideEl = document.getElementById(h);
    const showEl = document.getElementById(s);
    if(hideEl) hideEl.classList.add("hidden");
    if(showEl) {
        showEl.classList.remove("hidden");
        
        // Atualizar telas específicas
        if(s==='shopScreen') document.getElementById("shopCoins").innerText=coinsTotal;
        if(s==='craftingScreen') updateCraftingScreen();
        if(s==='talentScreen') updateTalentScreen();
        if(s==='cosmeticsScreen') updateCosmeticsScreen();
        if(s==='petScreen') updatePetScreen();
        if(s==='profileScreen') updateProfileScreen();
    }
}
function updateUI(){
    document.getElementById("ui-world").innerText=Math.floor((currentPhase-1)/10)+1;
    document.getElementById("ui-phase").innerText=currentPhase;
    document.getElementById("ui-life").innerText=player.life;
    document.getElementById("ui-coins").innerText=coinsTotal;
    
    // UPDATE 13.0: Display de Cristais
    if(document.getElementById("ui-crystals")) {
        document.getElementById("ui-crystals").innerText=crystalsTotal;
    }
    
    // UPDATE 13.0: Display de Rank e XP
    if(document.getElementById("ui-rank-display")) {
        document.getElementById("ui-rank-display").innerText=`Rank ${playerRank}`;
    }
    if(document.getElementById("ui-xp-bar")) {
        const xpNeeded = Math.floor(100 * Math.pow(playerRank, 1.5));
        const xpPercent = (playerXP / xpNeeded) * 100;
        document.getElementById("ui-xp-bar").style.width = xpPercent + "%";
    }
    
    // INDICADOR DE EVENTO CLIMÁTICO
    const eventIndicator = document.getElementById("event-indicator");
    const eventName = document.getElementById("event-name");
    if(eventIndicator && eventName) {
        if(currentEvent !== "none") {
            const eventNames = {
                electric_storm: "⚡ TEMPESTADE ELÉTRICA",
                slippery_rain: "🌧️ CHUVA ESCORREGADIA",
                fog: "🌫️ NEBLINA DENSA",
                meteor_shower: "☄️ CHUVA DE METEOROS",
                eclipse: "🌑 ECLIPSE",
                low_gravity: "🌙 GRAVIDADE BAIXA",
                inverted_world: "🔄 MUNDO INVERTIDO"
            };
            const eventColors = {
                electric_storm: "#ff0",
                slippery_rain: "#08f",
                fog: "#aaa",
                meteor_shower: "#f80",
                eclipse: "#505",
                low_gravity: "#0ff",
                inverted_world: "#f0f"
            };
            eventName.textContent = eventNames[currentEvent] || "EVENTO";
            eventIndicator.style.color = eventColors[currentEvent] || "#fff";
            eventIndicator.style.borderColor = eventColors[currentEvent] || "#fff";
            eventIndicator.classList.remove("hidden");
        } else {
            eventIndicator.classList.add("hidden");
        }
    }
    
    // UPDATE 8.0: NG+ UI
    if(isNGPlus) {
        document.getElementById("ng-box").style.display = "flex";
        document.getElementById("ui-ng").innerText = "∞ " + ngPlusCount;
        document.getElementById("ui-rank").innerText = rankInfinito;
        document.getElementById("ui-relics").innerText = `ATK:${relics.damage} HP:${relics.health} SPD:${relics.speed} LCK:${relics.luck}`;
    } else {
        document.getElementById("ng-box").style.display = "none";
    }

    if(player.combo > 1) {
        document.getElementById("combo-box").style.display = "flex";
        document.getElementById("ui-combo").innerText = player.combo;
    } else {
        document.getElementById("combo-box").style.display = "none";
    }
}
function testLevel() { stopLoop(); gameState="PLAYING"; isCustomLevel=true; isPaused=false; document.getElementById("editorBar").style.display="none"; document.getElementById("toggleEditorBtn").style.display="none"; document.getElementById("ui-overlay").classList.remove("hidden"); document.getElementById("pauseBtn").classList.remove("hidden"); player.x=50; player.y=200; player.dy=0; player.life=3; startLoop(); }
function setEditItem(i) { editItem = i; setEditorTool('place'); }
function setEditorTool(t) { editorTool = t; selectedObj = null; document.getElementById('btnDeleteObj').classList.add('hidden'); if(t==='select') document.getElementById('btnToolSelect').classList.add('tool-active'); else document.getElementById('btnToolSelect').classList.remove('tool-active'); }
function saveSlot(s) { localStorage.setItem("customLevel_"+s, JSON.stringify({platforms, spikes, coins, enemies, hazards, goal, geysers, lavas})); alert("Salvo no Slot "+s); }
function loadSlot(s) { let d=localStorage.getItem("customLevel_"+s); if(d) { let l=JSON.parse(d); platforms=l.platforms; spikes=l.spikes; coins=l.coins; enemies=l.enemies; hazards=l.hazards||[]; geysers=l.geysers||[]; lavas=l.lavas||[]; goal=l.goal; alert("Carregado!"); } }
function exitEditor() { location.reload(); }
function restartLevel() { isPaused = false; document.getElementById("pauseScreen").classList.add("hidden"); if(isCustomLevel) testLevel(); else loadPhase(currentPhase); }
function togglePause() { isPaused = !isPaused; document.getElementById("pauseScreen").classList.toggle("hidden", !isPaused); }
function toggleFullscreen() {
    let elem = document.documentElement;
    if (!document.fullscreenElement && !document.mozFullScreenElement && !document.webkitFullscreenElement && !document.msFullscreenElement) {
        if (elem.requestFullscreen) elem.requestFullscreen();
        else if (elem.msRequestFullscreen) elem.msRequestFullscreen();
        else if (elem.mozRequestFullScreen) elem.mozRequestFullScreen();
        else if (elem.webkitRequestFullscreen) elem.webkitRequestFullscreen(Element.ALLOW_KEYBOARD_INPUT);
    } else {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.msExitFullscreen) document.msExitFullscreen();
        else if (document.mozCancelFullScreen) document.mozCancelFullScreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
}
function exitToMenu() { stopLoop(); isPaused=false; document.getElementById("pauseScreen").classList.add("hidden"); document.getElementById("ui-overlay").classList.add("hidden"); document.getElementById("pauseBtn").classList.add("hidden"); if(isCustomLevel) openEditor(); else { toggleScreen('game','menuScreen'); gameState="MENU"; } }
function buySkill(k,p){if(coinsTotal>=p&&!skills[k]){coinsTotal-=p;skills[k]=true;saveAll();alert("Comprado!");document.getElementById("shopCoins").innerText=coinsTotal;}}
function buyRainbow(){if(coinsTotal>=1000){coinsTotal-=1000;skills.rainbow=true;saveAll();alert("RGB ATIVADO!");}}
function saveAll(){
    localStorage.setItem("skills",JSON.stringify(skills));
    localStorage.setItem("coinsTotal",coinsTotal);
    localStorage.setItem("playerColor",playerColor);
    let unlocks = {};
    for(let k in characters) unlocks[k] = characters[k].unlocked;
    localStorage.setItem("charUnlocks", JSON.stringify(unlocks));
    localStorage.setItem("selectedCharacter", selectedCharacter);
    
    // UPDATE 8.0 Save
    localStorage.setItem("isNGPlus", isNGPlus);
    localStorage.setItem("ngPlusCount", ngPlusCount);
    localStorage.setItem("relics", JSON.stringify(relics));
    localStorage.setItem("rankInfinito", rankInfinito);
    
    // UPDATE 13.0 Save
    localStorage.setItem("crystalsTotal", crystalsTotal);
    localStorage.setItem("craftingMaterials", JSON.stringify(craftingSystem.materials));
    localStorage.setItem("craftedItems", JSON.stringify(craftedItems));
    localStorage.setItem("characterFragments", JSON.stringify(characterFragments));
    localStorage.setItem("fusedCharacters", JSON.stringify(fusedCharacters));
    localStorage.setItem("characterRarity", JSON.stringify(characterRarity));
    localStorage.setItem("ownedCosmetics", JSON.stringify(ownedCosmetics));
    localStorage.setItem("equippedCosmetics", JSON.stringify(equippedCosmetics));
    localStorage.setItem("talentTree", JSON.stringify(talentTree));
    localStorage.setItem("talentPoints", talentPoints);
    localStorage.setItem("playerRank", playerRank);
    localStorage.setItem("playerXP", playerXP);
    localStorage.setItem("playerPrestige", playerPrestige);
    
    // UPDATE 14.0 Save
    if(typeof ownedPets !== 'undefined') localStorage.setItem("ownedPets", JSON.stringify(ownedPets));
    if(typeof activePet !== 'undefined') localStorage.setItem("activePet", activePet);
    if(typeof petLevels !== 'undefined') localStorage.setItem("petLevels", JSON.stringify(petLevels));
}
async function resetData(){
    if(confirm("Apagar tudo? Isso também removerá seu progresso na nuvem se você estiver logado.")){
        if (currentUser && db) {
            try {
                await db.collection("users").doc(currentUser.uid).delete();
            } catch(e) { console.error("Erro ao deletar dados da nuvem", e); }
        }
        localStorage.clear();
        location.reload();
    }
}

// ===== UPDATE 13.0: SISTEMAS AVANÇADOS =====

// 💎 SISTEMA DE CRISTAIS
const crystalSystem = {
    earn: function(amount, reason) {
        crystalsTotal += amount;
        localStorage.setItem("crystalsTotal", crystalsTotal);
        addFloatingText(player.x, player.y - 50, `+${amount} 💎`, "#0ff");
        console.log(`Cristais ganhos: ${amount} (${reason})`);
        updateUI();
    },
    
    spend: function(amount) {
        if(crystalsTotal >= amount) {
            crystalsTotal -= amount;
            localStorage.setItem("crystalsTotal", crystalsTotal);
            updateUI();
            return true;
        }
        alert("Cristais insuficientes!");
        return false;
    },
    
    convertFromCoins: function(coinAmount) {
        const crystalAmount = Math.floor(coinAmount / 1000);
        if(coinsTotal >= coinAmount) {
            coinsTotal -= coinAmount;
            this.earn(crystalAmount, "Conversão de moedas");
            return true;
        }
        return false;
    }
};

// 🏭 SISTEMA DE CRAFTING
const craftingSystem = {
    materials: {
        wood: 0, stone: 0, iron: 0, copper: 0, silver: 0,
        gold: 0, raw_crystal: 0, magic_essence: 0, soul_fragment: 0, star_dust: 0,
        mithril: 0, adamantite: 0, black_obsidian: 0, arcane_crystal: 0, divine_essence: 0,
        temporal_fragment: 0, void_core: 0, eternal_flame: 0, primordial_ice: 0, pure_lightning: 0,
        dragon_scale: 0, phoenix_feather: 0, unicorn_horn: 0, griffin_claw: 0, leviathan_tooth: 0,
        titan_heart: 0, angel_tear: 0, demon_blood: 0, lich_essence: 0, golem_core: 0,
        meteor_fragment: 0, chaos_essence: 0, time_crystal: 0, dimensional_core: 0,
        fallen_god_soul: 0, immortal_phoenix_tear: 0, ancient_dragon_heart: 0, void_essence: 0,
        creation_fragment: 0, absolute_power: 0
    },
    
    recipes: [
        // TIER 1: BÁSICO (Materiais comuns)
        {id: 'wooden_sword', name: '🗡️ Espada de Madeira', type: 'weapon', tier: 1, materials: {wood: 10, stone: 5}, effect: '+5% dano', coins: 50},
        {id: 'stone_axe', name: '🪓 Machado de Pedra', type: 'weapon', tier: 1, materials: {wood: 5, stone: 15}, effect: '+8% dano', coins: 75},
        {id: 'leather_armor', name: '🛡️ Armadura de Couro', type: 'armor', tier: 1, materials: {wood: 8, stone: 8}, effect: '+10 HP', coins: 100},
        {id: 'basic_boots', name: '👢 Botas Básicas', type: 'boots', tier: 1, materials: {wood: 12}, effect: '+5% velocidade', coins: 80},
        {id: 'health_potion', name: '🧪 Poção de Vida', type: 'consumable', tier: 1, materials: {wood: 3, stone: 2}, effect: 'Restaura 1 HP', coins: 30},
        
        // TIER 2: COMUM (Ferro, Cobre)
        {id: 'iron_sword', name: '⚔️ Espada de Ferro', type: 'weapon', tier: 2, materials: {iron: 10, copper: 5, wood: 3}, effect: '+12% dano', coins: 200},
        {id: 'copper_shield', name: '🛡️ Escudo de Cobre', type: 'armor', tier: 2, materials: {copper: 15, iron: 5}, effect: '+15 HP', coins: 250},
        {id: 'iron_boots', name: '👢 Botas de Ferro', type: 'boots', tier: 2, materials: {iron: 8, copper: 8}, effect: '+10% velocidade', coins: 180},
        {id: 'copper_ring', name: '💍 Anel de Cobre', type: 'accessory', tier: 2, materials: {copper: 20}, effect: '+5% drop de moedas', coins: 150},
        {id: 'iron_helmet', name: '⛑️ Elmo de Ferro', type: 'armor', tier: 2, materials: {iron: 12, copper: 6}, effect: '+20 HP', coins: 220},
        
        // TIER 3: INCOMUM (Prata, Ouro)
        {id: 'silver_blade', name: '🗡️ Lâmina de Prata', type: 'weapon', tier: 3, materials: {silver: 10, iron: 15, raw_crystal: 3}, effect: '+18% dano', coins: 500},
        {id: 'golden_armor', name: '🛡️ Armadura Dourada', type: 'armor', tier: 3, materials: {gold: 12, silver: 8, iron: 10}, effect: '+30 HP', coins: 600},
        {id: 'crystal_amulet', name: '📿 Amuleto de Cristal', type: 'accessory', tier: 3, materials: {raw_crystal: 5, silver: 10}, effect: '+10% XP', coins: 400},
        {id: 'magic_boots', name: '👢 Botas Mágicas', type: 'boots', tier: 3, materials: {silver: 8, magic_essence: 5}, effect: '+15% velocidade', coins: 450},
        {id: 'soul_ring', name: '💍 Anel das Almas', type: 'accessory', tier: 3, materials: {gold: 5, soul_fragment: 8}, effect: '+15% drop de fragmentos', coins: 550},
        
        // TIER 4: RARO (Mithril, Adamantite)
        {id: 'mithril_sword', name: '⚔️ Espada de Mithril', type: 'weapon', tier: 4, materials: {mithril: 10, silver: 20, arcane_crystal: 5}, effect: '+25% dano', coins: 1000, crystals: 5},
        {id: 'adamantite_armor', name: '🛡️ Armadura de Adamantite', type: 'armor', tier: 4, materials: {adamantite: 15, mithril: 10, divine_essence: 3}, effect: '+50 HP', coins: 1200, crystals: 8},
        {id: 'obsidian_blade', name: '🗡️ Lâmina de Obsidiana', type: 'weapon', tier: 4, materials: {black_obsidian: 12, mithril: 8, void_core: 2}, effect: '+30% dano crítico', coins: 1500, crystals: 10},
        {id: 'arcane_staff', name: '🪄 Cajado Arcano', type: 'weapon', tier: 4, materials: {arcane_crystal: 10, magic_essence: 15, star_dust: 5}, effect: '+35% dano mágico', coins: 1800, crystals: 12},
        {id: 'divine_shield', name: '🛡️ Escudo Divino', type: 'armor', tier: 4, materials: {divine_essence: 8, adamantite: 12, angel_tear: 3}, effect: '+70 HP + Regeneração', coins: 2000, crystals: 15},
        
        // TIER 5: ÉPICO (Materiais raros)
        {id: 'fire_sword', name: '🔥 Espada de Fogo Eterno', type: 'weapon', tier: 5, materials: {eternal_flame: 10, mithril: 20, phoenix_feather: 5}, effect: '+40% dano + Queima inimigos', coins: 3000, crystals: 25},
        {id: 'ice_bow', name: '❄️ Arco Congelante', type: 'weapon', tier: 5, materials: {primordial_ice: 12, adamantite: 15, unicorn_horn: 3}, effect: '+35% dano + Congela inimigos', coins: 3500, crystals: 30},
        {id: 'lightning_spear', name: '⚡ Lança do Trovão', type: 'weapon', tier: 5, materials: {pure_lightning: 15, mithril: 18, griffin_claw: 5}, effect: '+45% dano + Atordoa', coins: 4000, crystals: 35},
        {id: 'dragon_armor', name: '🐉 Armadura de Dragão', type: 'armor', tier: 5, materials: {dragon_scale: 20, adamantite: 25, eternal_flame: 8}, effect: '+100 HP + Resistência a fogo', coins: 5000, crystals: 50},
        {id: 'phoenix_wings', name: '🦅 Asas de Fênix', type: 'accessory', tier: 5, materials: {phoenix_feather: 15, divine_essence: 10, star_dust: 12}, effect: 'Revive 1x por fase', coins: 6000, crystals: 60},
        
        // TIER 6: LENDÁRIO (Materiais lendários)
        {id: 'titan_hammer', name: '🔨 Martelo Titânico', type: 'weapon', tier: 6, materials: {titan_heart: 5, adamantite: 30, meteor_fragment: 10}, effect: '+60% dano + Área de efeito', coins: 8000, crystals: 80},
        {id: 'leviathan_trident', name: '🔱 Tridente do Leviatã', type: 'weapon', tier: 6, materials: {leviathan_tooth: 8, primordial_ice: 20, void_core: 5}, effect: '+55% dano + Ondas de choque', coins: 9000, crystals: 90},
        {id: 'demon_blade', name: '😈 Lâmina Demoníaca', type: 'weapon', tier: 6, materials: {demon_blood: 15, black_obsidian: 25, chaos_essence: 8}, effect: '+70% dano + Drena vida', coins: 10000, crystals: 100},
        {id: 'angel_armor', name: '👼 Armadura Angelical', type: 'armor', tier: 6, materials: {angel_tear: 12, divine_essence: 20, star_dust: 15}, effect: '+150 HP + Cura automática', coins: 12000, crystals: 120},
        {id: 'lich_crown', name: '👑 Coroa do Lich', type: 'accessory', tier: 6, materials: {lich_essence: 10, soul_fragment: 30, void_core: 8}, effect: '+50% XP + Invoca minions', coins: 15000, crystals: 150},
        
        // TIER 7: MÍTICO (Materiais míticos)
        {id: 'time_blade', name: '⏰ Lâmina Temporal', type: 'weapon', tier: 7, materials: {time_crystal: 10, temporal_fragment: 15, dimensional_core: 5}, effect: '+80% dano + Desacelera tempo', coins: 20000, crystals: 200},
        {id: 'void_scythe', name: '💀 Foice do Vazio', type: 'weapon', tier: 7, materials: {void_essence: 15, void_core: 20, chaos_essence: 12}, effect: '+90% dano + Atravessa inimigos', coins: 25000, crystals: 250},
        {id: 'golem_armor', name: '🗿 Armadura de Golem', type: 'armor', tier: 7, materials: {golem_core: 8, titan_heart: 10, meteor_fragment: 15}, effect: '+200 HP + Imune a knockback', coins: 30000, crystals: 300},
        {id: 'chaos_gauntlets', name: '🥊 Manoplas do Caos', type: 'accessory', tier: 7, materials: {chaos_essence: 20, demon_blood: 15, void_core: 10}, effect: '+100% dano crítico', coins: 35000, crystals: 350},
        {id: 'dimensional_boots', name: '👢 Botas Dimensionais', type: 'boots', tier: 7, materials: {dimensional_core: 8, temporal_fragment: 12, void_essence: 10}, effect: '+50% velocidade + Teleporte', coins: 40000, crystals: 400},
        
        // TIER 8: DIVINO (Materiais divinos)
        {id: 'god_slayer', name: '⚔️ Mata-Deuses', type: 'weapon', tier: 8, materials: {fallen_god_soul: 5, absolute_power: 3, ancient_dragon_heart: 8}, effect: '+120% dano + Ignora defesa', coins: 50000, crystals: 500},
        {id: 'immortal_armor', name: '🛡️ Armadura Imortal', type: 'armor', tier: 8, materials: {immortal_phoenix_tear: 10, divine_essence: 30, angel_tear: 20}, effect: '+300 HP + Imortalidade 3s', coins: 60000, crystals: 600},
        {id: 'dragon_heart_amulet', name: '💎 Amuleto Coração de Dragão', type: 'accessory', tier: 8, materials: {ancient_dragon_heart: 5, dragon_scale: 40, eternal_flame: 25}, effect: '+200% XP + Duplo drop', coins: 70000, crystals: 700},
        {id: 'creation_ring', name: '💍 Anel da Criação', type: 'accessory', tier: 8, materials: {creation_fragment: 8, absolute_power: 5, dimensional_core: 15}, effect: 'Cria plataformas', coins: 80000, crystals: 800},
        {id: 'absolute_crown', name: '👑 Coroa Absoluta', type: 'accessory', tier: 8, materials: {absolute_power: 10, fallen_god_soul: 8, immortal_phoenix_tear: 12}, effect: 'Todos os bônus +50%', coins: 100000, crystals: 1000},
        
        // CONSUMÍVEIS ESPECIAIS
        {id: 'mega_health_potion', name: '🧪 Mega Poção de Vida', type: 'consumable', tier: 3, materials: {magic_essence: 5, soul_fragment: 3}, effect: 'Restaura vida completa', coins: 500},
        {id: 'xp_boost_potion', name: '⭐ Poção de XP', type: 'consumable', tier: 4, materials: {star_dust: 8, magic_essence: 10}, effect: '+100% XP por 5 min', coins: 1000, crystals: 10},
        {id: 'coin_magnet', name: '🧲 Ímã de Moedas', type: 'consumable', tier: 3, materials: {gold: 15, magic_essence: 8}, effect: 'Atrai moedas por 3 min', coins: 800},
        {id: 'invincibility_potion', name: '✨ Poção de Invencibilidade', type: 'consumable', tier: 6, materials: {divine_essence: 10, angel_tear: 5, immortal_phoenix_tear: 2}, effect: 'Invencível por 10s', coins: 5000, crystals: 50},
        {id: 'teleport_scroll', name: '📜 Pergaminho de Teleporte', type: 'consumable', tier: 5, materials: {dimensional_core: 3, temporal_fragment: 5}, effect: 'Teleporta para checkpoint', coins: 2000, crystals: 20},
        
        // ITENS ESPECIAIS
        {id: 'lucky_charm', name: '🍀 Amuleto da Sorte', type: 'accessory', tier: 4, materials: {gold: 20, star_dust: 10, soul_fragment: 8}, effect: '+50% chance de drop raro', coins: 3000, crystals: 30},
        {id: 'speed_boots', name: '⚡ Botas da Velocidade', type: 'boots', tier: 5, materials: {pure_lightning: 10, mithril: 15, griffin_claw: 5}, effect: '+30% velocidade + Dash', coins: 4000, crystals: 40},
        {id: 'double_jump_boots', name: '👢 Botas do Pulo Duplo', type: 'boots', tier: 4, materials: {phoenix_feather: 8, star_dust: 12, magic_essence: 10}, effect: 'Pulo duplo', coins: 3500, crystals: 35},
        {id: 'critical_ring', name: '💍 Anel Crítico', type: 'accessory', tier: 5, materials: {demon_blood: 10, chaos_essence: 8, black_obsidian: 15}, effect: '+30% chance crítico', coins: 4500, crystals: 45}
    ],
    
    craft: function(recipeId) {
        const recipe = this.recipes.find(r => r.id === recipeId);
        if(!recipe) return false;
        
        for(let mat in recipe.materials) {
            if(this.materials[mat] < recipe.materials[mat]) {
                alert(`Material insuficiente: ${mat}`);
                return false;
            }
        }
        
        for(let mat in recipe.materials) {
            this.materials[mat] -= recipe.materials[mat];
        }
        
        craftedItems.push(recipeId);
        localStorage.setItem("craftedItems", JSON.stringify(craftedItems));
        localStorage.setItem("craftingMaterials", JSON.stringify(this.materials));
        
        addFloatingText(player.x, player.y, `Craftado: ${recipe.name}!`, "#0f0");
        return true;
    },
    
    addMaterial: function(materialId, amount) {
        if(this.materials.hasOwnProperty(materialId)) {
            this.materials[materialId] += amount;
            localStorage.setItem("craftingMaterials", JSON.stringify(this.materials));
        }
    }
};

// 🧬 SISTEMA DE FUSÃO
const fusionSystem = {
    fuse: function(char1Id, char2Id) {
        if(!characterFragments[char1Id] || characterFragments[char1Id] < 10) {
            alert(`Fragmentos insuficientes de ${char1Id}`);
            return false;
        }
        if(!characterFragments[char2Id] || characterFragments[char2Id] < 10) {
            alert(`Fragmentos insuficientes de ${char2Id}`);
            return false;
        }
        
        characterFragments[char1Id] -= 10;
        characterFragments[char2Id] -= 10;
        
        const fusedId = `fused_${char1Id}_${char2Id}`;
        const char1 = characters[char1Id];
        const char2 = characters[char2Id];
        
        characters[fusedId] = {
            name: `${char1.name}+${char2.name}`,
            color: char1.color,
            hp: Math.floor((char1.hp + char2.hp) * 1.5),
            speed: (char1.speed + char2.speed) / 2 * 1.5,
            jump: Math.max(char1.jump, char2.jump),
            unlocked: true,
            desc: `Fusão de ${char1.name} e ${char2.name}`,
            rarity: "legendary",
            isFused: true
        };
        
        fusedCharacters.push(fusedId);
        localStorage.setItem("fusedCharacters", JSON.stringify(fusedCharacters));
        localStorage.setItem("characterFragments", JSON.stringify(characterFragments));
        
        alert(`Fusão completa! ${characters[fusedId].name} desbloqueado!`);
        return true;
    },
    
    addFragment: function(charId, amount) {
        if(!characterFragments[charId]) characterFragments[charId] = 0;
        characterFragments[charId] += amount;
        localStorage.setItem("characterFragments", JSON.stringify(characterFragments));
        addFloatingText(player.x, player.y, `+${amount} frag ${charId}`, "#f0f");
    }
};

// ⭐ SISTEMA DE UPGRADE DE RARIDADE
const raritySystem = {
    upgrade: function(charId) {
        const currentRarity = characterRarity[charId] || "common";
        const upgrades = {
            common: {next: "rare", cost: 100, fragments: 5, crystals: 0},
            rare: {next: "epic", cost: 500, fragments: 15, crystals: 2},
            epic: {next: "legendary", cost: 2000, fragments: 30, crystals: 10},
            legendary: {next: "mythic", cost: 10000, fragments: 50, crystals: 50}
        };
        
        if(!upgrades[currentRarity]) {
            alert("Raridade máxima alcançada!");
            return false;
        }
        
        const upgrade = upgrades[currentRarity];
        
        if(coinsTotal < upgrade.cost || !characterFragments[charId] || characterFragments[charId] < upgrade.fragments || crystalsTotal < upgrade.crystals) {
            alert("Recursos insuficientes!");
            return false;
        }
        
        coinsTotal -= upgrade.cost;
        characterFragments[charId] -= upgrade.fragments;
        crystalsTotal -= upgrade.crystals;
        
        characterRarity[charId] = upgrade.next;
        const multiplier = {rare: 1.2, epic: 1.5, legendary: 2.0, mythic: 3.0}[upgrade.next];
        
        if(characters[charId]) {
            characters[charId].hp = Math.floor(characters[charId].hp * multiplier);
            characters[charId].speed *= multiplier;
            characters[charId].rarity = upgrade.next;
        }
        
        saveAll();
        alert(`${charId} evoluído para ${upgrade.next}!`);
        return true;
    }
};

// 🌳 SISTEMA DE TALENTOS (100 UPGRADES)
const talentSystem = {
    talents: {
        // COMBATE (20 talentos)
        strength_1: {name: '⚔️ Força I', desc: '+1% dano', category: 'combat', maxLevel: 10, cost: 100, effect: {damage: 0.01}},
        strength_2: {name: '⚔️ Força II', desc: '+2% dano', category: 'combat', maxLevel: 10, cost: 200, requires: 'strength_1', effect: {damage: 0.02}},
        strength_3: {name: '⚔️ Força III', desc: '+3% dano', category: 'combat', maxLevel: 10, cost: 400, requires: 'strength_2', effect: {damage: 0.03}},
        critical_1: {name: '💥 Crítico I', desc: '+2% chance crítico', category: 'combat', maxLevel: 5, cost: 150, effect: {critical: 0.02}},
        critical_2: {name: '💥 Crítico II', desc: '+3% chance crítico', category: 'combat', maxLevel: 5, cost: 300, requires: 'critical_1', effect: {critical: 0.03}},
        critical_damage: {name: '💢 Dano Crítico', desc: '+10% dano crítico', category: 'combat', maxLevel: 10, cost: 250, requires: 'critical_1', effect: {critDamage: 0.1}},
        attack_speed: {name: '⚡ Velocidade de Ataque', desc: '+5% vel. ataque', category: 'combat', maxLevel: 8, cost: 180, effect: {attackSpeed: 0.05}},
        bullet_damage: {name: '🔫 Dano de Projétil', desc: '+3% dano projétil', category: 'combat', maxLevel: 10, cost: 200, effect: {bulletDamage: 0.03}},
        bullet_speed: {name: '💨 Velocidade Projétil', desc: '+5% vel. projétil', category: 'combat', maxLevel: 5, cost: 150, effect: {bulletSpeed: 0.05}},
        multishot: {name: '🎯 Tiro Múltiplo', desc: '+1 projétil', category: 'combat', maxLevel: 3, cost: 500, requires: 'bullet_damage', effect: {multishot: 1}},
        piercing: {name: '🎯 Perfuração', desc: 'Projéteis atravessam', category: 'combat', maxLevel: 1, cost: 800, requires: 'bullet_damage', effect: {piercing: true}},
        explosive_shots: {name: '💣 Tiros Explosivos', desc: 'Projéteis explodem', category: 'combat', maxLevel: 1, cost: 1000, requires: 'multishot', effect: {explosive: true}},
        fire_damage: {name: '🔥 Dano de Fogo', desc: '+5% dano fogo', category: 'combat', maxLevel: 10, cost: 220, effect: {fireDamage: 0.05}},
        ice_damage: {name: '❄️ Dano de Gelo', desc: '+5% dano gelo', category: 'combat', maxLevel: 10, cost: 220, effect: {iceDamage: 0.05}},
        lightning_damage: {name: '⚡ Dano Elétrico', desc: '+5% dano elétrico', category: 'combat', maxLevel: 10, cost: 220, effect: {lightningDamage: 0.05}},
        combo_master: {name: '🔗 Mestre do Combo', desc: '+10% dano por combo', category: 'combat', maxLevel: 5, cost: 300, effect: {comboDamage: 0.1}},
        berserker: {name: '😡 Berserker', desc: '+20% dano com HP baixo', category: 'combat', maxLevel: 3, cost: 400, effect: {berserker: 0.2}},
        assassin: {name: '🗡️ Assassino', desc: '+50% dano crítico por trás', category: 'combat', maxLevel: 1, cost: 600, requires: 'critical_2', effect: {backstab: 0.5}},
        executioner: {name: '⚔️ Executor', desc: '+30% dano em inimigos <20% HP', category: 'combat', maxLevel: 3, cost: 350, effect: {execute: 0.3}},
        warrior_spirit: {name: '🛡️ Espírito Guerreiro', desc: '+5% todos stats combate', category: 'combat', maxLevel: 5, cost: 500, requires: 'strength_3', effect: {allCombat: 0.05}},
        
        // DEFESA (15 talentos)
        vitality_1: {name: '❤️ Vitalidade I', desc: '+5 HP máximo', category: 'defense', maxLevel: 10, cost: 120, effect: {maxHp: 5}},
        vitality_2: {name: '❤️ Vitalidade II', desc: '+10 HP máximo', category: 'defense', maxLevel: 10, cost: 240, requires: 'vitality_1', effect: {maxHp: 10}},
        vitality_3: {name: '❤️ Vitalidade III', desc: '+15 HP máximo', category: 'defense', maxLevel: 10, cost: 480, requires: 'vitality_2', effect: {maxHp: 15}},
        regeneration: {name: '💚 Regeneração', desc: 'Regenera 1 HP/10s', category: 'defense', maxLevel: 5, cost: 300, requires: 'vitality_1', effect: {regen: 1}},
        armor: {name: '🛡️ Armadura', desc: '+2% redução de dano', category: 'defense', maxLevel: 10, cost: 200, effect: {armor: 0.02}},
        shield_master: {name: '🛡️ Mestre do Escudo', desc: '+10% duração escudo', category: 'defense', maxLevel: 5, cost: 250, effect: {shieldDuration: 0.1}},
        second_chance: {name: '🍀 Segunda Chance', desc: '10% chance evitar morte', category: 'defense', maxLevel: 3, cost: 800, requires: 'vitality_2', effect: {secondChance: 0.1}},
        iron_skin: {name: '🗿 Pele de Ferro', desc: '+5% redução dano', category: 'defense', maxLevel: 8, cost: 300, requires: 'armor', effect: {damageReduction: 0.05}},
        thorns: {name: '🌵 Espinhos', desc: 'Reflete 10% dano', category: 'defense', maxLevel: 5, cost: 350, effect: {thorns: 0.1}},
        dodge: {name: '💨 Esquiva', desc: '+3% chance esquiva', category: 'defense', maxLevel: 5, cost: 400, effect: {dodge: 0.03}},
        fortify: {name: '🛡️ Fortificar', desc: '+20% HP temporário ao matar', category: 'defense', maxLevel: 3, cost: 450, effect: {fortify: 0.2}},
        last_stand: {name: '⚔️ Última Resistência', desc: 'Invencível 2s ao chegar em 1 HP', category: 'defense', maxLevel: 1, cost: 1000, requires: 'second_chance', effect: {lastStand: true}},
        guardian_angel: {name: '👼 Anjo Guardião', desc: 'Revive 1x por mundo', category: 'defense', maxLevel: 1, cost: 1500, requires: 'last_stand', effect: {revive: true}},
        damage_absorb: {name: '🌀 Absorção', desc: 'Absorve 5% dano como HP', category: 'defense', maxLevel: 5, cost: 500, effect: {lifesteal: 0.05}},
        tank: {name: '🗿 Tanque', desc: '+50 HP, -10% velocidade', category: 'defense', maxLevel: 3, cost: 600, requires: 'vitality_3', effect: {maxHp: 50, speed: -0.1}},
        
        // MOBILIDADE (15 talentos)
        speed_1: {name: '💨 Velocidade I', desc: '+2% velocidade', category: 'mobility', maxLevel: 10, cost: 100, effect: {speed: 0.02}},
        speed_2: {name: '💨 Velocidade II', desc: '+3% velocidade', category: 'mobility', maxLevel: 10, cost: 200, requires: 'speed_1', effect: {speed: 0.03}},
        speed_3: {name: '💨 Velocidade III', desc: '+5% velocidade', category: 'mobility', maxLevel: 10, cost: 400, requires: 'speed_2', effect: {speed: 0.05}},
        jump_height: {name: '🦘 Altura de Pulo', desc: '+5% altura pulo', category: 'mobility', maxLevel: 8, cost: 150, effect: {jumpHeight: 0.05}},
        double_jump: {name: '🦘 Pulo Duplo', desc: 'Pula 2x no ar', category: 'mobility', maxLevel: 1, cost: 500, requires: 'jump_height', effect: {doubleJump: true}},
        triple_jump: {name: '🦘 Pulo Triplo', desc: 'Pula 3x no ar', category: 'mobility', maxLevel: 1, cost: 1000, requires: 'double_jump', effect: {tripleJump: true}},
        dash: {name: '⚡ Dash', desc: 'Dash rápido (cooldown 3s)', category: 'mobility', maxLevel: 1, cost: 600, effect: {dash: true}},
        dash_cooldown: {name: '⚡ Cooldown Dash', desc: '-20% cooldown dash', category: 'mobility', maxLevel: 5, cost: 200, requires: 'dash', effect: {dashCooldown: -0.2}},
        air_control: {name: '🌪️ Controle Aéreo', desc: '+20% controle no ar', category: 'mobility', maxLevel: 5, cost: 180, effect: {airControl: 0.2}},
        wall_jump: {name: '🧗 Pulo na Parede', desc: 'Pula em paredes', category: 'mobility', maxLevel: 1, cost: 400, effect: {wallJump: true}},
        glide: {name: '🪂 Planar', desc: 'Plana ao segurar pulo', category: 'mobility', maxLevel: 1, cost: 500, effect: {glide: true}},
        sprint: {name: '🏃 Sprint', desc: '+30% velocidade ao correr', category: 'mobility', maxLevel: 3, cost: 300, requires: 'speed_2', effect: {sprint: 0.3}},
        feather_fall: {name: '🪶 Queda Suave', desc: '-50% velocidade queda', category: 'mobility', maxLevel: 3, cost: 250, effect: {fallSpeed: -0.5}},
        teleport: {name: '🌀 Teleporte', desc: 'Teleporta curta distância', category: 'mobility', maxLevel: 1, cost: 800, requires: 'dash', effect: {teleport: true}},
        swift_feet: {name: '👟 Pés Velozes', desc: '+10% velocidade + esquiva', category: 'mobility', maxLevel: 5, cost: 350, requires: 'speed_3', effect: {speed: 0.1, dodge: 0.02}},
        
        // ECONOMIA (20 talentos)
        coin_magnet: {name: '🧲 Ímã de Moedas', desc: '+20% raio coleta', category: 'economy', maxLevel: 5, cost: 150, effect: {coinRadius: 0.2}},
        treasure_hunter: {name: '💰 Caçador de Tesouros', desc: '+5% drop moedas', category: 'economy', maxLevel: 10, cost: 120, effect: {coinDrop: 0.05}},
        treasure_hunter_2: {name: '💰 Caçador Mestre', desc: '+10% drop moedas', category: 'economy', maxLevel: 10, cost: 240, requires: 'treasure_hunter', effect: {coinDrop: 0.1}},
        lucky: {name: '🍀 Sorte', desc: '+3% chance drop raro', category: 'economy', maxLevel: 10, cost: 200, effect: {luck: 0.03}},
        lucky_2: {name: '🍀 Muita Sorte', desc: '+5% chance drop raro', category: 'economy', maxLevel: 10, cost: 400, requires: 'lucky', effect: {luck: 0.05}},
        greed: {name: '💎 Ganância', desc: '+10% moedas de bosses', category: 'economy', maxLevel: 5, cost: 300, effect: {bossCoins: 0.1}},
        crystal_finder: {name: '💎 Caçador de Cristais', desc: '+5% drop cristais', category: 'economy', maxLevel: 8, cost: 250, effect: {crystalDrop: 0.05}},
        material_hunter: {name: '🪨 Caçador de Materiais', desc: '+10% drop materiais', category: 'economy', maxLevel: 10, cost: 180, effect: {materialDrop: 0.1}},
        fragment_hunter: {name: '🧩 Caçador de Fragmentos', desc: '+10% drop fragmentos', category: 'economy', maxLevel: 8, cost: 220, effect: {fragmentDrop: 0.1}},
        double_drop: {name: '🎲 Drop Duplo', desc: '5% chance drop duplo', category: 'economy', maxLevel: 3, cost: 500, requires: 'lucky_2', effect: {doubleDrop: 0.05}},
        coin_bonus: {name: '💰 Bônus de Moedas', desc: '+1 moeda por coleta', category: 'economy', maxLevel: 10, cost: 150, effect: {coinBonus: 1}},
        shop_discount: {name: '🏪 Desconto na Loja', desc: '-5% preços loja', category: 'economy', maxLevel: 5, cost: 300, effect: {shopDiscount: 0.05}},
        craft_discount: {name: '🏭 Desconto Crafting', desc: '-10% custo crafting', category: 'economy', maxLevel: 5, cost: 250, effect: {craftDiscount: 0.1}},
        salvage: {name: '♻️ Reciclagem', desc: '20% chance recuperar materiais', category: 'economy', maxLevel: 5, cost: 350, effect: {salvage: 0.2}},
        merchant: {name: '🤝 Mercador', desc: '+20% valor venda', category: 'economy', maxLevel: 5, cost: 280, effect: {sellValue: 0.2}},
        hoarder: {name: '🏦 Acumulador', desc: '+10% capacidade inventário', category: 'economy', maxLevel: 10, cost: 200, effect: {inventory: 0.1}},
        investment: {name: '📈 Investimento', desc: 'Moedas geram juros', category: 'economy', maxLevel: 5, cost: 400, effect: {interest: 0.01}},
        crystal_converter: {name: '💎 Conversor', desc: '-10% custo conversão', category: 'economy', maxLevel: 5, cost: 300, effect: {conversionDiscount: 0.1}},
        treasure_chest: {name: '📦 Baú do Tesouro', desc: '+20% qualidade drops', category: 'economy', maxLevel: 5, cost: 450, requires: 'lucky_2', effect: {dropQuality: 0.2}},
        midas_touch: {name: '👑 Toque de Midas', desc: 'Inimigos dropam +50% moedas', category: 'economy', maxLevel: 3, cost: 800, requires: 'treasure_hunter_2', effect: {coinDrop: 0.5}},
        
        // UTILITÁRIO (30 talentos)
        xp_boost: {name: '⭐ Bônus XP', desc: '+5% XP ganho', category: 'utility', maxLevel: 10, cost: 150, effect: {xp: 0.05}},
        xp_boost_2: {name: '⭐ Bônus XP II', desc: '+10% XP ganho', category: 'utility', maxLevel: 10, cost: 300, requires: 'xp_boost', effect: {xp: 0.1}},
        xp_boost_3: {name: '⭐ Bônus XP III', desc: '+15% XP ganho', category: 'utility', maxLevel: 10, cost: 600, requires: 'xp_boost_2', effect: {xp: 0.15}},
        skill_cooldown: {name: '⏱️ Cooldown Reduzido', desc: '-5% cooldown skills', category: 'utility', maxLevel: 10, cost: 200, effect: {cooldown: -0.05}},
        potion_master: {name: '🧪 Mestre de Poções', desc: '+20% efeito poções', category: 'utility', maxLevel: 5, cost: 250, effect: {potionEffect: 0.2}},
        potion_duration: {name: '🧪 Duração Poções', desc: '+30% duração poções', category: 'utility', maxLevel: 5, cost: 220, effect: {potionDuration: 0.3}},
        combo_time: {name: '🔗 Tempo de Combo', desc: '+2s tempo combo', category: 'utility', maxLevel: 5, cost: 180, effect: {comboTime: 2}},
        combo_starter: {name: '🔗 Iniciador de Combo', desc: 'Começa com combo 5', category: 'utility', maxLevel: 1, cost: 400, requires: 'combo_time', effect: {startCombo: 5}},
        kill_streak: {name: '🔥 Sequência de Kills', desc: '+10% dano por kill (max 5)', category: 'utility', maxLevel: 5, cost: 300, effect: {killStreak: 0.1}},
        boss_hunter: {name: '👹 Caçador de Bosses', desc: '+15% dano em bosses', category: 'utility', maxLevel: 5, cost: 350, effect: {bossDamage: 0.15}},
        elite_slayer: {name: '⚔️ Matador de Elites', desc: '+10% dano em elites', category: 'utility', maxLevel: 5, cost: 280, effect: {eliteDamage: 0.1}},
        minion_master: {name: '👥 Mestre de Minions', desc: '+1 minion máximo', category: 'utility', maxLevel: 3, cost: 500, effect: {maxMinions: 1}},
        pet_damage: {name: '🐾 Dano de Pet', desc: '+10% dano pets', category: 'utility', maxLevel: 10, cost: 200, effect: {petDamage: 0.1}},
        pet_health: {name: '🐾 Vida de Pet', desc: '+20% HP pets', category: 'utility', maxLevel: 5, cost: 220, effect: {petHealth: 0.2}},
        aura_range: {name: '🌟 Alcance de Aura', desc: '+20% alcance auras', category: 'utility', maxLevel: 5, cost: 250, effect: {auraRange: 0.2}},
        aura_power: {name: '🌟 Poder de Aura', desc: '+15% efeito auras', category: 'utility', maxLevel: 5, cost: 280, effect: {auraPower: 0.15}},
        map_reveal: {name: '🗺️ Revelar Mapa', desc: 'Revela 20% do mapa', category: 'utility', maxLevel: 5, cost: 300, effect: {mapReveal: 0.2}},
        checkpoint_heal: {name: '💚 Cura em Checkpoint', desc: 'Cura 1 HP em checkpoints', category: 'utility', maxLevel: 3, cost: 350, effect: {checkpointHeal: 1}},
        phase_bonus: {name: '🎯 Bônus de Fase', desc: '+10% recompensas fase', category: 'utility', maxLevel: 5, cost: 320, effect: {phaseBonus: 0.1}},
        world_bonus: {name: '🌍 Bônus de Mundo', desc: '+20% recompensas mundo', category: 'utility', maxLevel: 3, cost: 500, effect: {worldBonus: 0.2}},
        prestige_bonus: {name: '⭐ Bônus Prestígio', desc: '+5% todos stats por prestígio', category: 'utility', maxLevel: 10, cost: 400, effect: {prestigeBonus: 0.05}},
        rank_bonus: {name: '🏆 Bônus de Rank', desc: '+1% stats por 10 ranks', category: 'utility', maxLevel: 10, cost: 350, effect: {rankBonus: 0.01}},
        achievement_hunter: {name: '🏅 Caçador de Conquistas', desc: '+10% progresso conquistas', category: 'utility', maxLevel: 5, cost: 300, effect: {achievementProgress: 0.1}},
        fusion_master: {name: '🧬 Mestre da Fusão', desc: '-20% custo fusão', category: 'utility', maxLevel: 5, cost: 400, effect: {fusionDiscount: 0.2}},
        rarity_boost: {name: '⭐ Impulso de Raridade', desc: '-15% custo upgrade raridade', category: 'utility', maxLevel: 5, cost: 450, effect: {rarityDiscount: 0.15}},
        talent_efficiency: {name: '🌳 Eficiência de Talentos', desc: '-10% custo talentos', category: 'utility', maxLevel: 5, cost: 500, effect: {talentDiscount: 0.1}},
        guild_bonus: {name: '🛡️ Bônus de Clã', desc: '+10% bônus de clã', category: 'utility', maxLevel: 5, cost: 350, effect: {guildBonus: 0.1}},
        cosmetic_power: {name: '🎨 Poder Cosmético', desc: 'Cosméticos dão +1% stats', category: 'utility', maxLevel: 10, cost: 300, effect: {cosmeticPower: 0.01}},
        ultimate_power: {name: '💫 Poder Supremo', desc: '+1% TODOS os stats', category: 'utility', maxLevel: 20, cost: 1000, requires: 'xp_boost_3', effect: {allStats: 0.01}},
        god_mode: {name: '👑 Modo Deus', desc: '+50% TODOS os stats', category: 'utility', maxLevel: 1, cost: 10000, requires: 'ultimate_power', effect: {allStats: 0.5}}
    },
    
    unlock: function(talentId) {
        const talent = this.talents[talentId];
        if(!talent) return false;
        
        if(!talentTree[talentId]) talentTree[talentId] = 0;
        
        if(talentTree[talentId] >= talent.maxLevel) {
            alert('Nível máximo alcançado!');
            return false;
        }
        
        if(talent.requires && (!talentTree[talent.requires] || talentTree[talent.requires] < 1)) {
            alert(`Requer: ${this.talents[talent.requires].name}`);
            return false;
        }
        
        const cost = Math.floor(talent.cost * Math.pow(1.5, talentTree[talentId]));
        
        if(talentPoints < 1) {
            alert('Pontos de talento insuficientes!');
            return false;
        }
        
        if(coinsTotal < cost) {
            alert(`Requer ${cost} moedas!`);
            return false;
        }
        
        coinsTotal -= cost;
        talentPoints -= 1;
        talentTree[talentId]++;
        
        this.applyTalentEffects();
        saveAll();
        
        addFloatingText(player.x, player.y, `${talent.name} Nv.${talentTree[talentId]}!`, '#0f0');
        return true;
    },
    
    applyTalentEffects: function() {
        // Aplicar efeitos dos talentos no jogador
        // Esta função será chamada ao carregar o jogo e ao desbloquear talentos
        for(let talentId in talentTree) {
            const level = talentTree[talentId];
            const talent = this.talents[talentId];
            if(!talent || level === 0) continue;
            
            // Aplicar efeitos multiplicados pelo nível
            for(let effectType in talent.effect) {
                const effectValue = talent.effect[effectType] * level;
                // Os efeitos serão aplicados no gameplay
                // Exemplo: player.damage *= (1 + effectValue)
            }
        }
    },
    
    getTalentLevel: function(talentId) {
        return talentTree[talentId] || 0;
    },
    
    getTotalEffect: function(effectType) {
        let total = 0;
        for(let talentId in talentTree) {
            const level = talentTree[talentId];
            const talent = this.talents[talentId];
            if(!talent || level === 0) continue;
            
            if(talent.effect[effectType]) {
                total += talent.effect[effectType] * level;
            }
        }
        return total;
    }
};

// 🎨 SISTEMA DE COSMÉTICOS COMPLETO
const cosmeticSystem = {
    trails: [
        {id: 'fire_trail', name: '🔥 Rastro de Fogo', color: '#f50', price: 100, priceType: 'coins', particles: true},
        {id: 'ice_trail', name: '❄️ Rastro de Gelo', color: '#0af', price: 100, priceType: 'coins', particles: true},
        {id: 'lightning_trail', name: '⚡ Rastro Elétrico', color: '#ff0', price: 150, priceType: 'coins', particles: true},
        {id: 'rainbow_trail', name: '🌈 Rastro Arco-Íris', color: 'rainbow', price: 500, priceType: 'coins', particles: true},
        {id: 'shadow_trail', name: '👤 Rastro Sombrio', color: '#000', price: 200, priceType: 'coins', particles: true},
        {id: 'holy_trail', name: '✨ Rastro Sagrado', color: '#fff', price: 300, priceType: 'coins', particles: true},
        {id: 'toxic_trail', name: '☠️ Rastro Tóxico', color: '#0f0', price: 250, priceType: 'coins', particles: true},
        {id: 'blood_trail', name: '🩸 Rastro de Sangue', color: '#800', price: 200, priceType: 'coins', particles: true},
        {id: 'star_trail', name: '⭐ Rastro Estelar', color: '#fd0', price: 400, priceType: 'coins', particles: true},
        {id: 'void_trail', name: '🌀 Rastro do Vazio', color: '#808', price: 10, priceType: 'crystals', particles: true},
        {id: 'cosmic_trail', name: '🌌 Rastro Cósmico', color: 'cosmic', price: 20, priceType: 'crystals', particles: true},
        {id: 'divine_trail', name: '👼 Rastro Divino', color: '#ffd700', price: 50, priceType: 'crystals', particles: true}
    ],
    
    jumpEffects: [
        {id: 'explosion', name: '💥 Explosão', color: '#f80', price: 150, priceType: 'coins'},
        {id: 'smoke', name: '💨 Fumaça', color: '#888', price: 100, priceType: 'coins'},
        {id: 'sparkles', name: '✨ Brilhos', color: '#fff', price: 200, priceType: 'coins'},
        {id: 'fire_burst', name: '🔥 Explosão de Fogo', color: '#f50', price: 250, priceType: 'coins'},
        {id: 'ice_shatter', name: '❄️ Estilhaços de Gelo', color: '#0af', price: 250, priceType: 'coins'},
        {id: 'lightning_strike', name: '⚡ Raio', color: '#ff0', price: 300, priceType: 'coins'},
        {id: 'hearts', name: '💕 Corações', color: '#f0f', price: 200, priceType: 'coins'},
        {id: 'coins_burst', name: '💰 Explosão de Moedas', color: '#ff0', price: 350, priceType: 'coins'},
        {id: 'stars', name: '⭐ Estrelas', color: '#fd0', price: 300, priceType: 'coins'},
        {id: 'portal', name: '🌀 Portal', color: '#808', price: 15, priceType: 'crystals'},
        {id: 'wings', name: '🦅 Asas', color: '#fff', price: 25, priceType: 'crystals'},
        {id: 'divine_light', name: '✨ Luz Divina', color: '#ffd700', price: 40, priceType: 'crystals'}
    ],
    
    auras: [
        {id: 'fire_aura', name: '🔥 Aura de Fogo', color: '#f50', price: 200, priceType: 'coins', radius: 40},
        {id: 'ice_aura', name: '❄️ Aura de Gelo', color: '#0af', price: 200, priceType: 'coins', radius: 40},
        {id: 'lightning_aura', name: '⚡ Aura Elétrica', color: '#ff0', price: 250, priceType: 'coins', radius: 45},
        {id: 'holy_aura', name: '✨ Aura Sagrada', color: '#fff', price: 300, priceType: 'coins', radius: 50},
        {id: 'shadow_aura', name: '👤 Aura Sombria', color: '#000', price: 250, priceType: 'coins', radius: 40},
        {id: 'toxic_aura', name: '☠️ Aura Tóxica', color: '#0f0', price: 280, priceType: 'coins', radius: 42},
        {id: 'blood_aura', name: '🩸 Aura de Sangue', color: '#800', price: 300, priceType: 'coins', radius: 45},
        {id: 'rainbow_aura', name: '🌈 Aura Arco-Íris', color: 'rainbow', price: 500, priceType: 'coins', radius: 50},
        {id: 'void_aura', name: '🌀 Aura do Vazio', color: '#808', price: 20, priceType: 'crystals', radius: 55},
        {id: 'cosmic_aura', name: '🌌 Aura Cósmica', color: 'cosmic', price: 30, priceType: 'crystals', radius: 60},
        {id: 'divine_aura', name: '👼 Aura Divina', color: '#ffd700', price: 50, priceType: 'crystals', radius: 70},
        {id: 'legendary_aura', name: '👑 Aura Lendária', color: 'legendary', price: 100, priceType: 'crystals', radius: 80}
    ],
    
    buy: function(type, itemId) {
        const item = this[type].find(i => i.id === itemId);
        if(!item) return false;
        
        if(ownedCosmetics[type].includes(itemId)) {
            alert('Você já possui este item!');
            return false;
        }
        
        if(item.priceType === 'coins') {
            if(coinsTotal < item.price) {
                alert('Moedas insuficientes!');
                return false;
            }
            coinsTotal -= item.price;
        } else if(item.priceType === 'crystals') {
            if(crystalsTotal < item.price) {
                alert('Cristais insuficientes!');
                return false;
            }
            crystalsTotal -= item.price;
        }
        
        ownedCosmetics[type].push(itemId);
        saveAll();
        alert(`${item.name} comprado!`);
        return true;
    },
    
    equip: function(type, itemId) {
        if(!ownedCosmetics[type].includes(itemId) && itemId !== 'none') {
            alert('Você não possui este item!');
            return false;
        }
        
        equippedCosmetics[type] = itemId;
        saveAll();
        return true;
    },
    
    renderTrail: function(x, y) {
        const trailId = equippedCosmetics.trail;
        if(trailId === 'none') return;
        
        const trail = this.trails.find(t => t.id === trailId);
        if(!trail) return;
        
        ctx.save();
        ctx.globalAlpha = 0.6;
        
        if(trail.color === 'rainbow') {
            const hue = (frameCount * 2) % 360;
            ctx.fillStyle = `hsl(${hue}, 100%, 50%)`;
        } else if(trail.color === 'cosmic') {
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, 15);
            gradient.addColorStop(0, '#a0f');
            gradient.addColorStop(0.5, '#08f');
            gradient.addColorStop(1, '#000');
            ctx.fillStyle = gradient;
        } else {
            ctx.fillStyle = trail.color;
        }
        
        // Desenhar rastro
        for(let i = 0; i < 5; i++) {
            ctx.globalAlpha = 0.6 - (i * 0.1);
            ctx.fillRect(x - (i * 8), y + 10, 6, 6);
        }
        
        // Partículas
        if(trail.particles && frameCount % 3 === 0) {
            spawnParticles(x, y + 15, 1, trail.color === 'rainbow' ? `hsl(${(frameCount * 2) % 360}, 100%, 50%)` : trail.color);
        }
        
        ctx.restore();
    },
    
    renderJumpEffect: function(x, y) {
        const effectId = equippedCosmetics.jumpEffect;
        if(effectId === 'none') return;
        
        const effect = this.jumpEffects.find(e => e.id === effectId);
        if(!effect) return;
        
        // Criar partículas de efeito de pulo
        const particleCount = {
            explosion: 15,
            smoke: 8,
            sparkles: 20,
            fire_burst: 12,
            ice_shatter: 15,
            lightning_strike: 10,
            hearts: 8,
            coins_burst: 12,
            stars: 15,
            portal: 20,
            wings: 10,
            divine_light: 25
        }[effectId] || 10;
        
        for(let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount;
            const speed = 2 + Math.random() * 3;
            const dx = Math.cos(angle) * speed;
            const dy = Math.sin(angle) * speed - 2;
            
            particles.push({
                x: x,
                y: y,
                dx: dx,
                dy: dy,
                life: 30 + Math.random() * 20,
                color: effect.color === 'rainbow' ? `hsl(${Math.random() * 360}, 100%, 50%)` : effect.color,
                size: 3 + Math.random() * 3
            });
        }
    },
    
    renderAura: function(x, y) {
        const auraId = equippedCosmetics.aura;
        if(auraId === 'none') return;
        
        const aura = this.auras.find(a => a.id === auraId);
        if(!aura) return;
        
        ctx.save();
        ctx.globalAlpha = 0.3;
        ctx.lineWidth = 3;
        
        if(aura.color === 'rainbow') {
            const hue = (frameCount * 3) % 360;
            ctx.strokeStyle = `hsl(${hue}, 100%, 50%)`;
        } else if(aura.color === 'cosmic') {
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, aura.radius);
            gradient.addColorStop(0, '#a0f');
            gradient.addColorStop(0.5, '#08f');
            gradient.addColorStop(1, 'transparent');
            ctx.strokeStyle = gradient;
        } else if(aura.color === 'legendary') {
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, aura.radius);
            gradient.addColorStop(0, '#ffd700');
            gradient.addColorStop(0.5, '#ff8c00');
            gradient.addColorStop(1, '#ff0000');
            ctx.strokeStyle = gradient;
        } else {
            ctx.strokeStyle = aura.color;
        }
        
        // Desenhar círculos pulsantes
        const pulse = Math.sin(frameCount / 10) * 5;
        ctx.beginPath();
        ctx.arc(x, y, aura.radius + pulse, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.globalAlpha = 0.15;
        ctx.beginPath();
        ctx.arc(x, y, aura.radius + pulse + 10, 0, Math.PI * 2);
        ctx.stroke();
        
        // Partículas orbitando
        if(frameCount % 5 === 0) {
            const angle = (frameCount / 20) % (Math.PI * 2);
            const px = x + Math.cos(angle) * aura.radius;
            const py = y + Math.sin(angle) * aura.radius;
            spawnParticles(px, py, 1, aura.color === 'rainbow' ? `hsl(${(frameCount * 3) % 360}, 100%, 50%)` : aura.color);
        }
        
        ctx.restore();
    }
};

// 📊 SISTEMA DE PROGRESSÃO
const progressionSystem = {
    addXP: function(amount) {
        playerXP += amount;
        
        const xpNeeded = Math.floor(100 * Math.pow(playerRank, 1.5));
        
        if(playerXP >= xpNeeded) {
            playerXP -= xpNeeded;
            playerRank++;
            this.onRankUp();
        }
        
        localStorage.setItem("playerXP", playerXP);
        localStorage.setItem("playerRank", playerRank);
        
        addFloatingText(player.x, player.y - 60, `+${amount} XP`, "#0ff");
        updateUI();
    },
    
    onRankUp: function() {
        addFloatingText(player.x, player.y, `RANK UP! ${playerRank}`, "#ff0");
        screenShake = 15;
        
        // Ganhar 2 pontos de talento ao subir de nível
        talentPoints += 2;
        localStorage.setItem("talentPoints", talentPoints);
        addFloatingText(player.x, player.y - 30, "+2 Pontos de Talento!", "#0f0");
        
        if(playerRank % 5 === 0) {
            coinsTotal += 1000;
            crystalsTotal += 10;
        }
        if(playerRank % 10 === 0) {
            coinsTotal += 5000;
            crystalsTotal += 50;
            talentPoints += 1;
        }
        if(playerRank % 25 === 0) {
            coinsTotal += 20000;
            crystalsTotal += 200;
            talentPoints += 5;
            alert(`Rank ${playerRank} alcançado! Skin exclusiva desbloqueada!`);
        }
        
        saveAll();
    },
    
    prestige: function() {
        if(playerRank < 100) {
            alert("Requer Rank 100 para Prestígio!");
            return false;
        }
        
        if(!confirm("Prestígio resetará seu rank mas manterá progressão. Continuar?")) {
            return false;
        }
        
        playerPrestige++;
        playerRank = 1;
        playerXP = 0;
        
        saveAll();
        alert(`Prestígio ${playerPrestige}! Bônus permanentes aplicados!`);
        return true;
    }
};

// Inicializar sistemas ao carregar
function initUpdate13Systems() {
    try {
        const savedMaterials = JSON.parse(localStorage.getItem("craftingMaterials") || "{}");
        Object.assign(craftingSystem.materials, savedMaterials);
        
        // Dar alguns materiais iniciais para teste (apenas na primeira vez)
        if(!localStorage.getItem("update13_initialized")) {
            craftingSystem.materials.wood = 50;
            craftingSystem.materials.stone = 50;
            craftingSystem.materials.iron = 30;
            craftingSystem.materials.copper = 30;
            craftingSystem.materials.silver = 10;
            craftingSystem.materials.gold = 5;
            talentPoints = 5; // Dar alguns pontos de talento iniciais
            localStorage.setItem("update13_initialized", "true");
            localStorage.setItem("talentPoints", talentPoints);
            localStorage.setItem("craftingMaterials", JSON.stringify(craftingSystem.materials));
        }
        
        // Aplicar efeitos dos talentos
        if(typeof talentSystem !== 'undefined') {
            talentSystem.applyTalentEffects();
        }
        
        console.log("UPDATE 13.0 Systems Initialized!");
        console.log("Materiais:", craftingSystem.materials);
        console.log("Pontos de Talento:", talentPoints);
    } catch(error) {
        console.error("Erro ao inicializar UPDATE 13.0:", error);
    }
}

// 🎮 COMANDOS DE DEBUG DO UPDATE 13.0 (use no console do navegador)
window.debugUpdate13 = {
    addMaterials: function(amount = 100) {
        for(let mat in craftingSystem.materials) {
            craftingSystem.materials[mat] += amount;
        }
        localStorage.setItem("craftingMaterials", JSON.stringify(craftingSystem.materials));
        console.log("✅ Materiais adicionados!");
        updateCraftingScreen();
    },
    addTalentPoints: function(amount = 10) {
        talentPoints += amount;
        localStorage.setItem("talentPoints", talentPoints);
        console.log(`✅ ${amount} pontos de talento adicionados!`);
        updateTalentScreen();
    },
    addCrystals: function(amount = 1000) {
        crystalsTotal += amount;
        localStorage.setItem("crystalsTotal", crystalsTotal);
        console.log(`✅ ${amount} cristais adicionados!`);
        updateUI();
    },
    unlockAllCosmetics: function() {
        cosmeticSystem.trails.forEach(t => {
            if(!ownedCosmetics.trails.includes(t.id)) {
                ownedCosmetics.trails.push(t.id);
            }
        });
        cosmeticSystem.jumpEffects.forEach(e => {
            if(!ownedCosmetics.jumpEffects.includes(e.id)) {
                ownedCosmetics.jumpEffects.push(e.id);
            }
        });
        cosmeticSystem.auras.forEach(a => {
            if(!ownedCosmetics.auras.includes(a.id)) {
                ownedCosmetics.auras.push(a.id);
            }
        });
        localStorage.setItem("ownedCosmetics", JSON.stringify(ownedCosmetics));
        console.log("✅ Todos os cosméticos desbloqueados!");
        updateCosmeticsScreen();
    },
    reset: function() {
        localStorage.removeItem("update13_initialized");
        localStorage.removeItem("craftingMaterials");
        localStorage.removeItem("talentTree");
        localStorage.removeItem("talentPoints");
        localStorage.removeItem("ownedCosmetics");
        localStorage.removeItem("equippedCosmetics");
        localStorage.removeItem("crystalsTotal");
        localStorage.removeItem("playerRank");
        localStorage.removeItem("playerXP");
        console.log("✅ UPDATE 13.0 resetado! Recarregue a página.");
    },
    help: function() {
        console.log(`
🎮 COMANDOS DE DEBUG DO UPDATE 13.0:

debugUpdate13.addMaterials(100) - Adiciona materiais
debugUpdate13.addTalentPoints(10) - Adiciona pontos de talento
debugUpdate13.addCrystals(1000) - Adiciona cristais
debugUpdate13.unlockAllCosmetics() - Desbloqueia todos os cosméticos
debugUpdate13.reset() - Reseta o UPDATE 13.0

Exemplo: debugUpdate13.addMaterials(500)
        `);
    }
};

console.log("💎 UPDATE 13.0 carregado! Digite 'debugUpdate13.help()' no console para ver comandos de debug.");


// 🌐 EDITOR 2.0 - SISTEMA DE COMPARTILHAMENTO COM FIREBASE
const editorSystem = {
    async uploadMap(mapData, mapName, mapDescription) {
        if(!currentUser || !db) {
            alert('Faça login para compartilhar mapas!');
            return false;
        }
        
        try {
            const mapId = Date.now().toString();
            const mapDoc = {
                id: mapId,
                name: mapName,
                description: mapDescription,
                author: currentUser.displayName,
                authorId: currentUser.uid,
                data: JSON.stringify(mapData),
                likes: 0,
                downloads: 0,
                plays: 0,
                rating: 0,
                ratingCount: 0,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                featured: false,
                tags: []
            };
            
            await db.collection('maps').doc(mapId).set(mapDoc);
            myUploadedMaps.push(mapId);
            localStorage.setItem('myUploadedMaps', JSON.stringify(myUploadedMaps));
            
            alert('Mapa compartilhado com sucesso!');
            return true;
        } catch(error) {
            console.error('Erro ao fazer upload:', error);
            alert('Erro ao compartilhar mapa!');
            return false;
        }
    },
    
    async searchMaps(query, sortBy = 'likes') {
        if(!db) return [];
        
        try {
            let mapsRef = db.collection('maps');
            
            if(query) {
                mapsRef = mapsRef.where('name', '>=', query).where('name', '<=', query + '\uf8ff');
            }
            
            mapsRef = mapsRef.orderBy(sortBy, 'desc').limit(20);
            
            const snapshot = await mapsRef.get();
            const maps = [];
            
            snapshot.forEach(doc => {
                maps.push({id: doc.id, ...doc.data()});
            });
            
            return maps;
        } catch(error) {
            console.error('Erro ao buscar mapas:', error);
            return [];
        }
    },
    
    async likeMap(mapId) {
        if(!currentUser || !db) {
            alert('Faça login para curtir mapas!');
            return false;
        }
        
        try {
            const likeId = `${currentUser.uid}_${mapId}`;
            const likeRef = db.collection('likes').doc(likeId);
            const likeDoc = await likeRef.get();
            
            if(likeDoc.exists) {
                // Unlike
                await likeRef.delete();
                await db.collection('maps').doc(mapId).update({
                    likes: firebase.firestore.FieldValue.increment(-1)
                });
                return false;
            } else {
                // Like
                await likeRef.set({
                    userId: currentUser.uid,
                    mapId: mapId,
                    timestamp: firebase.firestore.FieldValue.serverTimestamp()
                });
                await db.collection('maps').doc(mapId).update({
                    likes: firebase.firestore.FieldValue.increment(1)
                });
                return true;
            }
        } catch(error) {
            console.error('Erro ao curtir mapa:', error);
            return false;
        }
    },
    
    async downloadMap(mapId) {
        if(!db) return null;
        
        try {
            const mapDoc = await db.collection('maps').doc(mapId).get();
            
            if(!mapDoc.exists) {
                alert('Mapa não encontrado!');
                return null;
            }
            
            // Incrementar contador de downloads
            await db.collection('maps').doc(mapId).update({
                downloads: firebase.firestore.FieldValue.increment(1)
            });
            
            const mapData = mapDoc.data();
            return JSON.parse(mapData.data);
        } catch(error) {
            console.error('Erro ao baixar mapa:', error);
            return null;
        }
    },
    
    async getFeaturedMaps() {
        if(!db) return [];
        
        try {
            const snapshot = await db.collection('maps')
                .where('featured', '==', true)
                .orderBy('likes', 'desc')
                .limit(10)
                .get();
            
            const maps = [];
            snapshot.forEach(doc => {
                maps.push({id: doc.id, ...doc.data()});
            });
            
            return maps;
        } catch(error) {
            console.error('Erro ao buscar mapas em destaque:', error);
            return [];
        }
    },
    
    async rateMap(mapId, rating) {
        if(!currentUser || !db) {
            alert('Faça login para avaliar mapas!');
            return false;
        }
        
        if(rating < 1 || rating > 5) return false;
        
        try {
            const ratingId = `${currentUser.uid}_${mapId}`;
            const ratingRef = db.collection('ratings').doc(ratingId);
            const ratingDoc = await ratingRef.get();
            
            const mapRef = db.collection('maps').doc(mapId);
            const mapDoc = await mapRef.get();
            const mapData = mapDoc.data();
            
            if(ratingDoc.exists) {
                // Atualizar avaliação existente
                const oldRating = ratingDoc.data().rating;
                await ratingRef.update({rating: rating});
                
                const newTotal = (mapData.rating * mapData.ratingCount) - oldRating + rating;
                await mapRef.update({
                    rating: newTotal / mapData.ratingCount
                });
            } else {
                // Nova avaliação
                await ratingRef.set({
                    userId: currentUser.uid,
                    mapId: mapId,
                    rating: rating,
                    timestamp: firebase.firestore.FieldValue.serverTimestamp()
                });
                
                const newTotal = (mapData.rating * mapData.ratingCount) + rating;
                const newCount = mapData.ratingCount + 1;
                await mapRef.update({
                    rating: newTotal / newCount,
                    ratingCount: newCount
                });
            }
            
            return true;
        } catch(error) {
            console.error('Erro ao avaliar mapa:', error);
            return false;
        }
    }
};

// 🛡️ SISTEMA DE CLÃS COM FIREBASE
const guildSystem = {
    async createGuild(guildName, guildTag, guildDescription) {
        if(!currentUser || !db) {
            alert('Faça login para criar um clã!');
            return false;
        }
        
        if(coinsTotal < 5000 || crystalsTotal < 50) {
            alert('Recursos insuficientes! Requer 5000 moedas e 50 cristais.');
            return false;
        }
        
        try {
            const guildId = Date.now().toString();
            const guildDoc = {
                id: guildId,
                name: guildName,
                tag: guildTag,
                description: guildDescription,
                leader: currentUser.uid,
                leaderName: currentUser.displayName,
                members: [currentUser.uid],
                memberCount: 1,
                level: 1,
                xp: 0,
                coins: 0,
                trophies: 0,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                emblem: '🛡️',
                color: '#0ff'
            };
            
            await db.collection('guilds').doc(guildId).set(guildDoc);
            
            // Adicionar usuário ao clã
            await db.collection('users').doc(currentUser.uid).update({
                guildId: guildId
            });
            
            coinsTotal -= 5000;
            crystalsTotal -= 50;
            playerGuild = guildId;
            saveAll();
            
            alert(`Clã ${guildName} criado com sucesso!`);
            return true;
        } catch(error) {
            console.error('Erro ao criar clã:', error);
            alert('Erro ao criar clã!');
            return false;
        }
    },
    
    async joinGuild(guildId) {
        if(!currentUser || !db) {
            alert('Faça login para entrar em um clã!');
            return false;
        }
        
        try {
            const guildRef = db.collection('guilds').doc(guildId);
            const guildDoc = await guildRef.get();
            
            if(!guildDoc.exists) {
                alert('Clã não encontrado!');
                return false;
            }
            
            const guildData = guildDoc.data();
            
            if(guildData.members.length >= 50) {
                alert('Clã está cheio!');
                return false;
            }
            
            await guildRef.update({
                members: firebase.firestore.FieldValue.arrayUnion(currentUser.uid),
                memberCount: firebase.firestore.FieldValue.increment(1)
            });
            
            await db.collection('users').doc(currentUser.uid).update({
                guildId: guildId
            });
            
            playerGuild = guildId;
            saveAll();
            
            alert(`Você entrou no clã ${guildData.name}!`);
            return true;
        } catch(error) {
            console.error('Erro ao entrar no clã:', error);
            alert('Erro ao entrar no clã!');
            return false;
        }
    },
    
    async leaveGuild() {
        if(!currentUser || !db || !playerGuild) return false;
        
        try {
            const guildRef = db.collection('guilds').doc(playerGuild);
            const guildDoc = await guildRef.get();
            const guildData = guildDoc.data();
            
            if(guildData.leader === currentUser.uid) {
                if(guildData.memberCount > 1) {
                    alert('Transfira a liderança antes de sair!');
                    return false;
                } else {
                    // Deletar clã se for o único membro
                    await guildRef.delete();
                }
            } else {
                await guildRef.update({
                    members: firebase.firestore.FieldValue.arrayRemove(currentUser.uid),
                    memberCount: firebase.firestore.FieldValue.increment(-1)
                });
            }
            
            await db.collection('users').doc(currentUser.uid).update({
                guildId: null
            });
            
            playerGuild = null;
            saveAll();
            
            alert('Você saiu do clã!');
            return true;
        } catch(error) {
            console.error('Erro ao sair do clã:', error);
            return false;
        }
    },
    
    async searchGuilds(query) {
        if(!db) return [];
        
        try {
            let guildsRef = db.collection('guilds');
            
            if(query) {
                guildsRef = guildsRef.where('name', '>=', query).where('name', '<=', query + '\uf8ff');
            }
            
            guildsRef = guildsRef.orderBy('trophies', 'desc').limit(20);
            
            const snapshot = await guildsRef.get();
            const guilds = [];
            
            snapshot.forEach(doc => {
                guilds.push({id: doc.id, ...doc.data()});
            });
            
            return guilds;
        } catch(error) {
            console.error('Erro ao buscar clãs:', error);
            return [];
        }
    },
    
    async donateToGuild(amount) {
        if(!currentUser || !db || !playerGuild) return false;
        
        if(coinsTotal < amount) {
            alert('Moedas insuficientes!');
            return false;
        }
        
        try {
            await db.collection('guilds').doc(playerGuild).update({
                coins: firebase.firestore.FieldValue.increment(amount),
                xp: firebase.firestore.FieldValue.increment(Math.floor(amount / 10))
            });
            
            coinsTotal -= amount;
            saveAll();
            
            alert(`Você doou ${amount} moedas para o clã!`);
            return true;
        } catch(error) {
            console.error('Erro ao doar:', error);
            return false;
        }
    },
    
    async getGuildInfo(guildId) {
        if(!db) return null;
        
        try {
            const guildDoc = await db.collection('guilds').doc(guildId).get();
            
            if(!guildDoc.exists) return null;
            
            return {id: guildDoc.id, ...guildDoc.data()};
        } catch(error) {
            console.error('Erro ao buscar informações do clã:', error);
            return null;
        }
    }
};

// ===== UPDATE 14.0: SISTEMAS AVANÇADOS =====

// 🐾 SISTEMA DE PETS COM DESIGNS E MECÂNICAS ÚNICAS
const petSystem = {
    pets: {
        dog: {
            name: '🐕 Cachorro Leal',
            desc: 'Coleta moedas automaticamente',
            color: '#a52a2a',
            size: 20,
            speed: 0.15,
            ability: 'coin_collector',
            cooldown: 60,
            range: 150,
            level: 1,
            cost: 0, // Grátis (inicial)
            animation: 'bounce'
        },
        cat: {
            name: '🐱 Gato Místico',
            desc: 'Revela segredos e itens escondidos',
            color: '#ff8c00',
            size: 18,
            speed: 0.2,
            ability: 'secret_finder',
            cooldown: 300,
            range: 200,
            level: 1,
            cost: 1000,
            animation: 'float'
        },
        bird: {
            name: '🦅 Águia Caçadora',
            desc: 'Ataca inimigos à distância',
            color: '#4169e1',
            size: 22,
            speed: 0.25,
            ability: 'ranged_attack',
            cooldown: 120,
            range: 300,
            level: 1,
            cost: 2000,
            animation: 'circle'
        },
        dragon: {
            name: '🐉 Dragão Bebê',
            desc: 'Dispara bolas de fogo',
            color: '#dc143c',
            size: 30,
            speed: 0.12,
            ability: 'fire_breath',
            cooldown: 180,
            range: 250,
            level: 1,
            cost: 5000,
            animation: 'hover'
        },
        phoenix: {
            name: '🔥 Fênix Imortal',
            desc: 'Revive você uma vez por fase',
            color: '#ff4500',
            size: 25,
            speed: 0.18,
            ability: 'revive',
            cooldown: 0,
            range: 50,
            level: 1,
            cost: 10000,
            animation: 'spiral'
        },
        unicorn: {
            name: '🦄 Unicórnio Curador',
            desc: 'Regenera 1 HP a cada 10 segundos',
            color: '#ff69b4',
            size: 28,
            speed: 0.14,
            ability: 'heal',
            cooldown: 600,
            range: 100,
            level: 1,
            cost: 8000,
            animation: 'sparkle'
        },
        wolf: {
            name: '🐺 Lobo Feroz',
            desc: '+20% de dano permanente',
            color: '#696969',
            size: 24,
            speed: 0.22,
            ability: 'damage_boost',
            cooldown: 0,
            range: 80,
            level: 1,
            cost: 6000,
            animation: 'prowl'
        },
        bear: {
            name: '🐻 Urso Guardião',
            desc: '+2 HP máximo permanente',
            color: '#8b4513',
            size: 35,
            speed: 0.1,
            ability: 'hp_boost',
            cooldown: 0,
            range: 60,
            level: 1,
            cost: 7000,
            animation: 'stomp'
        },
        fox: {
            name: '🦊 Raposa Veloz',
            desc: '+30% de velocidade permanente',
            color: '#ff6347',
            size: 19,
            speed: 0.3,
            ability: 'speed_boost',
            cooldown: 0,
            range: 90,
            level: 1,
            cost: 4000,
            animation: 'dash'
        },
        owl: {
            name: '🦉 Coruja Sábia',
            desc: '+50% de XP ganho',
            color: '#daa520',
            size: 21,
            speed: 0.16,
            ability: 'xp_boost',
            cooldown: 0,
            range: 120,
            level: 1,
            cost: 12000,
            animation: 'glide'
        }
    },
    
    equip: function(petId) {
        if(!ownedPets.includes(petId)) {
            alert('Você não possui este pet!');
            return false;
        }
        activePet = petId;
        petPosition.x = player.x - 40;
        petPosition.y = player.y;
        localStorage.setItem('activePet', petId);
        return true;
    },
    
    buy: function(petId) {
        const pet = this.pets[petId];
        if(!pet) return false;
        
        if(ownedPets.includes(petId)) {
            alert('Você já possui este pet!');
            return false;
        }
        
        if(coinsTotal < pet.cost) {
            alert(`Você precisa de ${pet.cost} moedas!`);
            return false;
        }
        
        coinsTotal -= pet.cost;
        ownedPets.push(petId);
        petLevels[petId] = 1;
        
        localStorage.setItem('ownedPets', JSON.stringify(ownedPets));
        localStorage.setItem('petLevels', JSON.stringify(petLevels));
        saveAll();
        
        alert(`${pet.name} adquirido!`);
        return true;
    },
    
    update: function() {
        if(!activePet || !this.pets[activePet]) return;
        
        const pet = this.pets[activePet];
        const level = petLevels[activePet] || 1;
        
        // Pet segue o jogador com movimento suave
        const targetX = player.x - 40;
        const targetY = player.y;
        petPosition.x += (targetX - petPosition.x) * pet.speed;
        petPosition.y += (targetY - petPosition.y) * pet.speed;
        
        // Cooldown
        if(petCooldown > 0) {
            petCooldown--;
            return;
        }
        
        // Habilidades dos pets
        switch(pet.ability) {
            case 'coin_collector':
                // Coleta moedas próximas
                coins.forEach((coin, index) => {
                    if(!coin.collected) {
                        const dist = Math.hypot(coin.x - petPosition.x, coin.y - petPosition.y);
                        if(dist < pet.range * level) {
                            coin.collected = true;
                            coinsTotal += 1;
                            spawnParticles(coin.x, coin.y, 3, '#ff0');
                            petCooldown = pet.cooldown;
                        }
                    }
                });
                break;
                
            case 'secret_finder':
                // Revela itens escondidos (adiciona brilho)
                items.forEach(item => {
                    const dist = Math.hypot(item.x - petPosition.x, item.y - petPosition.y);
                    if(dist < pet.range) {
                        if(frameCount % 30 === 0) {
                            spawnParticles(item.x, item.y, 2, '#0ff');
                        }
                    }
                });
                break;
                
            case 'ranged_attack':
                // Ataca inimigo mais próximo
                if(enemies.length > 0) {
                    let nearest = null;
                    let minDist = Infinity;
                    
                    enemies.forEach(enemy => {
                        const dist = Math.hypot(enemy.x - petPosition.x, enemy.y - petPosition.y);
                        if(dist < minDist && dist < pet.range) {
                            minDist = dist;
                            nearest = enemy;
                        }
                    });
                    
                    if(nearest) {
                        const angle = Math.atan2(nearest.y - petPosition.y, nearest.x - petPosition.x);
                        bullets.push({
                            x: petPosition.x,
                            y: petPosition.y,
                            w: 8, h: 8,
                            dx: Math.cos(angle) * 8,
                            dy: Math.sin(angle) * 8,
                            fromPlayer: true,
                            life: 60,
                            damage: level
                        });
                        petCooldown = pet.cooldown;
                    }
                }
                break;
                
            case 'fire_breath':
                // Dispara bola de fogo
                if(enemies.length > 0) {
                    const nearest = enemies[0];
                    const angle = Math.atan2(nearest.y - petPosition.y, nearest.x - petPosition.x);
                    bullets.push({
                        x: petPosition.x,
                        y: petPosition.y,
                        w: 15, h: 15,
                        dx: Math.cos(angle) * 6,
                        dy: Math.sin(angle) * 6,
                        fromPlayer: true,
                        life: 90,
                        damage: 2 * level,
                        type: 'fire'
                    });
                    spawnParticles(petPosition.x, petPosition.y, 5, '#f80');
                    petCooldown = pet.cooldown;
                }
                break;
                
            case 'revive':
                // Revive é passivo, verificado em takeDamage()
                break;
                
            case 'heal':
                // Cura jogador
                if(player.life < player.maxLife) {
                    player.life++;
                    addFloatingText(player.x, player.y, '+1 HP', '#0f0');
                    spawnParticles(player.x, player.y, 10, '#0f0');
                    petCooldown = pet.cooldown;
                }
                break;
                
            case 'damage_boost':
            case 'hp_boost':
            case 'speed_boost':
            case 'xp_boost':
                // Bônus passivos, sempre ativos
                break;
        }
    },
    
    render: function(ctx) {
        if(!activePet || !this.pets[activePet]) return;
        
        const pet = this.pets[activePet];
        const level = petLevels[activePet] || 1;
        
        ctx.save();
        
        // Animações únicas por pet
        let offsetX = 0, offsetY = 0;
        const time = frameCount / 30;
        
        switch(pet.animation) {
            case 'bounce':
                offsetY = Math.sin(time * 3) * 5;
                break;
            case 'float':
                offsetY = Math.sin(time * 2) * 8;
                offsetX = Math.cos(time * 2) * 3;
                break;
            case 'circle':
                offsetX = Math.cos(time * 4) * 10;
                offsetY = Math.sin(time * 4) * 10;
                break;
            case 'hover':
                offsetY = Math.sin(time * 1.5) * 6;
                break;
            case 'spiral':
                offsetX = Math.cos(time * 5) * 8;
                offsetY = Math.sin(time * 5) * 8 + Math.sin(time * 2) * 5;
                break;
            case 'sparkle':
                if(frameCount % 10 === 0) {
                    spawnParticles(petPosition.x + offsetX, petPosition.y + offsetY, 1, pet.color);
                }
                offsetY = Math.sin(time * 2.5) * 7;
                break;
            case 'prowl':
                offsetX = Math.sin(time * 6) * 4;
                break;
            case 'stomp':
                if(Math.floor(time * 2) % 2 === 0) {
                    offsetY = -2;
                }
                break;
            case 'dash':
                offsetX = Math.sin(time * 8) * 6;
                offsetY = Math.sin(time * 4) * 3;
                break;
            case 'glide':
                offsetY = Math.sin(time * 1.8) * 10;
                offsetX = Math.cos(time * 0.9) * 5;
                break;
        }
        
        const x = petPosition.x + offsetX;
        const y = petPosition.y + offsetY;
        
        // Sombra
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.ellipse(x, y + pet.size, pet.size * 0.6, pet.size * 0.3, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Corpo do pet (círculo colorido)
        ctx.fillStyle = pet.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = pet.color;
        ctx.beginPath();
        ctx.arc(x, y, pet.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        
        // Emoji do pet
        ctx.font = `${pet.size * 1.5}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pet.name.split(' ')[0], x, y);
        
        // Indicador de nível
        if(level > 1) {
            ctx.font = 'bold 10px Arial';
            ctx.fillStyle = '#ff0';
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 2;
            ctx.strokeText(`Lv.${level}`, x, y - pet.size - 5);
            ctx.fillText(`Lv.${level}`, x, y - pet.size - 5);
        }
        
        // Indicador de cooldown
        if(petCooldown > 0) {
            const cooldownPercent = petCooldown / pet.cooldown;
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(x, y, pet.size + 5, -Math.PI/2, -Math.PI/2 + (Math.PI * 2 * (1 - cooldownPercent)));
            ctx.stroke();
        }
        
        ctx.restore();
    },
    
    getActiveBonus: function(type) {
        if(!activePet || !this.pets[activePet]) return 0;
        
        const pet = this.pets[activePet];
        const level = petLevels[activePet] || 1;
        
        switch(pet.ability) {
            case 'damage_boost':
                return type === 'damage' ? 0.2 * level : 0;
            case 'hp_boost':
                return type === 'hp' ? 2 * level : 0;
            case 'speed_boost':
                return type === 'speed' ? 0.3 * level : 0;
            case 'xp_boost':
                return type === 'xp' ? 0.5 * level : 0;
            default:
                return 0;
        }
    }
};

// ⚡ SISTEMA DE POWER-UPS TEMPORÁRIOS
const powerUpTypes = {
    invincibility: {name: '⭐ Invencibilidade', duration: 300, color: '#ff0', icon: '⭐'},
    magnetism: {name: '🧲 Magnetismo', duration: 600, color: '#08f', icon: '🧲'},
    ghost_mode: {name: '👻 Modo Fantasma', duration: 300, color: '#808', icon: '👻'},
    super_speed: {name: '⚡ Super Velocidade', duration: 400, color: '#ff0', icon: '⚡'},
    flight: {name: '🦅 Voo', duration: 500, color: '#0af', icon: '🦅'},
    laser_eyes: {name: '👁️ Olhos Laser', duration: 400, color: '#f00', icon: '👁️'},
    poison_touch: {name: '☠️ Toque Venenoso', duration: 450, color: '#0f0', icon: '☠️'},
    ice_touch: {name: '❄️ Toque Congelante', duration: 450, color: '#0ff', icon: '❄️'},
    fire_aura: {name: '🔥 Aura de Fogo', duration: 500, color: '#f80', icon: '🔥'},
    lightning_chain: {name: '⚡ Corrente Elétrica', duration: 400, color: '#ff0', icon: '⚡'},
    gravity_control: {name: '🌀 Controle Gravidade', duration: 350, color: '#a0f', icon: '🌀'},
    time_stop: {name: '⏰ Parar Tempo', duration: 180, color: '#08f', icon: '⏰'},
    clone_army: {name: '👥 Exército Clones', duration: 600, color: '#0ff', icon: '👥'},
    berserker: {name: '😡 Berserker', duration: 300, color: '#f00', icon: '😡'},
    reflect_shield: {name: '🛡️ Escudo Refletor', duration: 400, color: '#0af', icon: '🛡️'},
    mega_size: {name: '🍄 Mega Tamanho', duration: 600, color: '#f00', icon: '🍄'},
    mini_size: {name: '🍄 Mini Tamanho', duration: 600, color: '#08f', icon: '🍄'},
    speed_boost: {name: '⚡ Super Velocidade', duration: 300, color: '#0ff', icon: '⚡'},
    slow_motion: {name: '⏱️ Câmera Lenta', duration: 300, color: '#a0f', icon: '⏱️'},
    double_damage: {name: '💥 Dano Duplo', duration: 300, color: '#f80', icon: '💥'},
    triple_jump: {name: '🦘 Pulo Triplo', duration: 300, color: '#0f0', icon: '🦘'},
    magnet: {name: '🧲 Ímã', duration: 300, color: '#ff0', icon: '🧲'},
    shield: {name: '🛡️ Escudo', duration: 300, color: '#08f', icon: '🛡️'},
    ghost: {name: '👻 Fantasma', duration: 300, color: '#aaa', icon: '👻'}
};

function applyPowerUp(type) {
    if(!powerUpTypes[type]) return;
    
    // Verifica se já tem este power-up ativo
    const existing = activePowerUps.find(p => p.type === type);
    if(existing) {
        existing.timer = powerUpTypes[type].duration; // Renova duração
        return;
    }
    
    activePowerUps.push({
        type: type,
        timer: powerUpTypes[type].duration,
        applied: false
    });
    
    addFloatingText(player.x, player.y, powerUpTypes[type].name, powerUpTypes[type].color);
    spawnParticles(player.x, player.y, 15, powerUpTypes[type].color);
}

function updatePowerUps() {
    activePowerUps.forEach((powerUp, index) => {
        powerUp.timer--;
        
        const type = powerUp.type;
        
        // Aplicar efeitos contínuos
        switch(type) {
            case 'invincibility':
                player.invincible = true;
                if(frameCount % 5 === 0) spawnParticles(player.x, player.y, 1, '#ff0');
                break;
                
            case 'mega_size':
                if(!powerUp.applied) {
                    player.w = 60;
                    player.h = 60;
                    powerUp.applied = true;
                }
                break;
                
            case 'mini_size':
                if(!powerUp.applied) {
                    player.w = 15;
                    player.h = 15;
                    powerUp.applied = true;
                }
                break;
                
            case 'speed_boost':
                player.speedBoost = Math.max(player.speedBoost, 10);
                if(frameCount % 3 === 0) spawnParticles(player.x, player.y, 1, '#0ff');
                break;
                
            case 'slow_motion':
                // Aplicado globalmente
                break;
                
            case 'double_damage':
                player.bulletDmg = 2;
                break;
                
            case 'triple_jump':
                player.maxJumps = 3;
                break;
                
            case 'magnet':
                // Atrai moedas
                coins.forEach(coin => {
                    if(!coin.collected) {
                        const dist = Math.hypot(coin.x - player.x, coin.y - player.y);
                        if(dist < 250) {
                            coin.x += (player.x - coin.x) * 0.15;
                            coin.y += (player.y - coin.y) * 0.15;
                        }
                    }
                });
                break;
                
            case 'shield':
                player.hasShield = true;
                break;
                
            case 'ghost':
                // Atravessa paredes
                if(frameCount % 4 === 0) spawnParticles(player.x, player.y, 1, '#aaa');
                break;
        }
        
        // Remover quando acabar
        if(powerUp.timer <= 0) {
            switch(type) {
                case 'invincibility':
                    player.invincible = false;
                    break;
                case 'mega_size':
                case 'mini_size':
                    player.w = 30;
                    player.h = 30;
                    break;
                case 'double_damage':
                    player.bulletDmg = 1;
                    break;
                case 'triple_jump':
                    player.maxJumps = 2;
                    break;
                case 'shield':
                    player.hasShield = false;
                    break;
            }
            activePowerUps.splice(index, 1);
            addFloatingText(player.x, player.y, 'Power-up acabou!', '#888');
        }
    });
}

function renderPowerUps(ctx) {
    if(activePowerUps.length === 0) return;
    
    ctx.save();
    ctx.font = 'bold 14px Arial';
    
    activePowerUps.forEach((powerUp, index) => {
        const type = powerUpTypes[powerUp.type];
        const x = 20;
        const y = 150 + (index * 35);
        const width = 200;
        const height = 30;
        
        // Fundo
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.fillRect(x, y, width, height);
        
        // Borda
        ctx.strokeStyle = type.color;
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, width, height);
        
        // Barra de tempo
        const timePercent = powerUp.timer / type.duration;
        ctx.fillStyle = type.color;
        ctx.globalAlpha = 0.5;
        ctx.fillRect(x, y, width * timePercent, height);
        ctx.globalAlpha = 1;
        
        // Ícone e nome
        ctx.fillStyle = '#fff';
        ctx.textAlign = 'left';
        ctx.fillText(`${type.icon} ${type.name}`, x + 5, y + 20);
        
        // Tempo restante
        ctx.textAlign = 'right';
        ctx.fillText(`${Math.ceil(powerUp.timer / 60)}s`, x + width - 5, y + 20);
    });
    
    ctx.restore();
}

// 🎯 SISTEMA DE COMBOS MELHORADO
const comboSystem = {
    add: function(amount = 1) {
        comboCount += amount;
        comboTimer = 180; // 3 segundos
        
        if(comboCount > maxComboReached) {
            maxComboReached = comboCount;
            localStorage.setItem('maxComboReached', maxComboReached);
        }
        
        // Calcular multiplicador
        if(comboCount >= 100) comboMultiplier = 5;
        else if(comboCount >= 50) comboMultiplier = 4;
        else if(comboCount >= 25) comboMultiplier = 3;
        else if(comboCount >= 10) comboMultiplier = 2;
        else comboMultiplier = 1;
        
        // Efeitos especiais por milestone
        if(comboCount === 10) {
            addFloatingText(player.x, player.y, 'COMBO x10!', '#ff0');
            screenShake = 5;
        }
        if(comboCount === 25) {
            addFloatingText(player.x, player.y, 'COMBO x25!', '#f80');
            screenShake = 8;
        }
        if(comboCount === 50) {
            addFloatingText(player.x, player.y, 'COMBO x50!', '#f00');
            screenShake = 10;
            spawnParticles(player.x, player.y, 20, '#f00');
        }
        if(comboCount === 100) {
            addFloatingText(player.x, player.y, 'COMBO x100!!!', '#f0f');
            screenShake = 15;
            spawnParticles(player.x, player.y, 50, '#f0f');
        }
    },
    
    update: function() {
        if(comboTimer > 0) {
            comboTimer--;
        } else if(comboCount > 0) {
            comboCount = 0;
            comboMultiplier = 1;
            addFloatingText(player.x, player.y, 'Combo perdido!', '#888');
        }
    },
    
    render: function(ctx) {
        if(comboCount === 0) return;
        
        ctx.save();
        
        // Posição central superior
        const x = canvas.width / 2;
        const y = 120;
        
        // Cor baseada no multiplicador
        const colors = {
            1: '#fff',
            2: '#ff0',
            3: '#f80',
            4: '#f00',
            5: '#f0f'
        };
        const color = colors[comboMultiplier] || '#fff';
        
        // Texto do combo com efeito
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Sombra
        ctx.shadowBlur = 20;
        ctx.shadowColor = color;
        
        // Contorno
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 6;
        ctx.strokeText(`${comboCount} COMBO!`, x, y);
        
        // Preenchimento
        ctx.fillStyle = color;
        ctx.fillText(`${comboCount} COMBO!`, x, y);
        
        // Multiplicador
        if(comboMultiplier > 1) {
            ctx.font = 'bold 28px Arial';
            ctx.strokeText(`x${comboMultiplier} MULTIPLICADOR`, x, y + 35);
            ctx.fillText(`x${comboMultiplier} MULTIPLICADOR`, x, y + 35);
        }
        
        // Barra de tempo
        const barWidth = 300;
        const barHeight = 8;
        const barX = x - barWidth / 2;
        const barY = y + 60;
        
        ctx.shadowBlur = 0;
        
        // Fundo da barra
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillRect(barX, barY, barWidth, barHeight);
        
        // Barra de progresso
        const timePercent = comboTimer / 180;
        ctx.fillStyle = color;
        ctx.fillRect(barX, barY, barWidth * timePercent, barHeight);
        
        // Borda
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.strokeRect(barX, barY, barWidth, barHeight);
        
        ctx.restore();
    }
};

// Integrar ganho de XP no jogo
function onEnemyKilled(enemy) {
    progressionSystem.addXP(10);
    
    // Drop de materiais (10% chance)
    if(Math.random() < 0.1) {
        const materials = ['wood', 'stone', 'iron', 'copper'];
        const material = materials[Math.floor(Math.random() * materials.length)];
        craftingSystem.addMaterial(material, 1);
        addFloatingText(enemy.x, enemy.y, `+1 ${material}`, "#8b4513");
    }
    
    // Drop de fragmentos (5% chance)
    if(Math.random() < 0.05) {
        const charKeys = Object.keys(characters);
        const charId = charKeys[Math.floor(Math.random() * charKeys.length)];
        fusionSystem.addFragment(charId, 1);
    }
    
    // Drop de cristais de bosses épicos
    if(enemy.isBoss && Math.random() < 0.3) {
        crystalSystem.earn(5, "Boss derrotado");
    }
}

// Adicionar XP por ações
function addXPForAction(action) {
    const xpValues = {
        'kill': 10,
        'miniboss': 50,
        'boss': 200,
        'phase': 100,
        'world': 500,
        'coin': 1
    };
    if(xpValues[action]) {
        progressionSystem.addXP(xpValues[action]);
    }
}

// ===== NOVAS FUNÇÕES DE UI =====
function showAchievements() {
    let html = '<div style="position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); background:rgba(0,0,0,0.95); padding:30px; border-radius:15px; border:2px solid #0ff; max-width:600px; max-height:80vh; overflow-y:auto; z-index:200; box-shadow: 0 0 30px rgba(0,255,255,0.5);">';
    html += '<h2 style="color:#0ff; text-align:center; margin-top:0; text-shadow: 0 0 10px #0ff;">🏅 CONQUISTAS</h2>';
    html += '<div style="display:grid; grid-template-columns: repeat(2, 1fr); gap:10px;">';
    
    for(let key in ACHIEVEMENTS) {
        let ach = ACHIEVEMENTS[key];
        let unlocked = achievements[key] || false;
        let style = unlocked ? 'background:rgba(0,255,0,0.2); border:2px solid #0f0;' : 'background:rgba(100,100,100,0.2); border:2px solid #555; opacity:0.5;';
        html += `<div style="${style} padding:10px; border-radius:8px; text-align:center;">`;
        html += `<div style="font-size:32px; margin-bottom:5px;">${ach.icon}</div>`;
        html += `<div style="font-weight:bold; font-size:13px; color:${unlocked?'#0f0':'#888'};">${ach.name}</div>`;
        html += `<div style="font-size:10px; color:#aaa;">${ach.desc}</div>`;
        html += '</div>';
    }
    
    html += '</div>';
    html += '<button onclick="this.parentElement.remove()" style="width:100%; margin-top:20px; padding:12px; background:#0ff; color:#000; font-weight:bold; border:none; border-radius:8px; cursor:pointer;">FECHAR</button>';
    html += '</div>';
    
    document.body.insertAdjacentHTML('beforeend', html);
}

function showStats() {
    let html = '<div style="position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); background:rgba(0,0,0,0.95); padding:30px; border-radius:15px; border:2px solid #fa0; max-width:500px; z-index:200; box-shadow: 0 0 30px rgba(255,170,0,0.5);">';
    html += '<h2 style="color:#fa0; text-align:center; margin-top:0; text-shadow: 0 0 10px #fa0;">📊 ESTATÍSTICAS</h2>';
    html += '<div style="display:grid; grid-template-columns: 1fr 1fr; gap:15px; margin:20px 0;">';
    
    let stats = [
        {label: 'Mundo Máximo', value: Math.floor(maxPhaseReached/10)+1, icon: '🌍'},
        {label: 'Fase Máxima', value: maxPhaseReached, icon: '🎯'},
        {label: 'Moedas Total', value: coinsTotal, icon: '💰'},
        {label: 'Kills Total', value: totalKills, icon: '⚔️'},
        {label: 'Wall Jumps', value: totalWallJumps, icon: '🧗'},
        {label: 'Teleports', value: totalTeleports, icon: '✨'},
        {label: 'Baús Achados', value: totalChestsFound, icon: '📦'},
        {label: 'Nível Player', value: playerLevel, icon: '⭐'},
        {label: 'XP Total', value: playerXP, icon: '💫'},
        {label: 'NG+ Count', value: ngPlusCount, icon: '♾️'},
        {label: 'Rank Infinito', value: rankInfinito, icon: '👑'},
        {label: 'Max Combo', value: maxKillStreak, icon: '🔥'}
    ];
    
    stats.forEach(s => {
        html += `<div style="background:rgba(255,170,0,0.1); padding:12px; border-radius:8px; border:1px solid rgba(255,170,0,0.3); text-align:center;">`;
        html += `<div style="font-size:24px; margin-bottom:5px;">${s.icon}</div>`;
        html += `<div style="font-size:18px; font-weight:bold; color:#fa0;">${s.value}</div>`;
        html += `<div style="font-size:11px; color:#aaa;">${s.label}</div>`;
        html += '</div>';
    });
    
    html += '</div>';
    html += '<button onclick="this.parentElement.remove()" style="width:100%; padding:12px; background:#fa0; color:#000; font-weight:bold; border:none; border-radius:8px; cursor:pointer;">FECHAR</button>';
    html += '</div>';
    
    document.body.insertAdjacentHTML('beforeend', html);
}

// ===== SISTEMA DE CONQUISTAS =====
function unlockAchievement(key) {
    if(achievements[key]) return; // Já desbloqueada
    
    achievements[key] = true;
    localStorage.setItem('achievements', JSON.stringify(achievements));
    
    let ach = ACHIEVEMENTS[key];
    if(!ach) return;
    
    // Notificação visual
    let notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed; top: 20px; right: 20px; z-index: 300;
        background: linear-gradient(135deg, rgba(0,255,0,0.95), rgba(0,200,0,0.95));
        color: white; padding: 20px; border-radius: 12px;
        border: 3px solid #0f0; box-shadow: 0 0 30px rgba(0,255,0,0.6);
        font-weight: bold; min-width: 250px; text-align: center;
        animation: slideIn 0.5s ease, pulse 2s ease infinite;
    `;
    notif.innerHTML = `
        <div style="font-size: 48px; margin-bottom: 10px;">${ach.icon}</div>
        <div style="font-size: 18px; margin-bottom: 5px;">🏆 CONQUISTA DESBLOQUEADA!</div>
        <div style="font-size: 16px; color: #fff;">${ach.name}</div>
        <div style="font-size: 12px; color: #dfd; margin-top: 5px;">${ach.desc}</div>
    `;
    
    document.body.appendChild(notif);
    
    // Vibração e som
    if(navigator.vibrate) navigator.vibrate([100, 50, 100, 50, 200]);
    
    // Remove após 5 segundos
    setTimeout(() => {
        notif.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => notif.remove(), 500);
    }, 5000);
}

// Verificar conquistas automaticamente
function checkAchievements() {
    // Kills
    if(totalKills >= 1 && !achievements.first_kill) unlockAchievement('first_kill');
    if(totalKills >= 100 && !achievements.kill_100) unlockAchievement('kill_100');
    if(totalKills >= 500 && !achievements.kill_500) unlockAchievement('kill_500');
    
    // Combo
    if(player.combo >= 5 && !achievements.combo_5) unlockAchievement('combo_5');
    if(player.combo >= 10 && !achievements.combo_10) unlockAchievement('combo_10');
    if(player.combo >= 20 && !achievements.combo_20) unlockAchievement('combo_20');
    
    // Mundos
    let world = Math.floor(currentPhase / 10) + 1;
    if(world >= 5 && !achievements.reach_world5) unlockAchievement('reach_world5');
    if(world >= 10 && !achievements.reach_world10) unlockAchievement('reach_world10');
    if(world >= 20 && !achievements.reach_world20) unlockAchievement('reach_world20');
    if(world >= 30 && !achievements.reach_world30) unlockAchievement('reach_world30');
    
    // Moedas
    if(coinsTotal >= 1000 && !achievements.collect_1000) unlockAchievement('collect_1000');
    if(coinsTotal >= 10000 && !achievements.collect_10000) unlockAchievement('collect_10000');
    
    // Wall Jumps
    if(totalWallJumps >= 10 && !achievements.wall_jump_10) unlockAchievement('wall_jump_10');
    
    // Teleports
    if(totalTeleports >= 100 && !achievements.teleport_100) unlockAchievement('teleport_100');
    
    // Survival
    if(survivalMode && survivalTimer >= 3600 && !achievements.survive_60s) unlockAchievement('survive_60s');
    if(survivalMode && survivalTimer >= 10800 && !achievements.survive_180s) unlockAchievement('survive_180s');
    
    // Level
    if(playerLevel >= 50 && !achievements.max_level) unlockAchievement('max_level');
    
    // Baús
    if(totalChestsFound >= 10 && !achievements.treasure_hunter) unlockAchievement('treasure_hunter');
    
    // Kill Streak
    if(killStreak >= 10 && !achievements.streak_10) unlockAchievement('streak_10');
}

function openColorScreen(o) { previousScreen=o; document.getElementById(o).classList.add("hidden"); document.getElementById("colorScreen").classList.remove("hidden"); }
function returnFromColor() { document.getElementById("colorScreen").classList.add("hidden"); document.getElementById(previousScreen).classList.remove("hidden"); }

// --- CORES ---
const colorContainer = document.getElementById("colorButtons");
const colors = [
    {n:"Amarelo", c:"#FFFF00"}, {n:"Azul", c:"#0000FF"}, {n:"Verde", c:"#008000"}, {n:"Vermelho", c:"#FF0000"},
    {n:"Preto", c:"#000000"}, {n:"Branco", c:"#FFFFFF"}, {n:"Laranja", c:"#FFA500"}, {n:"Roxo", c:"#800080"},
    {n:"Rosa", c:"#FFC0CB"}, {n:"Marrom", c:"#A52A2A"}, {n:"Cinza", c:"#808080"}, {n:"Bege", c:"#F5F5DC"},
    {n:"Dourado", c:"#FFD700"}, {n:"Prata", c:"#C0C0C0"}, {n:"Violeta", c:"#EE82EE"}, {n:"Magenta", c:"#FF00FF"},
    {n:"Ciano", c:"#00FFFF"}, {n:"Turquesa", c:"#40E0D0"}, {n:"Coral", c:"#FF7F50"}, {n:"Bordô", c:"#800020"},
    {n:"Carmim", c:"#960018"}, {n:"Esmeralda", c:"#50C878"}, {n:"Ametista", c:"#9966CC"}, {n:"Âmbar", c:"#FFBF00"},
    {n:"Anil", c:"#4B0082"}, {n:"Ocre", c:"#CC7722"}, {n:"Salmão", c:"#FA8072"}, {n:"Cereja", c:"#DE3163"},
    {n:"Chocolate", c:"#D2691E"}, {n:"Caramelo", c:"#DAA520"}, {n:"Cobre", c:"#B87333"}, {n:"Jade", c:"#00A86B"},
    {n:"Lavanda", c:"#E6E6FA"}, {n:"Lilás", c:"#C8A2C8"}, {n:"Pêssego", c:"#FFDAB9"}, {n:"Sépia", c:"#704214"},
    {n:"Terracota", c:"#E2725B"}, {n:"Vinho", c:"#722F37"}, {n:"Abóbora", c:"#FF7518"}, {n:"Açafrão", c:"#F4C430"},
    {n:"Ameixa", c:"#8E4585"}, {n:"Amêndoa", c:"#EFDECD"}, {n:"Bronze", c:"#CD7F32"}, {n:"Cáqui", c:"#F0E68C"},
    {n:"Damasco", c:"#FBCEB1"}, {n:"Escarlate", c:"#FF2400"}, {n:"Fúcsia", c:"#FF00FF"}, {n:"Gelo", c:"#F0F8FF"},
    {n:"Índigo", c:"#4B0082"}, {n:"Mostarda", c:"#FFDB58"}, {n:"Oliva", c:"#808000"}, {n:"Púrpura", c:"#800080"},
    {n:"Rubro", c:"#E0115F"}, {n:"Uva", c:"#6F2DA8"}, {n:"Água-Marinha", c:"#7FFFD4"}, {n:"Chartreuse", c:"#7FFF00"},
    {n:"Cornflower Blue", c:"#6495ED"}, {n:"Aquamarine", c:"#7FFFD4"}, {n:"Lima", c:"#00FF00"}, {n:"Azul Real", c:"#4169E1"}
];
// Procedural: adicionar 1000 cores extras
for(let i=0;i<1000;i++){
    let hue = Math.floor((i*137.5) % 360);
    colors.push({n:"Auto"+(i+1), c:`hsl(${hue}, 80%, 50%)`});
}
colors.forEach(c => {
    let btn = document.createElement("button"); btn.className = "color-btn"; btn.style.backgroundColor = c.c; btn.title = c.n; 
    btn.onclick = () => { playerColor = c.c; skills.rainbow = false; saveAll(); btn.style.borderColor = "white"; setTimeout(()=>btn.style.borderColor="#555", 200); };
    colorContainer.appendChild(btn);
});
let infiniteMode = false;

// --- CHARACTER SELECT & DAILY MODE ---
function openCharacterSelect() {
    let grid = document.getElementById("charGrid"); grid.innerHTML = "";
    
    // Sort: Unlocked first, then by Rarity (Legendary > Epic > Rare > Common), then Name
    const rarityVal = { "legendary": 4, "epic": 3, "rare": 2, "common": 1 };
    
    let keys = Object.keys(characters).sort((a,b) => {
        let ca = characters[a], cb = characters[b];
        if(ca.unlocked !== cb.unlocked) return ca.unlocked ? -1 : 1;
        let ra = rarityVal[ca.rarity] || 0;
        let rb = rarityVal[cb.rarity] || 0;
        if(ra !== rb) return rb - ra; // Higher rarity first
        return ca.name.localeCompare(cb.name);
    });
    
    if(charFilter === 'unlocked') keys = keys.filter(k => characters[k].unlocked);
    if(charFilter === 'locked') keys = keys.filter(k => !characters[k].unlocked);
    if(charFilter === 'common' || charFilter === 'rare' || charFilter === 'epic' || charFilter === 'legendary') {
        keys = keys.filter(k => (characters[k].rarity||'common') === charFilter);
    }

    for(let k of keys) {
        let c = characters[k];
        let card = document.createElement("div");
        card.className = `char-card rarity-${c.rarity || 'common'}`;
        if(selectedCharacter === k) card.classList.add("selected");
        if(!c.unlocked) card.classList.add("locked");
        
        // Portrait
        let portrait = document.createElement("div");
        portrait.className = "char-portrait";
        portrait.style.color = c.color;
        portrait.style.borderColor = c.color;
        portrait.innerHTML = c.name.substring(0,2);
        
        // Name & Rarity
        let name = document.createElement("div");
        name.className = "char-name";
        name.style.color = c.color;
        name.innerText = c.name;

        let rarityLabel = document.createElement("div");
        rarityLabel.innerText = (c.rarity || "COMMON").toUpperCase();
        rarityLabel.style.fontSize = "10px";
        rarityLabel.style.fontWeight = "bold";
        rarityLabel.style.marginBottom = "5px";
        rarityLabel.style.color = c.rarity === 'legendary' ? '#fa0' : (c.rarity === 'epic' ? '#a0f' : (c.rarity === 'rare' ? '#0af' : '#aaa'));
        
        // Stats
        let stats = document.createElement("div");
        stats.className = "char-stats";
        
        const createStat = (label, val, max) => {
            let row = document.createElement("div"); row.className = "stat-row";
            let lbl = document.createElement("div"); lbl.className = "stat-label"; lbl.innerText = label;
            let bar = document.createElement("div"); bar.className = "stat-bar";
            let fill = document.createElement("div"); fill.className = "stat-fill"; 
            fill.style.width = Math.min(100, (val/max*100)) + "%"; fill.style.backgroundColor = c.color;
            bar.appendChild(fill); row.appendChild(lbl); row.appendChild(bar);
            return row;
        };
        
        stats.appendChild(createStat("HP", c.hp, 10));
        stats.appendChild(createStat("SPD", c.speed, 2));
        stats.appendChild(createStat("JMP", c.jump, 3));
        
        card.appendChild(portrait);
        card.appendChild(name);
        card.appendChild(rarityLabel);
        card.appendChild(stats);
        
        // Adicionar evento de click no card para mostrar descrição e lore
        card.addEventListener('click', (e) => {
            // Se clicou em um botão, não mostrar modal
            if(e.target.tagName === 'BUTTON') return;
            showCharacterInfo(k);
        });

        // Action / Status
        if(!c.unlocked) {
            let price = document.createElement("div");
            price.className = "char-price";
            let condText = typeof c.cond === 'number' ? `LVL ${c.cond}` : (c.cond || "");
            price.innerHTML = c.price ? `$${c.price}` : condText;
            card.appendChild(price);
            
            card.onclick = () => {
                if(c.price && coinsTotal >= c.price) {
                    if(confirm(`Comprar ${c.name} por $${c.price}?`)) {
                        coinsTotal -= c.price; c.unlocked = true; saveAll(); openCharacterSelect();
                    }
                } else if(typeof c.cond === 'number' && maxPhaseReached >= c.cond) {
                    c.unlocked = true; saveAll(); openCharacterSelect(); alert("Desbloqueado!");
                } else {
                    let reqText = c.price ? "$"+c.price : (typeof c.cond === 'number' ? "Nível "+c.cond : (c.cond || "Bloqueado"));
                    alert(`Requer: ${reqText}`);
                }
            };
        } else {
            if(selectedCharacter === k) {
                let badge = document.createElement("div");
                badge.className = "char-badge";
                badge.style.background = "#0f0"; badge.style.color = "#000";
                badge.innerText = "SELECTED";
                card.appendChild(badge);
            } else {
                // Add Select Button
                let btn = document.createElement("button");
                btn.innerText = "SELECIONAR";
                btn.style.width = "100%";
                btn.style.marginTop = "auto";
                btn.style.padding = "4px";
                btn.style.fontSize = "10px";
                btn.style.background = "#333";
                btn.style.border = "1px solid #555";
                btn.style.color = "white";
                btn.onclick = (e) => {
                    e.stopPropagation();
                    selectedCharacter = k;
                    saveAll();
                    openCharacterSelect(); 
                    setTimeout(() => toggleScreen('characterSelectScreen', 'menuScreen'), 200);
                };
                card.appendChild(btn);
            }
        }
        
        grid.appendChild(card);
    }
    toggleScreen('menuScreen', 'characterSelectScreen');
}

// Função para mostrar informações detalhadas do personagem
function showCharacterInfo(charKey) {
    const char = characters[charKey];
    const lore = characterLore[charKey] || { ability: "Desconhecido", lore: "Sem história disponível." };
    
    // Atualizar conteúdo do modal
    document.getElementById('modalCharName').textContent = char.name.toUpperCase();
    document.getElementById('modalCharName').style.color = char.color;
    
    const portrait = document.getElementById('modalCharPortrait');
    portrait.textContent = char.name.substring(0, 2).toUpperCase();
    portrait.style.color = char.color;
    portrait.style.borderColor = char.color;
    
    const rarityColors = { legendary: '#fa0', epic: '#a0f', rare: '#0af', common: '#aaa' };
    const rarityEl = document.getElementById('modalCharRarity');
    rarityEl.textContent = (char.rarity || 'common').toUpperCase();
    rarityEl.style.color = rarityColors[char.rarity || 'common'];
    
    document.getElementById('modalCharStats').textContent = `HP: ${char.hp} | SPD: ${char.speed.toFixed(1)} | JMP: ${char.jump}`;
    document.getElementById('modalCharAbility').textContent = lore.ability;
    document.getElementById('modalCharLore').textContent = lore.lore;
    
    // Mostrar modal
    document.getElementById('characterInfoModal').classList.remove('hidden');
}

function closeCharacterInfo() {
    document.getElementById('characterInfoModal').classList.add('hidden');
}

// --- SHOP SYSTEM ---
function openShop() {
    renderShop();
    toggleScreen('menuScreen', 'shopScreen');
}

function setCharFilter(f) {
    charFilter = f;
    let btns = document.querySelectorAll('#charToolbar .shop-cat-btn');
    btns.forEach(b => {
        let v = b.dataset.val;
        let match = v === f;
        if(match) b.classList.add('active'); else b.classList.remove('active');
    });
    openCharacterSelect();
}

function filterShop(cat) {
    shopCategory = cat;
    shopPage = 1;
    // Update button styles
    let btns = document.querySelectorAll('#shopCategories .shop-cat-btn');
    btns.forEach(b => {
        if(b.innerText.toLowerCase().includes(cat === 'all' ? 'tudo' : cat)) b.classList.add('active');
        else if(cat === 'item' && b.innerText.toLowerCase().includes('itens')) b.classList.add('active'); // Fix for plural
        else b.classList.remove('active');
    });
    renderShop();
}

function renderShop() {
    let grid = document.getElementById("shopGrid");
    if(!grid) return;
    grid.innerHTML = "";
    let coinEl = document.getElementById("shopCoins");
    if(coinEl) coinEl.innerText = coinsTotal;

    let items = shopItems;
    if(shopCategory !== 'all') {
        items = items.filter(i => i.type === shopCategory);
    }
    let totalPages = Math.max(1, Math.ceil(items.length / shopPerPage));
    if(shopPage > totalPages) shopPage = totalPages;
    if(shopPage < 1) shopPage = 1;
    let pageInfo = document.getElementById("shopPageInfo");
    if(pageInfo) pageInfo.innerText = "Página " + shopPage + "/" + totalPages;
    let start = (shopPage - 1) * shopPerPage;
    let pageItems = items.slice(start, start + shopPerPage);
    pageItems.forEach(item => {
        let el = document.createElement("div");
        el.className = "shop-item";
        let bought = skills[item.id] === true;
        if(bought) el.classList.add("purchased");
        if(item.type === 'cosmetic' && skills[item.id]) el.classList.add("purchased"); // Cosmetic check

        let icon = document.createElement("div");
        icon.className = "shop-icon";
        icon.innerText = item.icon;

        let name = document.createElement("div");
        name.className = "shop-name";
        name.innerText = item.name;
        
        let desc = document.createElement("div");
        desc.style.fontSize = "10px";
        desc.style.color = "#aaa";
        desc.style.textAlign = "center";
        desc.innerText = item.desc;

        let price = document.createElement("div");
        price.className = "shop-price";
        price.innerText = bought ? "COMPRADO" : `$${item.price}`;
        if(bought) price.style.color = "#0f0";

        el.appendChild(icon);
        el.appendChild(name);
        el.appendChild(desc);
        el.appendChild(price);

        el.onclick = () => buyShopItem(item);
        
        grid.appendChild(el);
    });
}

function buyShopItem(item) {
    if(skills[item.id]) {
        alert("Você já possui este item!");
        return;
    }
    if(coinsTotal >= item.price) {
        if(confirm(`Comprar ${item.name} por $${item.price}?`)) {
            coinsTotal -= item.price;
            skills[item.id] = true;
            saveAll();
            renderShop();
            alert(`${item.name} adquirido!`);
            if(item.id === 'boostJump') { player.maxJumps = Math.max(player.maxJumps, skills.tripleJump ? 3 : 2); }
        }
    } else {
        alert("Moedas insuficientes!");
    }
}

function prevShopPage() { shopPage--; renderShop(); }
function nextShopPage() { shopPage++; renderShop(); }

function startDailyMode() {
    setDifficulty('NORMAL'); // Or specialized daily difficulty
    initGame(9999, 'DAILY'); // Special phase ID
}

function toggleMobileSettings() {
    let panel = document.getElementById("mobile-settings-panel");
    panel.style.display = (panel.style.display === "block" ? "none" : "block");
    if(panel.style.display === "block") {
        document.getElementById("set-size").value = mobileSettings.btnSize;
        document.getElementById("set-opacity").value = mobileSettings.opacity * 10;
        document.getElementById("set-gesture").checked = mobileSettings.gestureDash;
        document.getElementById("set-swap").checked = mobileSettings.swapJumpShoot;
    }
}

function applyMobileSettings() {
    mobileSettings.btnSize = parseInt(document.getElementById("set-size").value);
    mobileSettings.opacity = parseInt(document.getElementById("set-opacity").value) / 10;
    mobileSettings.gestureDash = document.getElementById("set-gesture").checked;
    mobileSettings.swapJumpShoot = document.getElementById("set-swap").checked;
    
    let btns = document.querySelectorAll(".touch-btn");
    btns.forEach(b => {
        b.style.width = (80 * (mobileSettings.btnSize/100)) + "px";
        b.style.height = (80 * (mobileSettings.btnSize/100)) + "px";
        b.style.opacity = mobileSettings.opacity;
    });
    
    // Swap Pulo/Tiro
    let jump = document.getElementById("btn-jump");
    let shoot = document.getElementById("btn-shoot");
    if(mobileSettings.swapJumpShoot) {
        jump.style.order = "2"; shoot.style.order = "1";
    } else {
        jump.style.order = "1"; shoot.style.order = "2";
    }

    localStorage.setItem("mobileSettings", JSON.stringify(mobileSettings));
}

function performJump() {
     if(player.trappedTimer > 0) return;
     let jp = skills.boostJump ? -13.5 : -12;
     player.dy = jp;
     player.jumps++;
     player.coyoteTimer = 0;
     spawnParticles(player.x, player.y+player.h, 5, "#fff");
     
     // UPDATE 13.0: Efeito de pulo cosmético
     if(typeof cosmeticSystem !== 'undefined') {
         cosmeticSystem.renderJumpEffect(player.x + player.w/2, player.y + player.h);
     }
     
     if(navigator.vibrate) navigator.vibrate(5);
 }

function performDash() {
    if(skills.dash && player.dashCooldown <= 0) {
        player.dashTimer = 10; 
        player.dashCooldown = 60; 
        player.dy = 0; 
        player.dx = player.facing * 18;
        dashActive = true; // Ativar estado de dash
        spawnParticles(player.x, player.y, 10, playerColor);
        screenShake = 5;
        if(navigator.vibrate) navigator.vibrate(15);
    }
}

function setupMobileEvents() {
    // ===== SISTEMA DE D-PAD ANALÓGICO VIRTUAL =====
    const dpad = document.getElementById('virtual-dpad');
    const stick = document.getElementById('dpad-stick');
    
    if(dpad && stick) {
        let dpadActive = false;
        let dpadCenter = { x: 0, y: 0 };
        let touchId = null;
        
        const updateDpad = (touch) => {
            const rect = dpad.getBoundingClientRect();
            dpadCenter.x = rect.left + rect.width / 2;
            dpadCenter.y = rect.top + rect.height / 2;
            
            let deltaX = touch.clientX - dpadCenter.x;
            let deltaY = touch.clientY - dpadCenter.y;
            let distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            
            // Limitar ao raio do D-Pad
            const maxDistance = 40;
            if(distance > maxDistance) {
                deltaX = (deltaX / distance) * maxDistance;
                deltaY = (deltaY / distance) * maxDistance;
                distance = maxDistance;
            }
            
            // Atualizar posição visual do stick
            stick.style.transform = `translate(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px))`;
            stick.classList.add('active');
            
            // Calcular direção e intensidade
            const angle = Math.atan2(deltaY, deltaX);
            const intensity = distance / maxDistance;
            
            // Aplicar movimento
            keys["ArrowLeft"] = false;
            keys["ArrowRight"] = false;
            keys["ArrowUp"] = false;
            keys["ArrowDown"] = false;
            
            if(intensity > 0.2) {
                // Horizontal
                if(Math.abs(Math.cos(angle)) > 0.5) {
                    if(Math.cos(angle) > 0) {
                        keys["ArrowRight"] = true;
                        player.facing = 1;
                    } else {
                        keys["ArrowLeft"] = true;
                        player.facing = -1;
                    }
                    player.mobileSpeed = 0.8 + intensity * 0.7;
                }
                
                // Vertical
                if(Math.abs(Math.sin(angle)) > 0.5) {
                    if(Math.sin(angle) < -0.3) {
                        keys["ArrowUp"] = true;
                    } else if(Math.sin(angle) > 0.3) {
                        keys["ArrowDown"] = true;
                    }
                }
            }
        };
        
        const resetDpad = () => {
            stick.style.transform = 'translate(-50%, -50%)';
            stick.classList.remove('active');
            keys["ArrowLeft"] = false;
            keys["ArrowRight"] = false;
            keys["ArrowUp"] = false;
            keys["ArrowDown"] = false;
            player.mobileSpeed = 1;
            dpadActive = false;
            touchId = null;
        };
        
        dpad.addEventListener('touchstart', (e) => {
            e.preventDefault();
            if(!dpadActive) {
                dpadActive = true;
                touchId = e.touches[0].identifier;
                updateDpad(e.touches[0]);
            }
        });
        
        dpad.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if(dpadActive) {
                for(let touch of e.touches) {
                    if(touch.identifier === touchId) {
                        updateDpad(touch);
                        break;
                    }
                }
            }
        });
        
        dpad.addEventListener('touchend', (e) => {
            e.preventDefault();
            for(let touch of e.changedTouches) {
                if(touch.identifier === touchId) {
                    resetDpad();
                    break;
                }
            }
        });
        
        dpad.addEventListener('touchcancel', (e) => {
            e.preventDefault();
            resetDpad();
        });
    }
    
    // ===== BOTÕES DE AÇÃO MELHORADOS =====
    const handleAction = (id, key) => {
        const el = document.getElementById(id);
        if(!el) return;
        
        el.addEventListener("touchstart", (e) => { 
            e.preventDefault();
            e.stopPropagation();
            
            if(navigator.vibrate) navigator.vibrate(10);
            
            if(key === 'f') {
                player.isAutoShooting = true;
            } else if(key === 'ArrowUp') {
                if(player.jumps < player.maxJumps) {
                    performJump();
                } else {
                    player.jumpBuffer = 10;
                }
            } else if(key === 'e') {
                activateSkill();
            } else {
                handleTouch(key, true);
            }
        });
        
        el.addEventListener("touchend", (e) => { 
            e.preventDefault();
            e.stopPropagation();
            
            if(key === 'f') {
                player.isAutoShooting = false;
            } else {
                handleTouch(key, false);
            }
        });
        
        el.addEventListener("touchcancel", (e) => {
            e.preventDefault();
            if(key === 'f') player.isAutoShooting = false;
            handleTouch(key, false);
        });
    };

    handleAction("btn-jump", "ArrowUp");
    handleAction("btn-shoot", "f");
    handleAction("btn-dash", "Shift");
    handleAction("btn-down", "ArrowDown");
    handleAction("btn-skill-mobile", "e");
}

function startBossCutscene(type) {
    if(type === 'absolute_void') {
        screenShake = 50;
        
        // Efeito de Flash
        let flash = document.createElement("div");
        flash.style.cssText = "position:fixed; top:0; left:0; width:100%; height:100%; background:white; z-index:9999; pointer-events:none; transition: opacity 0.5s;";
        document.body.appendChild(flash);
        setTimeout(() => { flash.style.opacity = "0"; setTimeout(() => flash.remove(), 500); }, 100);
        
        // Título do Boss
        let title = document.createElement("div");
        title.id = "boss-title-overlay";
        title.innerHTML = `<div style="font-size:60px; font-weight:bold; color:white; text-shadow:0 0 20px #a0f;">THE ABSOLUTE VOID</div>
                          <div style="font-size:24px; color:#aaa; margin-top:10px;">O FIM DE TODA A EXISTÊNCIA</div>`;
        title.style.cssText = "position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); z-index:10000; text-align:center; font-family:Arial; transition: opacity 1s;";
        document.body.appendChild(title);
        
        if(navigator.vibrate) navigator.vibrate([100, 50, 100, 50, 300]);
        
        setTimeout(() => {
            title.style.opacity = "0";
            setTimeout(() => title.remove(), 1000);
        }, 4000);
    }
}

function handleTouch(key, state) {
    if(key === 'f' && state) shoot();
    
    // Logic handled in setupMobileEvents for responsiveness + Coyote/Buffer
    if(state && gameState === "PLAYING" && !isPaused && player.trappedTimer <= 0) {
        if(key === 'Shift') performDash();
    }
    
    keys[key] = state;
}

// =====================================================================
// ========== UPDATE 9.0: 100 COOL THINGS IMPLEMENTATION ==============
// =====================================================================

// ===== FEATURE 1-3: WALL JUMP / WALL SLIDE / WALL CLING =====
function checkWallCollision() {
    playerTouchingWall = false;
    playerWallSide = 0;
    if(!wallJumpEnabled || player.jumps === 0 && player.dy <= 0) return;
    
    platforms.forEach(p => {
        if(!p.active && p.type === 'blink') return;
        if(p.type === 'ghost') return;
        // Check left side of player against right side of platform
        if(player.x < p.x + p.w && player.x + player.w > p.x + p.w - 5 &&
           player.y + player.h > p.y && player.y < p.y + p.h) {
            playerTouchingWall = true;
            playerWallSide = -1;
        }
        // Check right side of player against left side of platform
        if(player.x + player.w > p.x && player.x < p.x + 5 &&
           player.y + player.h > p.y && player.y < p.y + p.h) {
            playerTouchingWall = true;
            playerWallSide = 1;
        }
    });
    
    // Wall Slide (slow fall when touching wall)
    if(playerTouchingWall && player.dy > 0) {
        player.dy = Math.min(player.dy, wallSlideSpeed);
        if(frameCount % 5 === 0) spawnParticles(player.x + (playerWallSide < 0 ? 0 : player.w), player.y + player.h/2, 1, "#aaa");
    }
}

function performWallJump() {
    if(!playerTouchingWall) return false;
    player.dy = -12;
    player.dx = playerWallSide * 8; // Jump away from wall
    player.jumps = 1;
    player.coyoteTimer = 0;
    totalWallJumps++;
    localStorage.setItem('totalWallJumps', totalWallJumps);
    spawnParticles(player.x + (playerWallSide < 0 ? 0 : player.w), player.y, 10, "#fff");
    checkAchievement('wall_jump_10', totalWallJumps >= 10);
    if(navigator.vibrate) navigator.vibrate(10);
    return true;
}

// ===== FEATURE 4-5: STOMP / GROUND POUND =====
function performStomp() {
    if(player.dy <= 0 || player.jumps === 0) return;
    isStomping = true;
    player.dy = 20;
    player.dx = 0;
    screenShake = 3;
}

function stompLand() {
    if(!isStomping) return;
    isStomping = false;
    stompActive = true;
    stompShockwaveRadius = 0;
    screenShake = 15;
    spawnParticles(player.x + player.w/2, player.y + player.h, 20, "#fa0");
    if(navigator.vibrate) navigator.vibrate(30);
    
    // Damage nearby enemies
    enemies.forEach(e => {
        let dist = Math.hypot((e.x + e.w/2) - (player.x + player.w/2), (e.y + e.h/2) - (player.y + player.h));
        if(dist < 120) {
            e.hp -= 3;
            addFloatingText(e.x, e.y, "STOMP!", "#fa0");
            spawnParticles(e.x, e.y, 5, "#f80");
            if(e.hp <= 0) {
                checkAchievement('stomp_kill', true);
                totalKills++;
                coinsTotal += 5;
            }
        }
    });
}

// ===== FEATURE 6: TELEPORT (Press T) =====
function performTeleport() {
    if(teleportCooldown > 0) return;
    let tx = player.x + player.facing * 150;
    let ty = player.y;
    
    // Visual effect at old position
    spawnParticles(player.x + player.w/2, player.y + player.h/2, 15, "#0ff");
    
    player.x = tx;
    player.y = ty;
    teleportCooldown = 90;
    totalTeleports++;
    localStorage.setItem('totalTeleports', totalTeleports);
    
    // Visual effect at new position
    spawnParticles(player.x + player.w/2, player.y + player.h/2, 15, "#f0f");
    addFloatingText(player.x, player.y - 20, "BLINK!", "#0ff");
    screenShake = 5;
    if(navigator.vibrate) navigator.vibrate(15);
    
    checkAchievement('teleport_100', totalTeleports >= 100);
}

// ===== FEATURE 7: SLIDE =====
function performSlide() {
    if(isSliding || player.dy !== 0) return;
    isSliding = true;
    slideTimer = 20;
    player.h = 15; // Shrink hitbox
    player.y += 15;
    player.dx = player.facing * 12;
    spawnParticles(player.x, player.y + player.h, 5, "#aaa");
}

function updateSlide() {
    if(!isSliding) return;
    slideTimer--;
    if(slideTimer <= 0) {
        isSliding = false;
        player.h = 30;
        player.y -= 15;
    }
}

// ===== FEATURE 8-10: BULLET TIME =====
function checkBulletTime() {
    if(bulletTimeTimer > 0) {
        bulletTimeTimer--;
        gameSpeed = 0.3;
        if(bulletTimeTimer <= 0) gameSpeed = 1;
        return;
    }
    
    // Auto bullet time when enemy bullets are very close
    let nearBullet = false;
    bullets.forEach(b => {
        if(!b.fromPlayer) {
            let dist = Math.hypot(b.x - player.x, b.y - player.y);
            if(dist < 50) nearBullet = true;
        }
    });
    
    if(nearBullet && !bulletTimeActive) {
        bulletTimeActive = true;
        gameSpeed = 0.5;
    } else if(!nearBullet && bulletTimeActive) {
        bulletTimeActive = false;
        gameSpeed = 1;
    }
}

// ===== FEATURE 11-15: XP SYSTEM & LEVEL UP =====
function addXP(amount) {
    playerXP += amount;
    let xpNeeded = playerLevel * 100;
    while(playerXP >= xpNeeded) {
        playerXP -= xpNeeded;
        playerLevel++;
        xpNeeded = playerLevel * 100;
        onLevelUp();
    }
    localStorage.setItem('playerXP', playerXP);
    localStorage.setItem('playerLevel', playerLevel);
    checkAchievement('max_level', playerLevel >= 50);
}

function onLevelUp() {
    addFloatingText(player.x, player.y - 60, "LEVEL UP! Lv." + playerLevel, "#fd0");
    spawnParticles(player.x + player.w/2, player.y + player.h/2, 30, "#fd0");
    screenShake = 10;
    
    // Rewards every 5 levels
    if(playerLevel % 5 === 0) {
        player.maxLife++;
        player.life = player.maxLife;
        addFloatingText(player.x, player.y - 80, "+MAX HP!", "#f00");
    }
    if(playerLevel % 10 === 0) {
        coinsTotal += playerLevel * 10;
        addFloatingText(player.x, player.y - 100, "+$" + (playerLevel*10), "#ff0");
    }
    if(navigator.vibrate) navigator.vibrate([50, 30, 50]);
}

// ===== FEATURE 16-20: KILL STREAK =====
function updateKillStreak() {
    if(killStreakTimer > 0) {
        killStreakTimer--;
        if(killStreakTimer <= 0) {
            if(killStreak >= 5) addFloatingText(player.x, player.y - 40, "STREAK END: " + killStreak, "#f55");
            killStreak = 0;
        }
    }
}

function onEnemyKill(x, y) {
    killStreak++;
    killStreakTimer = 180;
    totalKills++;
    localStorage.setItem('totalKills', totalKills);
    
    if(killStreak > maxKillStreak) maxKillStreak = killStreak;
    
    let xpGain = 10 + killStreak * 2;
    addXP(xpGain);
    
    // Streak Bonuses
    if(killStreak === 3) addFloatingText(x, y - 30, "TRIPLE KILL!", "#ff0");
    if(killStreak === 5) { addFloatingText(x, y - 30, "PENTA KILL!", "#f80"); coinsTotal += 50; }
    if(killStreak === 10) { addFloatingText(x, y - 30, "LEGENDARY!", "#f0f"); coinsTotal += 200; screenShake = 15; }
    if(killStreak === 20) { addFloatingText(x, y - 30, "GODLIKE!", "#fff"); coinsTotal += 500; screenShake = 25; }
    
    checkAchievement('first_kill', true);
    checkAchievement('streak_10', killStreak >= 10);
    checkAchievement('kill_100', totalKills >= 100);
    checkAchievement('kill_500', totalKills >= 500);
}

// ===== FEATURE 21-25: ACHIEVEMENTS =====
function checkAchievement(id, condition) {
    if(!condition || achievements[id]) return;
    achievements[id] = true;
    localStorage.setItem('achievements', JSON.stringify(achievements));
    achievementQueue.push(id);
}

function updateAchievementDisplay() {
    if(achievementTimer > 0) {
        achievementTimer--;
        if(achievementTimer <= 0) achievementDisplay = null;
        return;
    }
    if(achievementQueue.length > 0 && !achievementDisplay) {
        let id = achievementQueue.shift();
        let ach = ACHIEVEMENTS[id];
        if(ach) {
            achievementDisplay = ach;
            achievementTimer = 180;
            if(navigator.vibrate) navigator.vibrate([30, 20, 30]);
        }
    }
}

function drawAchievementPopup() {
    if(!achievementDisplay) return;
    let alpha = Math.min(1, achievementTimer / 30);
    if(achievementTimer < 30) alpha = achievementTimer / 30;
    
    ctx.save();
    ctx.setTransform(1,0,0,1,0,0);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "rgba(0,0,0,0.85)";
    ctx.strokeStyle = "#fd0";
    ctx.lineWidth = 2;
    let bw = 280, bh = 60;
    let bx = canvas.width/2 - bw/2, by = 60;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fd0";
    ctx.font = "bold 14px Arial";
    ctx.textAlign = "center";
    ctx.fillText(achievementDisplay.icon + " ACHIEVEMENT!", canvas.width/2, by + 22);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 12px Arial";
    ctx.fillText(achievementDisplay.name, canvas.width/2, by + 40);
    ctx.fillStyle = "#aaa";
    ctx.font = "10px Arial";
    ctx.fillText(achievementDisplay.desc, canvas.width/2, by + 54);
    ctx.textAlign = "left";
    ctx.globalAlpha = 1;
    ctx.restore();
}

// ===== FEATURE 26-30: TREASURE CHESTS =====
function spawnTreasureChest(x, y) {
    treasureChests.push({x: x, y: y, w: 25, h: 20, opened: false, type: Math.random() > 0.7 ? 'rare' : 'common'});
}

function updateTreasureChests() {
    treasureChests.forEach(ch => {
        if(ch.opened) return;
        if(collide(player, ch)) {
            ch.opened = true;
            totalChestsFound++;
            achievementProgress.chestsOpened++;
            localStorage.setItem('totalChestsFound', totalChestsFound);
            
            let reward = ch.type === 'rare' ? 100 + Math.floor(Math.random()*200) : 20 + Math.floor(Math.random()*50);
            coinsTotal += reward;
            addFloatingText(ch.x, ch.y - 20, (ch.type==='rare'?"RARE ":"") + "+$" + reward, ch.type==='rare'?"#f0f":"#ff0");
            spawnParticles(ch.x + ch.w/2, ch.y + ch.h/2, 15, ch.type==='rare'?"#f0f":"#fd0");
            addXP(ch.type==='rare' ? 50 : 15);
            screenShake = ch.type==='rare' ? 8 : 3;
            
            // Rare chest can give powerup
            if(ch.type === 'rare' && Math.random() > 0.5 && typeof powerUpTypes !== 'undefined') {
                const powerUpKeys = Object.keys(powerUpTypes); let pwType = powerUpKeys[Math.floor(Math.random() * powerUpKeys.length)];
                activatePowerup(pwType);
            }
            
            checkAchievement('treasure_hunter', totalChestsFound >= 10);
        }
    });
}

function drawTreasureChests() {
    treasureChests.forEach(ch => {
        if(ch.opened) return;
        ctx.fillStyle = ch.type === 'rare' ? "#d0f" : "#da0";
        ctx.fillRect(ch.x, ch.y, ch.w, ch.h);
        ctx.fillStyle = ch.type === 'rare' ? "#f0f" : "#fd0";
        ctx.fillRect(ch.x + 5, ch.y + 2, ch.w - 10, 4);
        ctx.fillStyle = "#000";
        ctx.fillRect(ch.x + ch.w/2 - 3, ch.y + ch.h/2 - 3, 6, 6);
        // Glow
        if(ch.type === 'rare') {
            ctx.shadowBlur = 10; ctx.shadowColor = "#f0f";
            ctx.strokeStyle = "#f0f"; ctx.strokeRect(ch.x-1, ch.y-1, ch.w+2, ch.h+2);
            ctx.shadowBlur = 0;
        }
    });
}

// ===== FEATURE 31-35: POWERUP SYSTEM =====
function activatePowerup(type) {
    let duration = 300;
    let powerup = {type: type, timer: duration, maxTimer: duration};
    activePowerups.push(powerup);
    activePowerUps.push(powerup);
    
    // Ativar efeitos específicos
    if(type === 'magnetism') magnetismActive = true;
    if(type === 'ghost_mode') ghostModeActive = true;
    if(type === 'flight') flightMode = true;
    if(type === 'laser_eyes') laserEyesActive = true;
    if(type === 'poison_touch') poisonTouchActive = true;
    if(type === 'ice_touch') iceTouchActive = true;
    if(type === 'fire_aura') fireAuraActive = true;
    if(type === 'lightning_chain') lightningChainActive = true;
    if(type === 'gravity_control') { gravityControlActive = true; gravity = 0.2; }
    if(type === 'time_stop') { timeStopActive = true; gameSpeed = 0.1; }
    if(type === 'clone_army') {
        for(let i = 0; i < 5; i++) {
            cloneArmy.push({
                x: player.x + (i - 2) * 50,
                y: player.y,
                dx: (i - 2) * 2,
                dy: 0,
                facing: player.facing || 1,
                life: 600,
                timer: 0
            });
        }
    }
    if(type === 'berserker') { berserkerMode = true; player.bulletDmg *= 3; }
    if(type === 'reflect_shield') reflectBullets = true;
    
    let msgs = {
        invincibility: "INVENCIVEL!", doubledmg: "DANO x2!", speedburst: "TURBO!",
        coinrain: "CHUVA DE MOEDAS!", timewarp: "TEMPO LENTO!", megamagnet: "MEGA IMA!",
        explosive: "EXPLOSIVO!", ghostmode: "FANTASMA!", rage: "RAGE MODE!",
        sizebig: "GIGANTE!", sizetiny: "MINIATURA!", heal_full: "CURA TOTAL!"
    };
    let colors = {
        invincibility: "#fd0", doubledmg: "#f00", speedburst: "#0ff",
        coinrain: "#ff0", timewarp: "#80f", megamagnet: "#0af",
        explosive: "#f80", ghostmode: "#aaf", rage: "#f00",
        sizebig: "#0f0", sizetiny: "#f0f", heal_full: "#0f0"
    };
    
    addFloatingText(player.x, player.y - 40, msgs[type] || type, colors[type] || "#fff");
    
    // Immediate effects
    if(type === 'heal_full') { player.life = player.maxLife; }
    if(type === 'sizebig') { player.scale = 2; }
    if(type === 'sizetiny') { player.scale = 0.5; }
}

function updatePowerups() {
    for(let i = activePowerups.length - 1; i >= 0; i--) {
        let p = activePowerups[i];
        p.timer--;
        
        // Ongoing effects
        if(p.type === 'coinrain' && frameCount % 30 === 0) {
            coins.push({x: player.x + (Math.random()-0.5) * 300, y: player.y - 200, collected: false});
        }
        if(p.type === 'megamagnet') {
            coins.forEach(c => {
                if(!c.collected) {
                    let dist = Math.hypot(player.x - c.x, player.y - c.y);
                    if(dist < 500) {
                        c.x += (player.x - c.x) * 0.2;
                        c.y += (player.y - c.y) * 0.2;
                    }
                }
            });
        }
        if(p.type === 'timewarp') gameSpeed = 0.5;
        
        if(p.timer <= 0) {
            // Cleanup
            if(p.type === 'sizebig' || p.type === 'sizetiny') player.scale = 1;
            if(p.type === 'timewarp') gameSpeed = 1;
            
            // Desativar novos power-ups
            if(p.type === 'magnetism') magnetismActive = false;
            if(p.type === 'ghost_mode') ghostModeActive = false;
            if(p.type === 'flight') flightMode = false;
            if(p.type === 'laser_eyes') laserEyesActive = false;
            if(p.type === 'poison_touch') poisonTouchActive = false;
            if(p.type === 'ice_touch') iceTouchActive = false;
            if(p.type === 'fire_aura') fireAuraActive = false;
            if(p.type === 'lightning_chain') lightningChainActive = false;
            if(p.type === 'gravity_control') { gravityControlActive = false; gravity = 0.5; }
            if(p.type === 'time_stop') { timeStopActive = false; gameSpeed = 1; }
            if(p.type === 'clone_army') cloneArmy = [];
            if(p.type === 'berserker') { berserkerMode = false; player.bulletDmg /= 3; }
            if(p.type === 'reflect_shield') reflectBullets = false;
            
            activePowerups.splice(i, 1);
            // Sincronizar com activePowerUps
            let idx = activePowerUps.findIndex(pw => pw.type === p.type && pw.timer === p.timer);
            if(idx !== -1) activePowerUps.splice(idx, 1);
        }
    }
}

function hasPowerup(type) {
    return activePowerups.some(p => p.type === type);
}

// ===== FEATURE 36-40: DYNAMIC WEATHER =====
function updateWeather() {
    if(weatherType === "rain") {
        lightningTimer++;
        if(lightningTimer > 600 && Math.random() < 0.01) {
            lightningFlash = 10;
            lightningTimer = 0;
            screenShake = 5;
            // Lightning can hit enemies
            if(enemies.length > 0 && Math.random() < 0.3) {
                let target = enemies[Math.floor(Math.random() * enemies.length)];
                target.hp -= 5;
                spawnParticles(target.x, target.y, 15, "#ff0");
                addFloatingText(target.x, target.y, "ZAP!", "#ff0");
            }
        }
        if(lightningFlash > 0) lightningFlash--;
    }
    
    // Tornado (rare event)
    if(tornadoActive) {
        tornadoX += 3;
        let dist = Math.abs(player.x - tornadoX);
        if(dist < 80) {
            player.dy -= 2;
            player.dx += (tornadoX > player.x ? -1 : 1) * 2;
        }
        if(tornadoX > cameraX + canvas.width + 200) tornadoActive = false;
    }
    if(!tornadoActive && Math.random() < 0.0001 && weatherType !== "none") {
        tornadoActive = true;
        tornadoX = cameraX - 100;
    }
}

function drawWeatherEffects() {
    // Lightning flash
    if(lightningFlash > 0) {
        ctx.save();
        ctx.setTransform(1,0,0,1,0,0);
        ctx.fillStyle = `rgba(255,255,255,${lightningFlash/10})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
    }
    
    // Tornado
    if(tornadoActive) {
        ctx.fillStyle = "rgba(150,150,150,0.4)";
        for(let i = 0; i < 20; i++) {
            let tx = tornadoX + Math.sin(frameCount*0.1 + i) * (i*3);
            let ty = canvas.height - i * 22;
            ctx.beginPath();
            ctx.arc(tx, ty, 5 + i*2, 0, Math.PI*2);
            ctx.fill();
        }
    }
}

// ===== FEATURE 41-45: ENEMY HP BARS =====
function drawEnemyHPBars() {
    if(!showEnemyHP) return;
    enemies.forEach(e => {
        if(e.hp <= 1) return;
        let maxHP = 3;
        if(['tank','mini_boss','megazord'].includes(e.type)) maxHP = 15;
        if(['void_stalker','time_devourer','plasma_juggernaut'].includes(e.type)) maxHP = 50;
        if(['storm_colossus','necro_titan','oblivion_sentinel'].includes(e.type)) maxHP = 100;
        
        let barW = e.w;
        let barH = 4;
        let barX = e.x;
        let barY = e.y - 8;
        let fill = Math.max(0, e.hp / maxHP);
        
        ctx.fillStyle = "#300";
        ctx.fillRect(barX, barY, barW, barH);
        ctx.fillStyle = fill > 0.5 ? "#0f0" : (fill > 0.25 ? "#ff0" : "#f00");
        ctx.fillRect(barX, barY, barW * fill, barH);
        ctx.strokeStyle = "#000";
        ctx.strokeRect(barX, barY, barW, barH);
    });
}

// ===== FEATURE 46-50: MINIMAP =====
function drawMinimap() {
    if(!showMinimap || gameState !== "PLAYING") return;
    ctx.save();
    ctx.setTransform(1,0,0,1,0,0);
    
    let mmW = 150, mmH = 30;
    let mmX = canvas.width - mmW - 10, mmY = canvas.height - mmH - 10;
    let scale = mmW / Math.max(levelLength, 3000);
    
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fillRect(mmX, mmY, mmW, mmH);
    ctx.strokeStyle = "#555";
    ctx.strokeRect(mmX, mmY, mmW, mmH);
    
    // Platforms
    ctx.fillStyle = "#444";
    platforms.forEach(p => {
        ctx.fillRect(mmX + p.x * scale, mmY + (p.y/canvas.height)*mmH, Math.max(1, p.w*scale), 1);
    });
    
    // Enemies
    ctx.fillStyle = "#f00";
    enemies.forEach(e => {
        ctx.fillRect(mmX + e.x * scale, mmY + (e.y/canvas.height)*mmH, 2, 2);
    });
    
    // Coins
    ctx.fillStyle = "#ff0";
    coins.forEach(c => {
        if(!c.collected) ctx.fillRect(mmX + c.x * scale, mmY + (c.y/canvas.height)*mmH, 1, 1);
    });
    
    // Player
    ctx.fillStyle = "#0ff";
    ctx.fillRect(mmX + player.x * scale - 1, mmY + (player.y/canvas.height)*mmH - 1, 3, 3);
    
    // Goal
    if(!boss) {
        ctx.fillStyle = "#0f0";
        ctx.fillRect(mmX + goal.x * scale - 1, mmY + (goal.y/canvas.height)*mmH - 1, 3, 3);
    }
    
    // Camera viewport
    ctx.strokeStyle = "#fff";
    ctx.strokeRect(mmX + cameraX * scale, mmY, canvas.width * scale, mmH);
    
    ctx.restore();
}

// ===== FEATURE 51-55: LEVEL PROGRESS BAR =====
function drawProgressBar() {
    if(gameState !== "PLAYING" || boss) return;
    ctx.save();
    ctx.setTransform(1,0,0,1,0,0);
    
    let barW = canvas.width - 20;
    let barH = 6;
    let barX = 10, barY = canvas.height - 10;
    let progress = Math.min(1, player.x / Math.max(goal.x, 1));
    
    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.fillRect(barX, barY, barW, barH);
    
    let grad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
    grad.addColorStop(0, "#0af");
    grad.addColorStop(1, "#0f0");
    ctx.fillStyle = grad;
    ctx.fillRect(barX, barY, barW * progress, barH);
    
    ctx.fillStyle = "#fff";
    ctx.font = "8px Arial";
    ctx.fillText(Math.floor(progress*100) + "%", barX + barW * progress + 3, barY + 5);
    
    ctx.restore();
}

// ===== FEATURE 56-60: XP BAR & SCORE DISPLAY =====
function drawXPBar() {
    ctx.save();
    ctx.setTransform(1,0,0,1,0,0);
    
    let barW = 120, barH = 8;
    let barX = 10, barY = canvas.height - 25;
    let xpNeeded = playerLevel * 100;
    let fill = playerXP / xpNeeded;
    
    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.fillRect(barX, barY, barW, barH);
    ctx.fillStyle = "#80f";
    ctx.fillRect(barX, barY, barW * fill, barH);
    ctx.strokeStyle = "#555";
    ctx.strokeRect(barX, barY, barW, barH);
    
    ctx.fillStyle = "#fff";
    ctx.font = "bold 9px Arial";
    ctx.fillText("Lv." + playerLevel, barX + barW + 5, barY + 7);
    
    // Kill Streak
    if(killStreak >= 3) {
        ctx.fillStyle = "#f80";
        ctx.font = "bold 16px Arial";
        ctx.textAlign = "center";
        ctx.fillText("x" + killStreak + " STREAK!", canvas.width/2, 80);
        ctx.textAlign = "left";
    }
    
    // Speed Run Timer
    if(speedRunActive) {
        let secs = (speedRunTimer / 60).toFixed(1);
        ctx.fillStyle = "#0f0";
        ctx.font = "bold 20px monospace";
        ctx.textAlign = "center";
        ctx.fillText(secs + "s", canvas.width/2, 40);
        ctx.textAlign = "left";
    }
    
    // Survival Timer & Wave
    if(survivalMode) {
        let secs = (survivalTimer / 60).toFixed(0);
        ctx.fillStyle = "#f00";
        ctx.font = "bold 18px monospace";
        ctx.textAlign = "center";
        ctx.fillText("WAVE " + survivalWave + " | " + secs + "s", canvas.width/2, 40);
        ctx.textAlign = "left";
    }
    
    ctx.restore();
}

// ===== FEATURE 61-65: AFTERIMAGES (DASH/SPEED TRAIL) =====
function updateAfterimages() {
    afterimageTimer++;
    if(afterimageTimer % 3 === 0 && (player.dashTimer > 0 || Math.abs(player.dx) > 8 || isStomping)) {
        afterimages.push({x: player.x, y: player.y, w: player.w, h: player.h, alpha: 0.6, color: playerColor});
    }
    for(let i = afterimages.length - 1; i >= 0; i--) {
        afterimages[i].alpha -= 0.05;
        if(afterimages[i].alpha <= 0) afterimages.splice(i, 1);
    }
}

function drawAfterimages() {
    afterimages.forEach(a => {
        ctx.globalAlpha = a.alpha;
        ctx.fillStyle = a.color;
        ctx.fillRect(a.x, a.y, a.w, a.h);
    });
    ctx.globalAlpha = 1;
}

// ===== FEATURE 66-70: NEW CHARACTER ABILITIES =====
function updateNewCharacterAbilities() {
    let c = selectedCharacter;
    
    // Samurai: Auto dash-slash when near enemy
    if(c === 'samurai_hero' && frameCount % 60 === 0) {
        enemies.forEach(e => {
            if(Math.abs(e.x - player.x) < 100 && Math.abs(e.y - player.y) < 50) {
                e.hp -= 2;
                spawnParticles(e.x, e.y, 5, "#f00");
                addFloatingText(e.x, e.y, "SLASH!", "#f00");
            }
        });
    }
    
    // Astronaut: Personal low gravity
    if(c === 'astronaut') gravity = 0.3;
    
    // Phoenix: Revive
    if(c === 'phoenix_hero' && player.life <= 0 && !player.phoenixUsed) {
        player.phoenixUsed = true;
        player.life = 2;
        addFloatingText(player.x, player.y, "PHOENIX REVIVE!", "#f80");
        spawnParticles(player.x, player.y, 30, "#f80");
        screenShake = 20;
    }
    
    // Shadow: Invisible when still
    if(c === 'shadow_hero') {
        player.shadowInvisible = (Math.abs(player.dx) < 0.5 && Math.abs(player.dy) < 1);
    }
    
    // Berserker: Rage when hit
    if(c === 'berserker') {
        let missingHP = player.maxLife - player.life;
        player.speedBoost = Math.max(player.speedBoost, missingHP * 0.5);
        player.bulletDmg = 1 + missingHP;
    }
    
    // Alchemist: More coins from kills
    if(c === 'alchemist') comboMultiplier = 2;
    
    // Archer: Faster bullets
    // (handled in shoot function override)
    
    // Pirate: Treasure chests more common
    // (handled in level generation)
    
    // DJ: Stun enemies nearby
    if(c === 'dj_hero' && frameCount % 180 === 0) {
        enemies.forEach(e => {
            if(Math.hypot(e.x - player.x, e.y - player.y) < 150) {
                e.timer = -60; // Stun for a bit
                spawnParticles(e.x, e.y, 3, "#f0f");
            }
        });
    }
    
    // Robot: Auto repair
    if(c === 'robot_hero' && frameCount % 300 === 0 && player.life < player.maxLife) {
        player.life++;
        addFloatingText(player.x, player.y, "AUTO-REPAIR", "#0f0");
    }
    
    // Dragon Rider: Dragon ally
    if(c === 'dragon_rider' && !dragon && frameCount % 600 === 0) {
        // Spawn friendly dragon that shoots enemies
        // (uses dragon system but friendly)
    }
    
    // Time Lord: Passive slow aura
    if(c === 'time_lord') {
        enemies.forEach(e => {
            if(Math.hypot(e.x - player.x, e.y - player.y) < 200) {
                if(e.dx) e.dx *= 0.95;
            }
        });
    }
    
    // Lucky Cat: More treasure
    if(c === 'lucky_cat') {
        player.luck = (relics.luck || 0) + 5;
    }
    
    // Meteor Knight: Periodic meteor
    if(c === 'meteor_knight' && frameCount % 300 === 0) {
        let tx = player.x + player.facing * 200;
        bullets.push({x: tx, y: -50, w: 30, h: 30, dx: 0, dy: 15, fromPlayer: true, life: 60, type: 'meteor'});
        addFloatingText(player.x, player.y - 40, "METEOR!", "#f50");
    }
}

// ===== FEATURE 71-75: SURVIVAL MODE =====
function startSurvivalMode() {
    survivalMode = true;
    survivalTimer = 0;
    survivalWave = 1;
    setDifficulty('NORMAL');
    initGame(1);
}

function updateSurvival() {
    if(!survivalMode) return;
    survivalTimer++;
    
    let secs = survivalTimer / 60;
    checkAchievement('survive_60s', secs >= 60);
    checkAchievement('survive_180s', secs >= 180);
    
    // Spawn waves
    if(survivalTimer % (180 - Math.min(survivalWave * 5, 120)) === 0) {
        survivalWave++;
        addFloatingText(player.x, player.y - 60, "WAVE " + survivalWave + "!", "#f00");
        screenShake = 10;
        
        let count = 3 + survivalWave;
        for(let i = 0; i < count; i++) {
            let ex = player.x + (Math.random() - 0.5) * 800;
            let ey = 100 + Math.random() * 200;
            let types = ['patrol', 'shooter', 'slime', 'ghost', 'saber', 'triple', 'laser'];
            if(survivalWave > 5) types.push('tank', 'summoner', 'hunter');
            if(survivalWave > 10) types.push('machinegunner', 'scientist', 'kamikaze');
            if(survivalWave > 15) types.push('void_lord', 'plasma_titan', 'time_warden');
            let type = types[Math.floor(Math.random() * types.length)];
            let hp = 1 + Math.floor(survivalWave / 3);
            enemies.push({x:ex, y:ey, w:30, h:30, type:type, dx:2, startX:ex-50, range:120, hp:hp, timer:Math.random()*100, startY:ey, dy:0, state:'ground'});
        }
    }
    
    // Survival rewards per wave
    if(survivalTimer % 300 === 0) {
        coinsTotal += survivalWave * 10;
        addFloatingText(player.x, player.y, "+$" + (survivalWave*10), "#ff0");
    }
}

// ===== FEATURE 76-80: BOSS RUSH MODE =====
function startBossRush() {
    bossRushMode = true;
    bossRushIndex = 0;
    setDifficulty('NORMAL');
    initGame(10); // Start at first boss level
}

// ===== FEATURE 81-85: SPEED RUN MODE =====
function startSpeedRun() {
    speedRunActive = true;
    speedRunTimer = 0;
    setDifficulty('NORMAL');
    initGame(currentPhase);
}

// ===== NOVOS MODOS DE JOGO (UPDATE 10.0) =====
function startRoguelikeMode() {
    // Configurar modo Roguelike
    roguelikeMode = true;
    roguelikeRun = {
        floor: 1,
        permanentUpgrades: [],
        artifacts: [],
        rerolls: 3
    };
    
    // Iniciar primeira sala
    difficultyMode = "NORMAL";
    initGame(1);
    
    addFloatingText(player.x, player.y - 50, "ROGUELIKE MODE!", "#a0f");
    alert("🎲 MODO ROGUELIKE ATIVADO!\n\n• Morte permanente\n• Salas aleatórias\n• Power-ups permanentes\n• Cada fase é uma nova sala\n• Escolha upgrades ao completar salas");
}

function startTowerDefense() {
    // Configurar modo Tower Defense
    towerDefenseMode = true;
    towerDefenseData = {
        wave: 1,
        lives: 10,
        money: 500,
        towers: [],
        enemyPath: []
    };
    
    // Criar caminho para inimigos
    generateTowerDefensePath();
    
    difficultyMode = "NORMAL";
    initGame(1);
    
    addFloatingText(player.x, player.y - 50, "TOWER DEFENSE!", "#0fa");
    alert("🗼 MODO TOWER DEFENSE ATIVADO!\n\n• Construa torres para defender\n• Ondas de inimigos\n• Ganhe dinheiro matando inimigos\n• Não deixe inimigos chegarem ao fim\n• Use teclas 1-5 para construir torres");
}

function startPuzzleMode() {
    // Configurar modo Puzzle
    puzzleMode = true;
    puzzleData = {
        level: 1,
        movesLimit: 50,
        movesUsed: 0,
        timeLimit: 120,
        timeUsed: 0,
        collectibles: 0,
        requiredCollectibles: 5
    };
    
    difficultyMode = "NORMAL";
    initGame(1);
    
    addFloatingText(player.x, player.y - 50, "PUZZLE MODE!", "#fa0");
    alert("🧩 MODO PUZZLE ATIVADO!\n\n• Resolva quebra-cabeças\n• Movimentos limitados\n• Tempo limitado\n• Colete todos os itens\n• Sem combate, apenas lógica");
}

function startRaceMode() {
    // Configurar modo Race
    raceMode = true;
    raceData = {
        checkpoints: [],
        checkpointsPassed: 0,
        bestTime: Infinity,
        currentTime: 0,
        lap: 1,
        totalLaps: 3
    };
    
    // Gerar checkpoints
    generateRaceCheckpoints();
    
    difficultyMode = "NORMAL";
    initGame(1);
    
    addFloatingText(player.x, player.y - 50, "RACE MODE!", "#0af");
    alert("🏁 MODO CORRIDA ATIVADO!\n\n• Corra contra o tempo\n• Passe por todos os checkpoints\n• 3 voltas para completar\n• Obstáculos dinâmicos\n• Tente bater seu recorde");
}

// Funções auxiliares para os modos especiais
function generateTowerDefensePath() {
    towerDefenseData.enemyPath = [];
    let x = 0, y = 300;
    for(let i = 0; i < 10; i++) {
        x += 300;
        y += (Math.random() - 0.5) * 100;
        y = Math.max(200, Math.min(400, y));
        towerDefenseData.enemyPath.push({x, y});
    }
}

function generateRaceCheckpoints() {
    raceData.checkpoints = [];
    for(let i = 0; i < 10; i++) {
        raceData.checkpoints.push({
            x: 500 + i * 800,
            y: 250 + Math.sin(i) * 100,
            passed: false
        });
    }
}

// Variáveis globais para os modos
let roguelikeMode = false;
let roguelikeRun = null;
let towerDefenseMode = false;
let towerDefenseData = null;
let puzzleMode = false;
let puzzleData = null;
let raceMode = false;
let raceData = null;

// ===== UPDATE DOS MODOS ESPECIAIS =====
function updateRoguelikeMode() {
    // Ao completar fase, oferecer upgrade
    if(!boss && player.x >= goal.x && player.y >= goal.y - 50 && player.y <= goal.y + goal.h) {
        roguelikeRun.floor++;
        
        // Oferecer escolha de upgrade
        let upgrades = [
            { name: "HP +2", effect: () => { player.maxLife += 2; player.life += 2; } },
            { name: "Velocidade +20%", effect: () => { player.speedBoost += 1; } },
            { name: "Dano +50%", effect: () => { player.damageMultiplier = (player.damageMultiplier || 1) * 1.5; } },
            { name: "Pulo Extra", effect: () => { player.maxJumps++; } },
            { name: "Moedas x2", effect: () => { player.coinMultiplier = (player.coinMultiplier || 1) * 2; } }
        ];
        
        let choice = Math.floor(Math.random() * upgrades.length);
        let upgrade = upgrades[choice];
        
        alert(`🎲 SALA ${roguelikeRun.floor} COMPLETA!\n\nUpgrade: ${upgrade.name}`);
        upgrade.effect();
        roguelikeRun.permanentUpgrades.push(upgrade.name);
        
        // Próxima sala
        currentPhase++;
        initGame(currentPhase);
    }
}

function updateTowerDefenseMode() {
    // Spawnar inimigos seguindo o caminho
    if(frameCount % 120 === 0 && towerDefenseData.wave <= 10) {
        let path = towerDefenseData.enemyPath;
        if(path.length > 0) {
            let start = path[0];
            enemies.push({
                type: 'basic',
                x: start.x,
                y: start.y,
                w: 30,
                h: 30,
                dx: 2,
                dy: 0,
                hp: 3,
                pathIndex: 0,
                followingPath: true
            });
        }
    }
    
    // Mover inimigos pelo caminho
    enemies.forEach(e => {
        if(e.followingPath && towerDefenseData.enemyPath[e.pathIndex + 1]) {
            let target = towerDefenseData.enemyPath[e.pathIndex + 1];
            let dx = target.x - e.x;
            let dy = target.y - e.y;
            let dist = Math.sqrt(dx*dx + dy*dy);
            
            if(dist < 20) {
                e.pathIndex++;
            } else {
                e.x += (dx / dist) * 2;
                e.y += (dy / dist) * 2;
            }
            
            // Se chegou ao fim, perde vida
            if(e.pathIndex >= towerDefenseData.enemyPath.length - 1) {
                towerDefenseData.lives--;
                e.hp = 0;
                if(towerDefenseData.lives <= 0) {
                    alert("💀 GAME OVER! Base destruída!");
                    exitToMenu();
                }
            }
        }
    });
    
    // Torres atiram automaticamente
    towerDefenseData.towers.forEach(tower => {
        tower.cooldown--;
        if(tower.cooldown <= 0) {
            // Encontrar inimigo mais próximo
            let closest = null;
            let minDist = tower.range;
            enemies.forEach(e => {
                let dist = Math.hypot(e.x - tower.x, e.y - tower.y);
                if(dist < minDist) {
                    minDist = dist;
                    closest = e;
                }
            });
            
            if(closest) {
                bullets.push({
                    x: tower.x,
                    y: tower.y,
                    w: 8,
                    h: 8,
                    dx: (closest.x - tower.x) / 10,
                    dy: (closest.y - tower.y) / 10,
                    fromPlayer: true,
                    life: 60,
                    type: 'tower'
                });
                tower.cooldown = tower.fireRate;
            }
        }
    });
}

function updatePuzzleMode() {
    puzzleData.timeUsed++;
    
    // Contar movimentos
    if(keys["ArrowLeft"] || keys["ArrowRight"] || keys["ArrowUp"] || keys[" "]) {
        if(!puzzleData.lastMoveFrame || frameCount - puzzleData.lastMoveFrame > 10) {
            puzzleData.movesUsed++;
            puzzleData.lastMoveFrame = frameCount;
        }
    }
    
    // Verificar limites
    if(puzzleData.movesUsed >= puzzleData.movesLimit) {
        alert("❌ MOVIMENTOS ESGOTADOS! Tente novamente.");
        initGame(currentPhase);
        puzzleData.movesUsed = 0;
        puzzleData.timeUsed = 0;
    }
    
    if(puzzleData.timeUsed >= puzzleData.timeLimit * 60) {
        alert("⏰ TEMPO ESGOTADO! Tente novamente.");
        initGame(currentPhase);
        puzzleData.movesUsed = 0;
        puzzleData.timeUsed = 0;
    }
    
    // Verificar coleta de itens
    let collected = coins.filter(c => c.collected).length;
    if(collected >= puzzleData.requiredCollectibles && !boss && player.x >= goal.x) {
        alert(`🧩 PUZZLE ${puzzleData.level} COMPLETO!\n\nMovimentos: ${puzzleData.movesUsed}/${puzzleData.movesLimit}\nTempo: ${(puzzleData.timeUsed/60).toFixed(1)}s`);
        puzzleData.level++;
        puzzleData.movesUsed = 0;
        puzzleData.timeUsed = 0;
        puzzleData.requiredCollectibles += 2;
        currentPhase++;
        initGame(currentPhase);
    }
}

function updateRaceMode() {
    raceData.currentTime++;
    
    // Verificar checkpoints
    raceData.checkpoints.forEach((cp, i) => {
        if(!cp.passed && Math.hypot(player.x - cp.x, player.y - cp.y) < 50) {
            cp.passed = true;
            raceData.checkpointsPassed++;
            addFloatingText(cp.x, cp.y, `CHECKPOINT ${i+1}!`, "#0f0");
            spawnParticles(cp.x, cp.y, 20, "#0f0");
        }
    });
    
    // Verificar se completou volta
    if(raceData.checkpointsPassed >= raceData.checkpoints.length) {
        raceData.lap++;
        raceData.checkpointsPassed = 0;
        raceData.checkpoints.forEach(cp => cp.passed = false);
        
        if(raceData.lap > raceData.totalLaps) {
            let time = (raceData.currentTime / 60).toFixed(2);
            if(raceData.currentTime < raceData.bestTime) {
                raceData.bestTime = raceData.currentTime;
                alert(`🏁 CORRIDA COMPLETA!\n\n⭐ NOVO RECORDE: ${time}s`);
            } else {
                alert(`🏁 CORRIDA COMPLETA!\n\nTempo: ${time}s\nRecorde: ${(raceData.bestTime/60).toFixed(2)}s`);
            }
            exitToMenu();
        } else {
            addFloatingText(player.x, player.y - 50, `VOLTA ${raceData.lap}/${raceData.totalLaps}`, "#0ff");
        }
    }
}

// ===== RENDERIZAÇÃO DOS MODOS ESPECIAIS =====
function drawRoguelikeUI() {
    ctx.save();
    ctx.setTransform(1,0,0,1,0,0);
    
    // Painel de informações
    ctx.fillStyle = "rgba(80,0,128,0.8)";
    ctx.fillRect(10, 60, 200, 80);
    ctx.strokeStyle = "#a0f";
    ctx.strokeRect(10, 60, 200, 80);
    
    ctx.fillStyle = "#fff";
    ctx.font = "bold 14px Arial";
    ctx.fillText("🎲 ROGUELIKE MODE", 20, 80);
    
    ctx.font = "12px Arial";
    ctx.fillText(`Sala: ${roguelikeRun.floor}`, 20, 100);
    ctx.fillText(`Upgrades: ${roguelikeRun.permanentUpgrades.length}`, 20, 120);
    
    ctx.restore();
}

function drawTowerDefenseUI() {
    ctx.save();
    ctx.setTransform(1,0,0,1,0,0);
    
    // Painel de informações
    ctx.fillStyle = "rgba(0,128,80,0.8)";
    ctx.fillRect(10, 60, 200, 100);
    ctx.strokeStyle = "#0fa";
    ctx.strokeRect(10, 60, 200, 100);
    
    ctx.fillStyle = "#fff";
    ctx.font = "bold 14px Arial";
    ctx.fillText("🗼 TOWER DEFENSE", 20, 80);
    
    ctx.font = "12px Arial";
    ctx.fillText(`Onda: ${towerDefenseData.wave}`, 20, 100);
    ctx.fillText(`Vidas: ${towerDefenseData.lives}`, 20, 120);
    ctx.fillText(`Dinheiro: $${towerDefenseData.money}`, 20, 140);
    
    // Desenhar caminho dos inimigos
    ctx.strokeStyle = "rgba(255,0,0,0.3)";
    ctx.lineWidth = 30;
    ctx.beginPath();
    towerDefenseData.enemyPath.forEach((p, i) => {
        if(i === 0) ctx.moveTo(p.x - cameraX, p.y);
        else ctx.lineTo(p.x - cameraX, p.y);
    });
    ctx.stroke();
    
    // Desenhar torres
    towerDefenseData.towers.forEach(t => {
        ctx.fillStyle = "rgba(0,255,0,0.5)";
        ctx.beginPath();
        ctx.arc(t.x - cameraX, t.y, t.range, 0, Math.PI*2);
        ctx.fill();
        
        ctx.fillStyle = "#0f0";
        ctx.fillRect(t.x - cameraX - 15, t.y - 15, 30, 30);
        ctx.strokeStyle = "#fff";
        ctx.strokeRect(t.x - cameraX - 15, t.y - 15, 30, 30);
    });
    
    ctx.restore();
}

function drawPuzzleUI() {
    ctx.save();
    ctx.setTransform(1,0,0,1,0,0);
    
    // Painel de informações
    ctx.fillStyle = "rgba(128,80,0,0.8)";
    ctx.fillRect(10, 60, 220, 100);
    ctx.strokeStyle = "#fa0";
    ctx.strokeRect(10, 60, 220, 100);
    
    ctx.fillStyle = "#fff";
    ctx.font = "bold 14px Arial";
    ctx.fillText("🧩 PUZZLE MODE", 20, 80);
    
    ctx.font = "12px Arial";
    ctx.fillText(`Nível: ${puzzleData.level}`, 20, 100);
    ctx.fillText(`Movimentos: ${puzzleData.movesUsed}/${puzzleData.movesLimit}`, 20, 120);
    
    let timeLeft = puzzleData.timeLimit - Math.floor(puzzleData.timeUsed / 60);
    ctx.fillText(`Tempo: ${timeLeft}s`, 20, 140);
    
    let collected = coins.filter(c => c.collected).length;
    ctx.fillText(`Itens: ${collected}/${puzzleData.requiredCollectibles}`, 20, 160);
    
    ctx.restore();
}

function drawRaceUI() {
    ctx.save();
    ctx.setTransform(1,0,0,1,0,0);
    
    // Painel de informações
    ctx.fillStyle = "rgba(0,80,128,0.8)";
    ctx.fillRect(10, 60, 200, 100);
    ctx.strokeStyle = "#0af";
    ctx.strokeRect(10, 60, 200, 100);
    
    ctx.fillStyle = "#fff";
    ctx.font = "bold 14px Arial";
    ctx.fillText("🏁 RACE MODE", 20, 80);
    
    ctx.font = "12px Arial";
    ctx.fillText(`Volta: ${raceData.lap}/${raceData.totalLaps}`, 20, 100);
    ctx.fillText(`Tempo: ${(raceData.currentTime/60).toFixed(2)}s`, 20, 120);
    ctx.fillText(`Checkpoints: ${raceData.checkpointsPassed}/${raceData.checkpoints.length}`, 20, 140);
    
    if(raceData.bestTime < Infinity) {
        ctx.fillText(`Recorde: ${(raceData.bestTime/60).toFixed(2)}s`, 20, 160);
    }
    
    // Desenhar checkpoints
    raceData.checkpoints.forEach((cp, i) => {
        let color = cp.passed ? "#0f0" : "#ff0";
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.arc(cp.x - cameraX, cp.y, 30, 0, Math.PI*2);
        ctx.fill();
        ctx.globalAlpha = 1;
        
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cp.x - cameraX, cp.y, 30, 0, Math.PI*2);
        ctx.stroke();
        
        ctx.fillStyle = "#fff";
        ctx.font = "bold 16px Arial";
        ctx.textAlign = "center";
        ctx.fillText(i + 1, cp.x - cameraX, cp.y + 5);
        ctx.textAlign = "left";
    });
    
    ctx.restore();
}

function openSettings() {
    let html = '<div style="position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); background:rgba(0,0,0,0.95); padding:30px; border-radius:15px; border:2px solid #0af; max-width:500px; z-index:200; box-shadow: 0 0 30px rgba(0,170,255,0.5);">';
    html += '<h2 style="color:#0af; text-align:center; margin-top:0; text-shadow: 0 0 10px #0af;">⚙️ CONFIGURAÇÕES</h2>';
    
    html += '<div style="margin:20px 0;">';
    html += '<div style="margin:15px 0;"><label style="display:flex; justify-content:space-between; align-items:center;"><span>🔊 Volume Geral:</span><input type="range" min="0" max="100" value="100" style="width:200px;"></label></div>';
    html += '<div style="margin:15px 0;"><label style="display:flex; justify-content:space-between; align-items:center;"><span>🎵 Música:</span><input type="range" min="0" max="100" value="80" style="width:200px;"></label></div>';
    html += '<div style="margin:15px 0;"><label style="display:flex; justify-content:space-between; align-items:center;"><span>🔔 Efeitos:</span><input type="range" min="0" max="100" value="100" style="width:200px;"></label></div>';
    html += '<div style="margin:15px 0;"><label style="display:flex; justify-content:space-between; align-items:center;"><span>✨ Partículas:</span><input type="checkbox" checked></label></div>';
    html += '<div style="margin:15px 0;"><label style="display:flex; justify-content:space-between; align-items:center;"><span>📳 Vibração:</span><input type="checkbox" checked></label></div>';
    html += '<div style="margin:15px 0;"><label style="display:flex; justify-content:space-between; align-items:center;"><span>🌈 Efeitos Visuais:</span><input type="checkbox" checked></label></div>';
    html += '<div style="margin:15px 0;"><label style="display:flex; justify-content:space-between; align-items:center;"><span>📊 Mostrar FPS:</span><input type="checkbox"></label></div>';
    html += '<div style="margin:15px 0;"><label style="display:flex; justify-content:space-between; align-items:center;"><span>🗺️ Minimap:</span><input type="checkbox" checked></label></div>';
    html += '</div>';
    
    html += '<button onclick="this.parentElement.remove()" style="width:100%; padding:12px; background:#0af; color:#000; font-weight:bold; border:none; border-radius:8px; cursor:pointer;">FECHAR</button>';
    html += '</div>';
    
    document.body.insertAdjacentHTML('beforeend', html);
}

// ===== FEATURE 86-90: ENHANCED ENEMY BEHAVIORS =====
// Enemies that split when killed
function handleEnemyDeathEffects(enemy, index) {
    // Splitting enemies
    if(enemy.type === 'slime' && enemy.w >= 30) {
        for(let i = 0; i < 2; i++) {
            enemies.push({
                x: enemy.x + (i === 0 ? -20 : 20), y: enemy.y,
                w: 15, h: 15, type: 'slime', dx: (i===0?-3:3),
                startX: enemy.x - 50, range: 100, hp: 1, timer: 0,
                startY: enemy.y, dy: -5, state: 'air'
            });
        }
    }
    
    // Exploding enemies
    if(enemy.type === 'kamikaze' || enemy.type === 'grenade') {
        explosions.push({x: enemy.x, y: enemy.y, timer: 15, r: 5});
        let dist = Math.hypot(player.x - enemy.x, player.y - enemy.y);
        if(dist < 80) takeDamage();
    }
}

// ===== FEATURE 91-95: NEW HAZARDS =====
function spawnPoisonCloud(x, y) {
    hazards.push({type: 'poison_cloud', x: x, y: y, w: 60, h: 60, timer: 300});
}

function updateNewHazards() {
    hazards.forEach(h => {
        if(h.type === 'poison_cloud') {
            h.timer--;
            if(h.timer <= 0) h.remove = true;
            if(rectIntersect(player.x, player.y, player.w, player.h, h.x, h.y, h.w, h.h)) {
                if(frameCount % 60 === 0) {
                    takeDamage();
                    addFloatingText(player.x, player.y, "POISON!", "#0a0");
                }
            }
        }
        if(h.type === 'electric_barrier') {
            h.active = (Math.floor(frameCount / 90) % 2 === 0);
            if(h.active && rectIntersect(player.x, player.y, player.w, player.h, h.x, h.y, h.w, h.h)) {
                takeDamage();
                player.dx = -player.dx * 2;
                addFloatingText(player.x, player.y, "SHOCK!", "#ff0");
            }
        }
        if(h.type === 'wind_zone') {
            if(rectIntersect(player.x, player.y, player.w, player.h, h.x, h.y, h.w, h.h)) {
                player.dx += h.direction * 3;
            }
        }
        if(h.type === 'gravity_zone') {
            if(rectIntersect(player.x, player.y, player.w, player.h, h.x, h.y, h.w, h.h)) {
                player.dy -= 1.5;
            }
        }
        if(h.type === 'dark_zone') {
            // Handled in draw
        }
    });
    hazards = hazards.filter(h => !h.remove);
}

function drawNewHazards() {
    hazards.forEach(h => {
        if(h.type === 'poison_cloud') {
            ctx.fillStyle = `rgba(0, 180, 0, ${0.3 + Math.sin(frameCount*0.05)*0.1})`;
            ctx.beginPath();
            ctx.arc(h.x + h.w/2, h.y + h.h/2, h.w/2, 0, Math.PI*2);
            ctx.fill();
        }
        if(h.type === 'electric_barrier' && h.active) {
            ctx.strokeStyle = "#ff0";
            ctx.lineWidth = 3;
            for(let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.moveTo(h.x, h.y + i * (h.h/5));
                ctx.lineTo(h.x + h.w/2 + (Math.random()-0.5)*20, h.y + (i+0.5) * (h.h/5));
                ctx.lineTo(h.x + h.w, h.y + (i+1) * (h.h/5));
                ctx.stroke();
            }
            ctx.lineWidth = 1;
        }
        if(h.type === 'wind_zone') {
            ctx.fillStyle = "rgba(100,200,255,0.1)";
            ctx.fillRect(h.x, h.y, h.w, h.h);
            // Wind particles
            if(frameCount % 5 === 0) {
                ctx.fillStyle = "rgba(200,220,255,0.5)";
                for(let i = 0; i < 3; i++) {
                    ctx.fillRect(h.x + (frameCount * h.direction * 5 + i*50) % h.w, h.y + Math.random()*h.h, 15, 2);
                }
            }
        }
        if(h.type === 'gravity_zone') {
            ctx.fillStyle = "rgba(150,0,255,0.1)";
            ctx.fillRect(h.x, h.y, h.w, h.h);
            ctx.strokeStyle = "rgba(150,0,255,0.3)";
            ctx.setLineDash([5,5]);
            ctx.strokeRect(h.x, h.y, h.w, h.h);
            ctx.setLineDash([]);
        }
    });
}

// ===== FEATURE 96-100: NEW SHOP ITEMS & UI ADDITIONS =====
// These are added to the existing shopItems array
let extraShopItems = [
    {id:"wallJump", name:"Wall Jump", price:3000, desc:"Pule nas paredes!", type:"skill", icon:"\ud83e\uddd7"},
    {id:"teleport", name:"Teleport", price:4000, desc:"Pressione T para blink", type:"skill", icon:"\u2728"},
    {id:"stomp", name:"Ground Pound", price:2500, desc:"Baixo no ar = Stomp", type:"skill", icon:"\ud83d\udca5"},
    {id:"slideMove", name:"Slide", price:2000, desc:"Ctrl para deslizar", type:"skill", icon:"\ud83c\udfc3"},
    {id:"bulletTime", name:"Bullet Time", price:5000, desc:"Tempo desacelera perto de balas", type:"passive", icon:"\u231b"},
    {id:"homing", name:"Homing Bullets", price:6000, desc:"Balas rastreiam inimigos", type:"passive", icon:"\ud83c\udfaf"},
    {id:"piercing", name:"Piercing Shot", price:4500, desc:"Balas atravessam inimigos", type:"passive", icon:"\ud83d\udca8"},
    {id:"explosive_shot", name:"Explosive Bullets", price:7000, desc:"Balas explodem no impacto", type:"passive", icon:"\ud83d\udca3"},
    {id:"ricochet", name:"Ricochet", price:3500, desc:"Balas ricocheteiam", type:"passive", icon:"\u21a9\ufe0f"},
    {id:"minimap", name:"Minimap", price:1000, desc:"Minimapa no canto", type:"passive", icon:"\ud83d\uddfa\ufe0f"},
    {id:"hpBars", name:"HP Bars", price:500, desc:"Barras de HP nos inimigos", type:"passive", icon:"\ud83d\udcca"},
    {id:"trailLightning", name:"Trilha Raio", price:3000, desc:"Efeito visual el\u00e9trico", type:"cosmetic", icon:"\u26a1"},
    {id:"trailIce", name:"Trilha Gelo", price:3000, desc:"Efeito visual gelado", type:"cosmetic", icon:"\u2744\ufe0f"},
    {id:"trailPortal", name:"Trilha Portal", price:4000, desc:"Efeito visual dimensional", type:"cosmetic", icon:"\ud83c\udf00"},
    {id:"auraFlame", name:"Aura Chamas", price:5000, desc:"Chamas ao redor", type:"cosmetic", icon:"\ud83d\udd25"},
    {id:"auraStar", name:"Aura Estrelas", price:5000, desc:"Estrelas ao redor", type:"cosmetic", icon:"\ud83c\udf1f"},
    {id:"skinPixel", name:"Skin Pixel Art", price:4000, desc:"Estilo retro", type:"cosmetic", icon:"\ud83d\udc7e"},
    {id:"skinGalaxy", name:"Skin Gal\u00e1xia", price:6000, desc:"Visual c\u00f3smico", type:"cosmetic", icon:"\ud83c\udf0c"},
    {id:"skinCrystal", name:"Skin Cristal", price:5500, desc:"Transparente brilhante", type:"cosmetic", icon:"\ud83d\udc8e"},
    {id:"skinVoid", name:"Skin Void", price:8000, desc:"Escurid\u00e3o total", type:"cosmetic", icon:"\ud83d\udd73\ufe0f"},
];

// Merge extra items
shopItems.push(...extraShopItems);

// ===== INTEGRATION: Hook into existing update/draw =====
let _originalUpdate = update;
update = function() {
    // Wall collision check
    checkWallCollision();
    
    // Update slide
    updateSlide();
    
    // Teleport cooldown
    if(teleportCooldown > 0) teleportCooldown--;
    
    // Stomp shockwave animation
    if(stompActive) {
        stompShockwaveRadius += 8;
        if(stompShockwaveRadius > 150) stompActive = false;
    }
    
    // Stomp landing check
    if(isStomping && player.dy <= 0) stompLand();
    
    // Call original update
    _originalUpdate();
    
    // New systems
    updateKillStreak();
    updatePowerups();
    updateTreasureChests();
    updateAchievementDisplay();
    updateAfterimages();
    updateNewCharacterAbilities();
    updateWeather();
    updateNewHazards();
    checkBulletTime();
    
    // Survival mode
    updateSurvival();
    
    // Speed run timer
    if(speedRunActive) speedRunTimer++;
    
    // Achievement checks
    let world = Math.floor((currentPhase-1)/10) + 1;
    checkAchievement('reach_world5', world >= 5);
    checkAchievement('reach_world10', world >= 10);
    checkAchievement('reach_world20', world >= 20);
    checkAchievement('reach_world30', world >= 30);
    checkAchievement('collect_1000', coinsTotal >= 1000);
    checkAchievement('collect_10000', coinsTotal >= 10000);
    if(player.combo >= 5) checkAchievement('combo_5', true);
    if(player.combo >= 10) checkAchievement('combo_10', true);
    if(player.combo >= 20) checkAchievement('combo_20', true);
    
    // Combo multiplier
    comboMultiplier = 1 + Math.floor(player.combo / 5) * 0.5;
};

let _originalDraw = draw;
draw = function() {
    _originalDraw();
    
    // Draw new elements on top
    ctx.save();
    let shakeX = (Math.random()-0.5) * screenShake;
    let shakeY = (Math.random()-0.5) * screenShake;
    ctx.translate(-cameraX + shakeX, shakeY);
    
    drawAfterimages();
    drawTreasureChests();
    drawEnemyHPBars();
    drawNewHazards();
    drawWeatherEffects();
    
    // Stomp shockwave visual
    if(stompActive) {
        ctx.strokeStyle = `rgba(255, 170, 0, ${1 - stompShockwaveRadius/150})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(player.x + player.w/2, player.y + player.h, stompShockwaveRadius, 0, Math.PI*2);
        ctx.stroke();
        ctx.lineWidth = 1;
    }
    
    // Shadow character invisibility
    if(selectedCharacter === 'shadow_hero' && player.shadowInvisible) {
        // Draw outline only
        ctx.strokeStyle = "rgba(255,255,255,0.3)";
        ctx.strokeRect(player.x, player.y, player.w, player.h);
    }
    
    ctx.restore();
    
    // HUD overlays (screen space)
    drawMinimap();
    drawProgressBar();
    drawXPBar();
    drawAchievementPopup();
    
    // ===== RENDERIZAÇÃO DOS MODOS ESPECIAIS =====
    if(roguelikeMode) drawRoguelikeUI();
    if(towerDefenseMode) drawTowerDefenseUI();
    if(puzzleMode) drawPuzzleUI();
    if(raceMode) drawRaceUI();
    
    // ===== UPDATE 16.0: NOVOS EFEITOS VISUAIS =====
    
    // Particle Trails
    if(player.dx !== 0 || player.dy !== 0) {
        if(frameCount % 3 === 0) {
            particles.push({
                x: player.x + player.w/2,
                y: player.y + player.h/2,
                dx: -player.dx * 0.3,
                dy: -player.dy * 0.3,
                life: 20,
                color: rageMode ? '#f00' : stealthMode ? '#808' : '#0ff',
                size: 4
            });
        }
    }
    
    // Rage Mode Visual
    if(rageMode) {
        ctx.save();
        ctx.setTransform(1,0,0,1,0,0);
        ctx.fillStyle = "rgba(255, 0, 0, 0.1)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
    }
    
    // Stealth Mode Visual
    if(stealthMode) {
        ctx.save();
        ctx.globalAlpha = 0.3;
        ctx.fillStyle = player.color || "#0f0";
        ctx.fillRect(player.x, player.y, player.w, player.h);
        ctx.globalAlpha = 1;
        ctx.restore();
    }
    
    // Fire Aura Visual
    if(fireAuraActive) {
        ctx.save();
        ctx.strokeStyle = "#f80";
        ctx.lineWidth = 3;
        ctx.shadowBlur = 20;
        ctx.shadowColor = "#f80";
        for(let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.arc(player.x + player.w/2, player.y + player.h/2, 40 + i * 15 + Math.sin(frameCount * 0.1 + i) * 5, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.shadowBlur = 0;
        ctx.lineWidth = 1;
        ctx.restore();
    }
    
    // Clone Army Visual
    cloneArmy.forEach(clone => {
        ctx.save();
        ctx.globalAlpha = 0.6;
        ctx.fillStyle = "#0ff";
        ctx.fillRect(clone.x, clone.y, 20, 30);
        ctx.globalAlpha = 1;
        ctx.restore();
    });
    
    // Charge Shot Indicator
    if(isCharging && chargeLevel > 0) {
        ctx.save();
        ctx.setTransform(1,0,0,1,0,0);
        let chargePercent = chargeLevel / 60;
        ctx.fillStyle = `rgba(255, ${255 * (1 - chargePercent)}, 0, 0.7)`;
        ctx.fillRect(canvas.width/2 - 50, canvas.height - 30, 100 * chargePercent, 10);
        ctx.strokeStyle = "#fff";
        ctx.strokeRect(canvas.width/2 - 50, canvas.height - 30, 100, 10);
        ctx.restore();
    }
    
    // Dash Cooldown Indicator
    if(dashCooldown > 0) {
        ctx.save();
        ctx.setTransform(1,0,0,1,0,0);
        ctx.fillStyle = "rgba(0, 255, 255, 0.5)";
        ctx.fillRect(20, canvas.height - 50, (60 - dashCooldown) * 2, 8);
        ctx.strokeStyle = "#0ff";
        ctx.strokeRect(20, canvas.height - 50, 120, 8);
        ctx.fillText("DASH", 25, canvas.height - 55);
        ctx.restore();
    }
    
    // Spin Attack Cooldown
    if(spinAttackCooldown > 0) {
        ctx.save();
        ctx.setTransform(1,0,0,1,0,0);
        ctx.fillStyle = "rgba(255, 255, 0, 0.5)";
        ctx.fillRect(20, canvas.height - 70, (120 - spinAttackCooldown), 8);
        ctx.strokeStyle = "#ff0";
        ctx.strokeRect(20, canvas.height - 70, 120, 8);
        ctx.fillText("SPIN", 25, canvas.height - 75);
        ctx.restore();
    }
    
    // Stealth Timer
    if(stealthMode) {
        ctx.save();
        ctx.setTransform(1,0,0,1,0,0);
        ctx.fillStyle = "rgba(128, 0, 128, 0.7)";
        ctx.fillRect(canvas.width/2 - 75, 20, (stealthTimer / 300) * 150, 15);
        ctx.strokeStyle = "#808";
        ctx.strokeRect(canvas.width/2 - 75, 20, 150, 15);
        ctx.fillStyle = "#fff";
        ctx.font = "12px Arial";
        ctx.textAlign = "center";
        ctx.fillText("STEALTH", canvas.width/2, 32);
        ctx.textAlign = "left";
        ctx.restore();
    }

    // Active powerup indicators
    if(activePowerups.length > 0) {
        ctx.save();
        ctx.setTransform(1,0,0,1,0,0);
        activePowerups.forEach((p, i) => {
            if(!p || !p.type) return; // Verificação de segurança
            let alpha = p.timer / p.maxTimer;
            ctx.fillStyle = `rgba(255,255,255,${alpha * 0.8})`;
            ctx.font = "10px Arial";
            let label = p.type.replace(/_/g,' ').toUpperCase();
            ctx.fillText(label + " " + Math.ceil(p.timer/60) + "s", canvas.width - 130, 60 + i * 14);
        });
        ctx.restore();
    }
};

// ===== HOOK: Enhanced keyboard for new features =====
let _origKeyDown = window.onkeydown;
window.addEventListener("keydown", function(e) {
    if(gameState !== "PLAYING" || isPaused || player.trappedTimer > 0) return;
    
    // Wall Jump (Up/Space when touching wall)
    if((e.key === "ArrowUp" || e.key === " ") && playerTouchingWall && skills.wallJump) {
        performWallJump();
    }
    
    // Teleport (T)
    if(e.key === "t" || e.key === "T") {
        if(skills.teleport) performTeleport();
    }
    
    // Stomp (Down while airborne)
    if(e.key === "ArrowDown" && player.dy > 0 && player.jumps > 0 && skills.stomp) {
        performStomp();
    }
    
    // Slide (Ctrl)
    if(e.key === "Control" && skills.slideMove) {
        performSlide();
    }
    
    // Bullet Time manual (B)
    if(e.key === "b" || e.key === "B") {
        if(skills.bulletTime) {
            bulletTimeTimer = 120;
        }
    }
    
    // Nuke enemies cheat (already exists as K, but add killstreak tracking)
    if(e.key === "k" || e.key === "K") {
        enemies.forEach(en => onEnemyKill(en.x, en.y));
    }
    
    // Toggle minimap (Tab)
    if(e.key === "Tab") {
        e.preventDefault();
        showMinimap = !showMinimap;
    }
    
    // Quick powerup test (only in GOD mode)
    if(difficultyMode === "GOD") {
        if(e.key === "1") activatePowerup('invincibility');
        if(e.key === "2") activatePowerup('doubledmg');
        if(e.key === "3") activatePowerup('speedburst');
        if(e.key === "4") activatePowerup('coinrain');
        if(e.key === "5") activatePowerup('explosive');
        if(e.key === "6") activatePowerup('rage');
        if(e.key === "7") activatePowerup('ghostmode');
        if(e.key === "8") activatePowerup('megamagnet');
        if(e.key === "9") activatePowerup('heal_full');
        if(e.key === "0") activatePowerup('timewarp');
    }
});

// ===== HOOK: Enhanced enemy kill tracking =====
let _origEnemySplice = Array.prototype.splice;

// ===== HOOK: Level generation - add treasure chests, new hazards =====
let _originalLoadPhase = loadPhase;
loadPhase = function(num) {
    treasureChests = [];
    activePowerups = [];
    activePowerUps = [];
    afterimages = [];
    isStomping = false;
    stompActive = false;
    isSliding = false;
    player.phoenixUsed = false;
    player.shadowInvisible = false;
    
    _originalLoadPhase(num);
    
    levelLength = goal.x || 3000;
    
    // Add treasure chests (Feature 26-30)
    let chestCount = 2 + Math.floor(Math.random() * 3);
    if(selectedCharacter === 'pirate_hero') chestCount *= 2;
    if(selectedCharacter === 'lucky_cat') chestCount = Math.floor(chestCount * 1.5);
    for(let i = 0; i < chestCount; i++) {
        let cx = 200 + Math.random() * (levelLength - 400);
        let cy = 250 + Math.random() * 100;
        spawnTreasureChest(cx, cy);
    }
    
    // Add new hazards (Feature 91-95)
    let world = Math.floor((num-1)/10) + 1;
    
    // Poison clouds
    if(world >= 3) {
        let cloudCount = Math.floor(Math.random() * 3);
        for(let i = 0; i < cloudCount; i++) {
            let cx = 300 + Math.random() * (levelLength - 600);
            let cy = 200 + Math.random() * 200;
            hazards.push({type: 'poison_cloud', x: cx, y: cy, w: 60, h: 60, timer: 99999});
        }
    }
    
    // Electric barriers
    if(world >= 5) {
        let barrierCount = Math.floor(Math.random() * 2);
        for(let i = 0; i < barrierCount; i++) {
            let bx = 500 + Math.random() * (levelLength - 1000);
            hazards.push({type: 'electric_barrier', x: bx, y: 250, w: 20, h: 150, active: true});
        }
    }
    
    // Wind zones
    if(world >= 4) {
        let windCount = Math.floor(Math.random() * 2);
        for(let i = 0; i < windCount; i++) {
            let wx = 400 + Math.random() * (levelLength - 800);
            hazards.push({type: 'wind_zone', x: wx, y: 100, w: 200, h: 300, direction: Math.random() > 0.5 ? 1 : -1});
        }
    }
    
    // Gravity zones
    if(world >= 7) {
        let gCount = Math.floor(Math.random() * 2);
        for(let i = 0; i < gCount; i++) {
            let gx = 500 + Math.random() * (levelLength - 1000);
            hazards.push({type: 'gravity_zone', x: gx, y: 200, w: 150, h: 200});
        }
    }
    
    // Powerup spawns (Feature 31-35)
    let pwCount = 1 + Math.floor(Math.random() * 2);
    for(let i = 0; i < pwCount; i++) {
        let px = 300 + Math.random() * (levelLength - 600);
        let py = 250 + Math.random() * 100;
        let type = powerupTypesOld[Math.floor(Math.random() * powerupTypesOld.length)];
        items.push({x: px, y: py, w: 20, h: 20, type: 'powerup_' + type});
    }
};

// ===== HOOK: Enhanced shoot for new bullet types =====
let _origShoot = shoot;
shoot = function() {
    let type = 'normal';
    let speed = 12;
    let life = 50;
    
    if(selectedCharacter === 'freezer') type = 'ice';
    if(selectedCharacter === 'pyro') type = 'fire';
    if(selectedCharacter === 'sniper') { type = 'sniper'; speed = 20; life = 100; }
    if(selectedCharacter === 'archer') { speed = 18; life = 80; }
    if(selectedCharacter === 'wizard') type = 'magic';
    
    if(skills.homing) type = 'homing';
    if(skills.explosive_shot) type = 'explosive';
    if(skills.piercing) type = 'piercing';
    
    let bullet = {x:player.x+15, y:player.y+10, w:8, h:4, dx:player.facing*speed, fromPlayer:true, life:life, type:type};
    
    // Wizard shoots 3 types
    if(selectedCharacter === 'wizard') {
        let types = ['fire', 'ice', 'magic'];
        for(let i = 0; i < 3; i++) {
            bullets.push({x:player.x+15, y:player.y+10, w:8, h:4, dx:player.facing*speed, dy:(i-1)*2, fromPlayer:true, life:life, type:types[i]});
        }
    } else {
        bullets.push(bullet);
    }
    
    // Ricochet flag
    if(skills.ricochet) {
        bullets[bullets.length-1].ricochet = 3;
    }
};

// ===== HOOK: Enhanced item collection =====
let _origCollideItems = null;
// Override item collision to handle new powerup items
let checkItemCollisions = function() {
    for(let i = items.length - 1; i >= 0; i--) {
        let it = items[i];
        if(collide(player, it)) {
            if(it.type === 'shield') {
                player.hasShield = true;
                addFloatingText(it.x, it.y, "SHIELD!", "#0ff");
            } else if(it.type === 'speed') {
                player.speedBoost += 3;
                addFloatingText(it.x, it.y, "SPEED!", "#ff0");
            } else if(it.type.startsWith('powerup_')) {
                let pwType = it.type.replace('powerup_', '');
                activatePowerup(pwType);
            }
            spawnParticles(it.x, it.y, 10, "#fff");
            items.splice(i, 1);
        }
    }
};

// Add the item check to the update function
let _existingUpdate = update;
update = function() {
    _existingUpdate();
    checkItemCollisions();
};

// ===== FEATURES SUMMARY (numbered list of all 100) =====
/*
1. Wall Jump - pule nas paredes
2. Wall Slide - deslize nas paredes
3. Wall Cling - agarre nas paredes
4. Stomp/Ground Pound - esmague no chão
5. Stomp Shockwave - onda de choque ao stompar
6. Teleport/Blink - pressione T para teleportar
7. Slide - pressione Ctrl para deslizar
8. Bullet Time automático - tempo desacelera perto de balas
9. Bullet Time manual - pressione B
10. Ricochet bullets - balas ricocheteiam
11. Homing missiles - balas rastreiam inimigos
12. Explosive bullets - balas explodem
13. Piercing bullets - balas atravessam
14. XP System - ganhe XP ao matar
15. Level Up System - suba de nível com bônus
16. Kill Streak System - combos de kills consecutivos
17. Kill Streak Bonuses - bônus por streaks
18. Achievement: Primeiro Sangue
19. Achievement: Combo Master
20. Achievement: Combo God
21. Achievement: Insane Combo
22. Achievement: Explorador
23. Achievement: Veterano
24. Achievement: Lendário
25. Achievement: Infinito
26. Achievement: Milionário
27. Achievement: Bilionário
28. Achievement: Perfeito
29. Achievement: Speed Demon
30. Achievement: Caçador
31. Achievement: Exterminador
32. Achievement: Parkour
33. Achievement: Mario Style
34. Achievement: Sobrevivente
35. Achievement: Imortal
36. Achievement: Boss Slayer
37. Achievement: Blink Master
38. Achievement: Killing Spree
39. Achievement: Colecionador
40. Achievement: Nível Máximo
41. Achievement: Tesouro
42. Treasure Chests (comuns e raros)
43. Powerup: Invincibility
44. Powerup: Double Damage
45. Powerup: Speed Burst
46. Powerup: Coin Rain
47. Powerup: Time Warp
48. Powerup: Mega Magnet
49. Powerup: Explosive Mode
50. Powerup: Ghost Mode
51. Powerup: Rage Mode
52. Powerup: Size Big
53. Powerup: Size Tiny
54. Powerup: Full Heal
55. Dynamic Lightning (durante chuva)
56. Tornado event
57. Afterimages (trail visual ao correr rápido)
58. Enemy HP Bars
59. Minimap
60. Level Progress Bar
61. XP Bar display
62. Kill Streak display
63. Speed Run Timer mode
64. Survival Mode
65. Survival Waves
66. Boss Rush Mode
67. Personagem: Samurai (dash attack)
68. Personagem: Astronaut (low gravity)
69. Personagem: Phoenix (revive)
70. Personagem: Shadow (invisível parado)
71. Personagem: Berserker (rage com dano)
72. Personagem: Alchemist (mais moedas)
73. Personagem: Archer (flechas rápidas)
74. Personagem: Pirate (mais tesouros)
75. Personagem: DJ (stun sonoro)
76. Personagem: Wizard (multi-spell)
77. Personagem: Robot (auto-repair)
78. Personagem: Dragon Rider (dragão aliado)
79. Personagem: Time Lord (aura lenta)
80. Personagem: Lucky Cat (sorte+)
81. Personagem: Meteor Knight (meteoro)
82. Poison Cloud hazard
83. Electric Barrier hazard
84. Wind Zone hazard
85. Gravity Zone hazard
86. Slimes que dividem ao morrer
87. Inimigos Kamikaze que explodem
88. Shop: Wall Jump
89. Shop: Teleport
90. Shop: Ground Pound
91. Shop: Slide
92. Shop: Bullet Time
93. Shop: Homing Bullets
94. Shop: Piercing Shot
95. Shop: Explosive Bullets
96. Shop: Ricochet
97. Shop: Minimap toggle
98. Shop: HP Bars toggle
99. Shop cosmetics: Trilhas Raio/Gelo/Portal
100. Shop cosmetics: Auras Chama/Estrela + Skins Pixel/Galaxy/Crystal/Void
101. GOD Mode powerup hotkeys (1-0)
102. Combo Multiplier for coins
103. Achievement popup display
104. Enhanced weather system
*/

console.log("UPDATE 9.0 MEGA EXPANSION loaded! 100+ cool things added.");

// ========================================
// 🏙️ UPDATE 15.0: SISTEMA DE CIDADE COMPLETO
// ========================================

console.log("🏙️ Carregando Sistema de Cidade...");

// NPCs da cidade (20 NPCs únicos + UPDATE 17.0)
const CITY_NPCS = {
    prefeito: {id: 'prefeito', name: 'Prefeito Marcus', icon: '🎩', x: 500, y: 350, color: '#f80',
        dialogues: {first: "Bem-vindo à nossa cidade, aventureiro! Sou o Prefeito Marcus.", greeting: "Olá novamente! Como posso ajudar?", quest: "Temos um problema com monstros na floresta. Pode nos ajudar?", complete: "Excelente trabalho! A cidade está em dívida com você."},
        hasQuest: true, hasShop: false},
    guarda: {id: 'guarda', name: 'Capitão Silva', icon: '🛡️', x: 800, y: 350, color: '#08f',
        dialogues: {first: "Sou o Capitão Silva, responsável pela segurança da cidade.", greeting: "Tudo tranquilo por aqui, aventureiro.", quest: "Preciso que você patrulhe as áreas perigosas.", complete: "Bom trabalho, soldado!"},
        hasQuest: true, hasShop: false},
    mercador: {id: 'mercador', name: 'João Mercador', icon: '💰', x: 1200, y: 350, color: '#fd0',
        dialogues: {first: "Bem-vindo à minha loja! Tenho os melhores itens!", greeting: "Olá! Quer ver meus produtos?", shop: "Veja meus itens especiais!"},
        hasQuest: false, hasShop: true,
        shopItems: [{name: 'Poção de Vida', price: 50, type: 'consumable'}, {name: 'Poção de Velocidade', price: 100, type: 'consumable'}, {name: 'Poção de Força', price: 150, type: 'consumable'}]},
    ferreiro: {id: 'ferreiro', name: 'Brutus Ferreiro', icon: '🔨', x: 4200, y: 350, color: '#f40',
        dialogues: {first: "Sou Brutus, o melhor ferreiro da região!", greeting: "Precisa de equipamento de qualidade?", shop: "Veja minhas armas e armaduras!"},
        hasQuest: true, hasShop: true,
        shopItems: [{name: 'Espada de Ferro', price: 300, type: 'weapon'}, {name: 'Armadura Leve', price: 400, type: 'armor'}]},
    // ===== UPDATE 17.0: NOVOS NPCs =====
    pescador: {id: 'pescador', name: 'Velho Pescador', icon: '🎣', x: 2900, y: 350, color: '#0af',
        dialogues: {first: "Ah, um novo rosto! Gosta de pescar?", greeting: "O rio está cheio de peixes hoje!", shop: "Quer comprar uma vara de pesca?"},
        hasQuest: false, hasShop: true, hasSpecial: 'fishing',
        shopItems: [{name: 'Vara de Pesca', price: 300, type: 'tool', id: 'fishing_rod'}]},
    corretor: {id: 'corretor', name: 'Corretor de Imóveis', icon: '🏠', x: 2600, y: 350, color: '#8B4513',
        dialogues: {first: "Procurando uma casa? Tenho a oferta perfeita!", greeting: "Interessado em comprar uma propriedade?", shop: "Veja nossas casas disponíveis!"},
        hasQuest: false, hasShop: true, hasSpecial: 'housing',
        shopItems: [{name: 'Casa Pequena', price: 5000, type: 'property', id: 'house'}]},
    mestre_expedicoes: {id: 'mestre_expedicoes', name: 'Mestre das Expedições', icon: '🗺️', x: 3500, y: 350, color: '#a52',
        dialogues: {first: "Busca aventura e riquezas? Posso enviar seus heróis em expedições!", greeting: "Pronto para uma nova expedição?", info: "Envie heróis em missões que duram tempo real!"},
        hasQuest: false, hasShop: false, hasSpecial: 'expeditions'},
    lojista_moveis: {id: 'lojista_moveis', name: 'Lojista de Móveis', icon: '🪑', x: 3200, y: 350, color: '#D2691E',
        dialogues: {first: "Precisa decorar sua casa? Tenho os melhores móveis!", greeting: "Veja minha coleção de móveis!", shop: "Móveis de qualidade para sua casa!"},
        hasQuest: false, hasShop: true, hasSpecial: 'furniture',
        shopItems: furnitureShop}
};

// Quests da cidade
const CITY_QUESTS = {
    welcome: {id: 'welcome', name: 'Bem-vindo à Cidade', description: 'Fale com 5 NPCs diferentes', type: 'main', giver: 'prefeito', progress: 0, target: 5, reward: {coins: 500, xp: 50}, completed: false, active: false},
    monster_problem: {id: 'monster_problem', name: 'Problema com Monstros', description: 'Mate 20 inimigos em qualquer fase', type: 'main', giver: 'prefeito', progress: 0, target: 20, reward: {coins: 1000, xp: 100, talentPoints: 1}, completed: false, active: false},
    treasure_collector: {id: 'treasure_collector', name: 'Coletor de Tesouros', description: 'Colete 100 moedas', type: 'main', giver: 'prefeito', progress: 0, target: 100, reward: {coins: 200}, completed: false, active: false}
};

// Prédios da cidade
const CITY_BUILDINGS = [
    {id: 'house1', x: 2600, y: 300, w: 150, h: 100, type: 'house', name: 'Casa do Fazendeiro'},
    {id: 'house2', x: 2900, y: 300, w: 150, h: 100, type: 'house', name: 'Casa do Pescador'},
    {id: 'shop1', x: 1100, y: 280, w: 200, h: 150, type: 'shop', name: 'Loja Geral'},
    {id: 'building1', x: 4100, y: 200, w: 250, h: 250, type: 'building', name: 'Ferraria', floors: 2}
];

// Entrar na cidade
function enterCity() {
    console.log("🏙️ Entrando na cidade...");
    inCity = true;
    gameState = "PLAYING";
    isPaused = false;
    document.getElementById("menuScreen").classList.add("hidden");
    document.getElementById("ui-overlay").classList.remove("hidden");
    canvas.classList.remove("hidden");
    loadCity();
    if(!gameLoopId) startLoop();
}

// Carregar estrutura da cidade
function loadCity() {
    platforms = []; spikes = []; coins = []; enemies = []; bullets = []; hazards = []; particles = []; items = []; cityNPCs = [];
    player.x = 100; player.y = 300; player.dx = 0; player.dy = 0; player.jumps = 0; cameraX = 0;
    
    // Criar chão da cidade (5000 pixels)
    platforms.push({x: 0, y: 400, w: 5000, h: 50, type: 'static'});
    
    // Plataformas para prédios
    platforms.push({x: 400, y: 350, w: 200, h: 20, type: 'static'});
    for(let i = 0; i < 5; i++) {
        let x = 1100 + (i * 280);
        platforms.push({x: x, y: 280, w: 200, h: 20, type: 'static'});
        platforms.push({x: x + 50, y: 200, w: 100, h: 20, type: 'static'});
    }
    for(let i = 0; i < 10; i++) platforms.push({x: 2600 + (i * 150), y: 300, w: 120, h: 20, type: 'static'});
    platforms.push({x: 4100, y: 350, w: 250, h: 20, type: 'static'});
    platforms.push({x: 4100, y: 250, w: 250, h: 20, type: 'static'});
    
    // Spawnar NPCs
    for(let npcId in CITY_NPCS) {
        const npcData = CITY_NPCS[npcId];
        cityNPCs.push({...npcData, w: 30, h: 30, met: false});
    }
    
    // Decorações
    for(let i = 0; i < 20; i++) particles.push({x: Math.random() * 5000, y: 380, type: 'tree', life: 9999, dx: 0, dy: 0});
    for(let i = 0; i < 15; i++) particles.push({x: 300 + (i * 320), y: 320, type: 'lamp', life: 9999, dx: 0, dy: 0});
    
    // Carregar quests
    const saved = JSON.parse(localStorage.getItem("cityQuests") || "{}");
    for(let questId in CITY_QUESTS) {
        cityQuests[questId] = saved[questId] || {...CITY_QUESTS[questId]};
    }
    
    console.log("✅ Cidade carregada!");
}

// Verificar interação com NPCs
function checkNPCInteraction() {
    if(!inCity) return;
    
    // ===== MOVIMENTO DO PERSONAGEM NA CIDADE =====
    const citySpeed = 5;
    
    if(keys["ArrowLeft"] || keys["a"] || keys["A"]) {
        player.x -= citySpeed;
    }
    if(keys["ArrowRight"] || keys["d"] || keys["D"]) {
        player.x += citySpeed;
    }
    
    // Limitar movimento dentro da cidade (0 a 5000)
    if(player.x < 50) player.x = 50;
    if(player.x > 4950) player.x = 4950;
    
    // Atualizar câmera para seguir o personagem
    cameraX = player.x - canvas.width/2;
    if(cameraX < 0) cameraX = 0;
    if(cameraX > 5000 - canvas.width) cameraX = 5000 - canvas.width;
    
    // ===== INTERAÇÃO COM NPCs =====
    for(let npc of cityNPCs) {
        const dist = Math.hypot(player.x - npc.x, player.y - npc.y);
        if(dist < 80) {
            if(!cityDialogueActive) addFloatingText(npc.x, npc.y - 40, "Pressione E", "#0ff");
            if(keys["e"] || keys["E"]) {
                openNPCDialogue(npc);
                keys["e"] = false; keys["E"] = false;
            }
            return;
        }
    }
}

// Abrir diálogo com NPC
function openNPCDialogue(npc) {
    console.log("🗨️ Abrindo diálogo com:", npc.name);
    cityDialogueActive = true;
    currentNPC = npc;
    isPaused = true;
    if(!npc.met) {
        npc.met = true;
        cityProgress.npcsMetCount++;
        if(cityQuests.welcome && cityQuests.welcome.active) {
            cityQuests.welcome.progress++;
            if(cityQuests.welcome.progress >= cityQuests.welcome.target) completeQuest('welcome');
        }
    }
    createDialogueWindow(npc);
}

// Criar janela de diálogo
function createDialogueWindow(npc) {
    console.log("📝 Criando janela de diálogo para:", npc);
    
    const overlay = document.createElement('div');
    overlay.id = 'dialogue-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);display:flex;justify-content:center;align-items:center;z-index:10000;';
    
    const window = document.createElement('div');
    window.style.cssText = `background:linear-gradient(135deg,#2a2a2a,#1a1a1a);border:3px solid ${npc.color};border-radius:15px;padding:20px;max-width:500px;width:90%;box-shadow:0 0 30px ${npc.color};`;
    
    const header = document.createElement('div');
    header.style.cssText = 'display:flex;align-items:center;margin-bottom:15px;';
    header.innerHTML = `<div style="font-size:48px;margin-right:15px;">${npc.icon}</div><div><div style="font-size:20px;font-weight:bold;color:${npc.color};">${npc.name}</div><div style="font-size:12px;color:#aaa;">${npc.id || 'NPC'}</div></div>`;
    
    const dialogue = npc.met ? (npc.dialogues.greeting || "Olá!") : (npc.dialogues.first || "Olá, aventureiro!");
    const text = document.createElement('div');
    text.style.cssText = 'color:#fff;font-size:16px;margin-bottom:20px;line-height:1.5;';
    text.textContent = dialogue;
    
    const buttons = document.createElement('div');
    buttons.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;';
    
    const talkBtn = document.createElement('button');
    talkBtn.textContent = '💬 Conversar';
    talkBtn.style.cssText = 'flex:1;padding:10px;font-size:14px;';
    talkBtn.onclick = () => { text.textContent = npc.dialogues.greeting || "Olá!"; };
    
    if(npc.hasQuest) {
        const questBtn = document.createElement('button');
        questBtn.textContent = '📜 Quest';
        questBtn.style.cssText = 'flex:1;padding:10px;font-size:14px;background:#f80;';
        questBtn.onclick = () => showQuestInfo(npc);
        buttons.appendChild(questBtn);
    }
    
    if(npc.hasShop) {
        const shopBtn = document.createElement('button');
        shopBtn.textContent = '🛒 Loja';
        shopBtn.style.cssText = 'flex:1;padding:10px;font-size:14px;background:#0a0;';
        shopBtn.onclick = () => openNPCShop(npc);
        buttons.appendChild(shopBtn);
    }
    
    // ===== BOTÕES ESPECIAIS DO HUB =====
    if(npc.hasSpecial === 'fishing') {
        const fishBtn = document.createElement('button');
        fishBtn.textContent = '🎣 Pescar';
        fishBtn.style.cssText = 'flex:1;padding:10px;font-size:14px;background:#0af;';
        fishBtn.onclick = () => { closeDialogue(); startFishing(); };
        buttons.appendChild(fishBtn);
    }
    
    if(npc.hasSpecial === 'housing') {
        const houseBtn = document.createElement('button');
        houseBtn.textContent = playerHouse.owned ? '🏠 Entrar' : '🏠 Comprar (5000💰)';
        houseBtn.style.cssText = 'flex:1;padding:10px;font-size:14px;background:#8B4513;';
        houseBtn.onclick = () => { closeDialogue(); enterPlayerHouse(); };
        buttons.appendChild(houseBtn);
    }
    
    if(npc.hasSpecial === 'expeditions') {
        const expBtn = document.createElement('button');
        expBtn.textContent = '🗺️ Expedições';
        expBtn.style.cssText = 'flex:1;padding:10px;font-size:14px;background:#a52;';
        expBtn.onclick = () => { closeDialogue(); openExpeditionMenu(); };
        buttons.appendChild(expBtn);
    }
    
    if(npc.hasSpecial === 'furniture') {
        const furnBtn = document.createElement('button');
        furnBtn.textContent = '🪑 Móveis';
        furnBtn.style.cssText = 'flex:1;padding:10px;font-size:14px;background:#D2691E;';
        furnBtn.onclick = () => { closeDialogue(); buyFurniture(); };
        buttons.appendChild(furnBtn);
    }
    
    const exitBtn = document.createElement('button');
    exitBtn.textContent = '❌ Sair';
    exitBtn.style.cssText = 'flex:1;padding:10px;font-size:14px;background:#a00;';
    exitBtn.onclick = closeDialogue;
    
    buttons.appendChild(talkBtn);
    buttons.appendChild(exitBtn);
    window.appendChild(header);
    window.appendChild(text);
    window.appendChild(buttons);
    overlay.appendChild(window);
    document.body.appendChild(overlay);
    
    console.log("✅ Janela de diálogo criada!");
}

// Fechar diálogo
function closeDialogue() {
    const overlay = document.getElementById('dialogue-overlay');
    if(overlay) overlay.remove();
    cityDialogueActive = false;
    currentNPC = null;
    isPaused = false;
    saveCityProgress();
}

// Mostrar info da quest
function showQuestInfo(npc) {
    let quest = null;
    for(let qId in cityQuests) {
        if(cityQuests[qId].giver === npc.id && !cityQuests[qId].completed) {
            quest = cityQuests[qId];
            break;
        }
    }
    if(!quest) { alert("Não tenho quests disponíveis no momento."); return; }
    const accept = confirm(`Quest: ${quest.name}\n\n${quest.description}\n\nProgresso: ${quest.progress}/${quest.target}\n\nRecompensa: ${quest.reward.coins} moedas, ${quest.reward.xp} XP\n\nAceitar quest?`);
    if(accept) { quest.active = true; alert("Quest aceita! Boa sorte!"); saveCityProgress(); }
}

// Abrir loja do NPC
function openNPCShop(npc) {
    if(!npc.shopItems) return;
    let shopText = `Loja de ${npc.name}\n\nItens disponíveis:\n\n`;
    npc.shopItems.forEach((item, i) => { shopText += `${i+1}. ${item.name} - ${item.price} moedas\n`; });
    shopText += `\nSuas moedas: ${coinsTotal}`;
    const choice = prompt(shopText + "\n\nDigite o número do item (ou 0 para sair):");
    const index = parseInt(choice) - 1;
    if(index >= 0 && index < npc.shopItems.length) {
        const item = npc.shopItems[index];
        if(coinsTotal >= item.price) {
            coinsTotal -= item.price;
            alert(`Você comprou: ${item.name}!`);
            cityProgress.itemsBought++;
            saveCityProgress();
            saveAll();
        } else alert("Moedas insuficientes!");
    }
}

// Completar quest
function completeQuest(questId) {
    const quest = cityQuests[questId];
    if(!quest || quest.completed) return;
    quest.completed = true;
    quest.active = false;
    if(quest.reward.coins) coinsTotal += quest.reward.coins;
    if(quest.reward.xp) progressionSystem.addXP(quest.reward.xp);
    if(quest.reward.talentPoints) talentPoints += quest.reward.talentPoints;
    cityProgress.questsCompleted++;
    alert(`Quest Completa: ${quest.name}!\n\nRecompensas recebidas!`);
    saveCityProgress();
    saveAll();
}

// Salvar progresso da cidade
function saveCityProgress() {
    localStorage.setItem("cityProgress", JSON.stringify(cityProgress));
    localStorage.setItem("cityQuests", JSON.stringify(cityQuests));
}

// Sair da cidade
function exitCity() {
    inCity = false;
    saveCityProgress();
    gameState = "MENU";
    document.getElementById("menuScreen").classList.remove("hidden");
    document.getElementById("ui-overlay").classList.add("hidden");
    canvas.classList.add("hidden");
}

// ===== UPDATE 17.0: SISTEMAS DO HUB COMPLETO =====
// Código completo em UPDATE_17_HUB_SYSTEMS.js
// Implementação inline para manter tudo em um arquivo

// 🏠 CASA DO JOGADOR
function enterPlayerHouse() {
    if(!playerHouse.owned) {
        if(coinsTotal >= 5000) {
            if(confirm("Comprar casa por 5000 moedas?")) {
                coinsTotal -= 5000;
                playerHouse.owned = true;
                savePlayerHouse();
                alert("🏠 Casa comprada! Agora você tem sua própria base!");
            }
        } else {
            alert("Você precisa de 5000 moedas para comprar uma casa!");
        }
        return;
    }
    
    currentBuilding = "playerHouse";
    inCity = false; // Sair da cidade para entrar na casa
}

function renderPlayerHouse() {
    // Limpar tela
    ctx.fillStyle = "#8B7355";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Paredes
    ctx.fillStyle = "#D2B48C";
    ctx.fillRect(50, 50, canvas.width - 100, canvas.height - 100);
    
    // Chão de madeira
    ctx.fillStyle = "#8B4513";
    for(let i = 0; i < canvas.width; i += 40) {
        ctx.fillRect(i, canvas.height - 100, 38, 48);
    }
    
    // Renderizar móveis
    playerHouse.furniture.forEach((item, index) => {
        let x = 100 + (index % 5) * 150;
        let y = 150 + Math.floor(index / 5) * 150;
        
        ctx.font = "40px Arial";
        ctx.fillText(item.icon, x, y);
        ctx.font = "12px Arial";
        ctx.fillStyle = "#fff";
        ctx.fillText(item.name, x - 20, y + 20);
    });
    
    // Renderizar troféus de bosses
    if(playerHouse.trophies.length > 0) {
        ctx.fillStyle = "#000";
        ctx.font = "16px Arial";
        ctx.fillText("🏆 Troféus de Bosses:", canvas.width - 250, 80);
        
        playerHouse.trophies.forEach((trophy, index) => {
            let x = canvas.width - 200;
            let y = 110 + index * 50;
            
            ctx.font = "30px Arial";
            ctx.fillText("🏆", x, y);
            ctx.font = "12px Arial";
            ctx.fillStyle = "#ff0";
            ctx.fillText(trophy.name, x + 40, y - 5);
        });
    }
    
    // UI
    ctx.fillStyle = "#000";
    ctx.font = "24px Arial";
    ctx.fillText("🏠 Sua Casa - Nível " + playerHouse.level, 20, 30);
    ctx.font = "14px Arial";
    ctx.fillText("[F] Comprar Móveis | [R] Descansar na Cama | [ESC] Sair", 20, canvas.height - 20);
    
    // Buff ativo
    if(playerHouse.wellRestedBuff && Date.now() < playerHouse.wellRestedExpiry) {
        ctx.fillStyle = "#0f0";
        let timeLeft = Math.ceil((playerHouse.wellRestedExpiry - Date.now()) / 60000);
        ctx.fillText(`✨ Bem Descansado: +10% HP (${timeLeft}min)`, canvas.width - 300, 30);
    }
}

function buyFurniture() {
    if(!playerHouse.owned) {
        alert("Você precisa comprar uma casa primeiro!");
        return;
    }
    
    let options = furnitureShop.map((item, i) => `${i+1}. ${item.icon} ${item.name} - ${item.price} moedas`).join("\n");
    let choice = prompt("Escolha um móvel:\n\n" + options + "\n\nSuas moedas: " + coinsTotal);
    
    if(choice) {
        let index = parseInt(choice) - 1;
        if(index >= 0 && index < furnitureShop.length) {
            let item = furnitureShop[index];
            if(coinsTotal >= item.price) {
                coinsTotal -= item.price;
                playerHouse.furniture.push({...item});
                savePlayerHouse();
                alert(`✅ ${item.name} comprado!`);
            } else {
                alert("Moedas insuficientes!");
            }
        }
    }
}

function restInBed() {
    let hasBed = playerHouse.furniture.some(f => f.id === "bed");
    if(!hasBed) {
        alert("Você precisa comprar uma cama primeiro!");
        return;
    }
    
    // Aplicar buff
    playerHouse.wellRestedBuff = true;
    playerHouse.wellRestedExpiry = Date.now() + 3600000; // 1 hora
    player.maxLife = Math.floor(player.maxLife * 1.1);
    player.life = player.maxLife;
    savePlayerHouse();
    
    alert("😴 Você descansou! +10% HP máximo por 1 hora!");
}

function addBossTrophy(bossType) {
    if(!playerHouse.owned) return;
    
    let trophy = {
        name: bossType,
        icon: "🏆",
        date: Date.now()
    };
    
    if(!playerHouse.trophies.some(t => t.name === bossType)) {
        playerHouse.trophies.push(trophy);
        savePlayerHouse();
        alert(`🏆 Troféu de ${bossType} adicionado à sua casa!`);
    }
}

function savePlayerHouse() {
    localStorage.setItem("playerHouse", JSON.stringify(playerHouse));
}

// 🎣 PESCA
function startFishing() {
    if(!fishingSystem.hasRod) {
        if(coinsTotal >= 300) {
            if(confirm("Comprar vara de pesca por 300 moedas?")) {
                coinsTotal -= 300;
                fishingSystem.hasRod = true;
                saveFishingSystem();
                alert("🎣 Vara de pesca comprada!");
            }
        } else {
            alert("Você precisa de 300 moedas para comprar uma vara!");
        }
        return;
    }
    
    if(fishingSystem.isFishing) {
        alert("Você já está pescando!");
        return;
    }
    
    fishingSystem.isFishing = true;
    fishingSystem.fishingProgress = 0;
    
    alert("🎣 Pescando... Aguarde 3 segundos!");
    
    // Simular pesca (3 segundos)
    let fishingInterval = setInterval(() => {
        fishingSystem.fishingProgress += 10;
        
        if(fishingSystem.fishingProgress >= 100) {
            clearInterval(fishingInterval);
            catchFish();
            fishingSystem.isFishing = false;
        }
    }, 300);
}

function catchFish() {
    let roll = Math.random();
    let cumulativeChance = 0;
    let caughtFish = null;
    
    for(let fish of fishTypes) {
        cumulativeChance += fish.chance;
        if(roll <= cumulativeChance) {
            caughtFish = fish;
            break;
        }
    }
    
    if(caughtFish) {
        fishingSystem.totalCaught++;
        if(!fishingSystem.fishCaught[caughtFish.id]) {
            fishingSystem.fishCaught[caughtFish.id] = 0;
        }
        fishingSystem.fishCaught[caughtFish.id]++;
        
        // Vender automaticamente
        coinsTotal += caughtFish.sellPrice;
        saveFishingSystem();
        
        alert(`🎣 Você pescou: ${caughtFish.icon} ${caughtFish.name}!\nVendido por ${caughtFish.sellPrice} moedas!`);
    }
}

function saveFishingSystem() {
    localStorage.setItem("fishingSystem", JSON.stringify(fishingSystem));
}

// 🗺️ EXPEDIÇÕES
function openExpeditionMenu() {
    let unlockedChars = Object.keys(characters).filter(c => characters[c].unlocked);
    
    if(unlockedChars.length <= 1) {
        alert("Você precisa desbloquear mais personagens para enviar em expedições!");
        return;
    }
    
    let availableHeroes = unlockedChars.filter(c => c !== selectedCharacter);
    let activeExpNames = expeditionSystem.activeExpeditions.map(e => e.heroId);
    availableHeroes = availableHeroes.filter(h => !activeExpNames.includes(h));
    
    if(availableHeroes.length === 0) {
        alert("Todos os seus heróis estão em expedições ou sendo usados!");
        return;
    }
    
    if(expeditionSystem.activeExpeditions.length >= 3) {
        alert("Você já tem 3 expedições ativas! Aguarde o retorno.");
        return;
    }
    
    let heroList = availableHeroes.map((h, i) => `${i+1}. ${h}`).join("\n");
    let heroChoice = prompt("Escolha um herói:\n\n" + heroList);
    
    if(!heroChoice) return;
    
    let heroIndex = parseInt(heroChoice) - 1;
    if(heroIndex < 0 || heroIndex >= availableHeroes.length) return;
    
    let selectedHero = availableHeroes[heroIndex];
    
    let expList = expeditionTypes.map((e, i) => 
        `${i+1}. ${e.name} (${Math.floor(e.duration/60000)}min)\n   Recompensas: ${e.rewards.coins || 0}💰 ${e.rewards.crystals || 0}💎`
    ).join("\n");
    
    let expChoice = prompt(`Escolha uma expedição para ${selectedHero}:\n\n` + expList);
    
    if(!expChoice) return;
    
    let expIndex = parseInt(expChoice) - 1;
    if(expIndex < 0 || expIndex >= expeditionTypes.length) return;
    
    startExpedition(selectedHero, expeditionTypes[expIndex].id);
}

function startExpedition(heroId, expeditionType) {
    let expedition = expeditionTypes.find(e => e.id === expeditionType);
    if(!expedition) return;
    
    let newExpedition = {
        heroId: heroId,
        expeditionId: expeditionType,
        startTime: Date.now(),
        endTime: Date.now() + expedition.duration,
        rewards: expedition.rewards
    };
    
    expeditionSystem.activeExpeditions.push(newExpedition);
    saveExpeditionSystem();
    
    alert(`🗺️ ${heroId} partiu para ${expedition.name}!\nRetorna em ${Math.floor(expedition.duration/60000)} minutos.`);
}

function checkExpeditions() {
    let now = Date.now();
    let completed = [];
    
    expeditionSystem.activeExpeditions.forEach((exp, index) => {
        if(now >= exp.endTime) {
            completed.push(index);
            
            // Dar recompensas
            if(exp.rewards.coins) coinsTotal += exp.rewards.coins;
            if(exp.rewards.crystals) crystals += exp.rewards.crystals;
            if(exp.rewards.materials) materials.wood += exp.rewards.materials;
            if(exp.rewards.relicShards) relicShards += exp.rewards.relicShards;
            if(exp.rewards.essenceOrbs) essenceOrbs.fire += exp.rewards.essenceOrbs;
            
            expeditionSystem.completedExpeditions++;
            
            alert(`✅ ${exp.heroId} retornou da expedição!\nRecompensas recebidas!`);
        }
    });
    
    // Remover expedições completas
    completed.reverse().forEach(index => {
        expeditionSystem.activeExpeditions.splice(index, 1);
    });
    
    if(completed.length > 0) {
        saveExpeditionSystem();
    }
}

function saveExpeditionSystem() {
    localStorage.setItem("expeditionSystem", JSON.stringify(expeditionSystem));
}

// Verificar expedições a cada 10s
setInterval(checkExpeditions, 10000);

// 🚪 SISTEMA DE SALAS SECRETAS E PAREDES FALSAS
function createSecretRoom(x, y) {
    secretRooms.push({
        x: x,
        y: y,
        w: 200,
        h: 150,
        discovered: false,
        contents: {
            coins: Math.floor(Math.random() * 500) + 200,
            items: Math.random() > 0.5 ? "rare_item" : "epic_item"
        }
    });
}

function createFakeWall(x, y, secretRoomIndex) {
    fakeWalls.push({
        x: x,
        y: y,
        w: 40,
        h: 80,
        discovered: false,
        secretRoomIndex: secretRoomIndex
    });
}

function checkFakeWallCollision() {
    fakeWalls.forEach(wall => {
        if(!wall.discovered && collide(player, wall)) {
            if((keys["Shift"] || dashActive) && canDash) { // Dash através da parede
                wall.discovered = true;
                let room = secretRooms[wall.secretRoomIndex];
                if(room && !room.discovered) {
                    room.discovered = true;
                    addFloatingText(player.x, player.y - 50, "🚪 SALA SECRETA!", "#ff0");
                    
                    // Dar recompensas
                    coinsTotal += room.contents.coins;
                    addFloatingText(player.x, player.y - 30, `+${room.contents.coins}💰`, "#ff0");
                    
                    // Adicionar item raro
                    if(Math.random() > 0.5) {
                        relicShards += 5;
                        addFloatingText(player.x, player.y - 10, "+5 Fragmentos!", "#f0f");
                    }
                }
            }
        }
    });
}

function renderFakeWalls() {
    fakeWalls.forEach(wall => {
        if(!wall.discovered) {
            // Parede falsa tem textura levemente diferente
            ctx.fillStyle = "#666";
            ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
            
            // Adicionar padrão sutil para indicar que é falsa
            ctx.fillStyle = "rgba(100,100,100,0.3)";
            for(let i = 0; i < wall.h; i += 10) {
                ctx.fillRect(wall.x, wall.y + i, wall.w, 5);
            }
        }
    });
}

// 🗺️ MODO METROIDVANIA
function unlockAbility(abilityName) {
    if(!metroidvaniaMap.abilities[abilityName]) {
        metroidvaniaMap.abilities[abilityName] = true;
        localStorage.setItem("metroidvaniaMap", JSON.stringify(metroidvaniaMap));
        alert(`🎯 Nova habilidade desbloqueada: ${abilityName}!`);
    }
}

function checkAreaAccess(areaName) {
    let requirements = {
        "lava_zone": "lavaImmunity",
        "high_peaks": "doubleJump",
        "sky_realm": "airDash",
        "underwater_cave": "waterBreathing",
        "vertical_shaft": "wallClimb"
    };
    
    let required = requirements[areaName];
    if(required && !metroidvaniaMap.abilities[required]) {
        addFloatingText(player.x, player.y - 50, `❌ Precisa: ${required}`, "#f00");
        return false;
    }
    
    if(!metroidvaniaMap.unlockedAreas.includes(areaName)) {
        metroidvaniaMap.unlockedAreas.push(areaName);
        localStorage.setItem("metroidvaniaMap", JSON.stringify(metroidvaniaMap));
        addFloatingText(player.x, player.y - 50, `🗺️ Área desbloqueada!`, "#0f0");
    }
    
    return true;
}

// 🌀 PORTAIS ALTERNATIVOS
function createAlternatePortals(x, y) {
    // Portal Azul (Normal)
    alternatePortals.push({
        x: x,
        y: y,
        w: 40,
        h: 60,
        type: "normal",
        color: "#00f",
        nextPhase: currentPhase + 1
    });
    
    // Portal Vermelho (Difícil)
    alternatePortals.push({
        x: x + 100,
        y: y,
        w: 40,
        h: 60,
        type: "hard",
        color: "#f00",
        nextPhase: currentPhase + 10, // Pula para fase muito mais difícil
        guaranteedLoot: true
    });
}

function checkPortalCollision() {
    alternatePortals.forEach(portal => {
        if(collide(player, portal)) {
            // Mostrar indicador
            addFloatingText(portal.x, portal.y - 70, "↑ Entrar", "#fff");
            
            if(keys["ArrowUp"] || keys["w"] || keys["W"]) {
                if(portal.type === "hard") {
                    if(confirm("⚠️ Portal de Sangue!\n\nFase MUITO mais difícil (+10 níveis)\nMas com loot ÉPICO/LENDÁRIO garantido!\n\nEntrar?")) {
                        currentPhase = portal.nextPhase;
                        // Garantir loot épico
                        relicShards += 10;
                        crystals += 50;
                        loadPhase(currentPhase);
                    }
                } else {
                    currentPhase = portal.nextPhase;
                    loadPhase(currentPhase);
                }
                keys["ArrowUp"] = false;
                keys["w"] = false;
                keys["W"] = false;
            }
        }
    });
}

function renderAlternatePortals() {
    alternatePortals.forEach(portal => {
        // Efeito de portal giratório
        ctx.save();
        ctx.translate(portal.x + portal.w/2, portal.y + portal.h/2);
        ctx.rotate(frameCount * 0.05);
        
        // Portal
        ctx.fillStyle = portal.color;
        ctx.globalAlpha = 0.7;
        ctx.fillRect(-portal.w/2, -portal.h/2, portal.w, portal.h);
        
        // Borda brilhante
        ctx.strokeStyle = portal.type === "hard" ? "#ff0" : "#0ff";
        ctx.lineWidth = 3;
        ctx.strokeRect(-portal.w/2, -portal.h/2, portal.w, portal.h);
        
        ctx.restore();
        
        // Partículas ao redor
        for(let i = 0; i < 3; i++) {
            let angle = (frameCount * 0.1 + i * 2) % (Math.PI * 2);
            let px = portal.x + portal.w/2 + Math.cos(angle) * 30;
            let py = portal.y + portal.h/2 + Math.sin(angle) * 40;
            ctx.fillStyle = portal.color;
            ctx.globalAlpha = 0.5;
            ctx.beginPath();
            ctx.arc(px, py, 3, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.globalAlpha = 1;
        
        // Texto
        ctx.font = "12px Arial";
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";
        ctx.fillText(portal.type === "hard" ? "⚠️ DIFÍCIL" : "Normal", portal.x + portal.w/2, portal.y - 10);
    });
}

// Verificar expedições a cada 10s
setInterval(checkExpeditions, 10000);

// Renderizar cidade
function renderCity(ctx) {
    ctx.fillStyle = "#87CEEB";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Nuvens
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    for(let i = 0; i < 5; i++) {
        let x = ((i * 400 + frameCount * 0.2) % (canvas.width + 200)) - 100;
        ctx.beginPath();
        ctx.arc(x, 50 + i * 20, 30, 0, Math.PI * 2);
        ctx.arc(x + 25, 50 + i * 20, 35, 0, Math.PI * 2);
        ctx.arc(x + 50, 50 + i * 20, 30, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Prédios ao fundo
    ctx.fillStyle = "#666";
    for(let i = 0; i < 10; i++) {
        let x = i * 500 - (cameraX * 0.3);
        ctx.fillRect(x, 100, 150, 300);
        ctx.fillStyle = "#ff0";
        for(let j = 0; j < 5; j++) {
            for(let k = 0; k < 3; k++) {
                if(Math.random() > 0.3) ctx.fillRect(x + 20 + k * 40, 120 + j * 50, 20, 30);
            }
        }
        ctx.fillStyle = "#666";
    }
    
    // NPCs
    cityNPCs.forEach(npc => {
        ctx.fillStyle = "rgba(0,0,0,0.3)";
        ctx.beginPath();
        ctx.ellipse(npc.x, npc.y + npc.h, npc.w/2, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = npc.color;
        ctx.fillRect(npc.x - npc.w/2, npc.y - npc.h, npc.w, npc.h);
        ctx.font = "24px Arial";
        ctx.textAlign = "center";
        ctx.fillText(npc.icon, npc.x, npc.y - npc.h/2 + 8);
        ctx.font = "10px Arial";
        ctx.fillStyle = "#fff";
        ctx.fillText(npc.name, npc.x, npc.y - npc.h - 5);
        if(npc.hasQuest) {
            ctx.fillStyle = "#ff0";
            ctx.fillText("!", npc.x, npc.y - npc.h - 20);
        }
    });
    
    // Prédios
    CITY_BUILDINGS.forEach(building => {
        ctx.fillStyle = "#8B4513";
        ctx.fillRect(building.x, building.y, building.w, building.h);
        ctx.fillStyle = "#654321";
        ctx.fillRect(building.x + building.w/2 - 15, building.y + building.h - 40, 30, 40);
        ctx.fillStyle = "#ADD8E6";
        for(let i = 0; i < 2; i++) {
            for(let j = 0; j < 2; j++) {
                ctx.fillRect(building.x + 20 + i * 60, building.y + 20 + j * 40, 25, 25);
            }
        }
        ctx.font = "12px Arial";
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";
        ctx.fillText(building.name, building.x + building.w/2, building.y - 5);
    });
    
    // Decorações
    particles.forEach(p => {
        if(p.type === 'tree') {
            ctx.fillStyle = "#8B4513";
            ctx.fillRect(p.x - 5, p.y - 30, 10, 30);
            ctx.fillStyle = "#228B22";
            ctx.beginPath();
            ctx.arc(p.x, p.y - 35, 20, 0, Math.PI * 2);
            ctx.fill();
        } else if(p.type === 'lamp') {
            ctx.fillStyle = "#444";
            ctx.fillRect(p.x - 3, p.y, 6, 80);
            ctx.fillStyle = "#FFD700";
            ctx.beginPath();
            ctx.arc(p.x, p.y - 5, 8, 0, Math.PI * 2);
            ctx.fill();
        }
    });
    
    // ===== RENDERIZAR PERSONAGEM DO JOGADOR =====
    ctx.save();
    ctx.translate(-cameraX + canvas.width/2, 0);
    
    // Sombra do personagem
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath();
    ctx.ellipse(player.x, player.y + player.h, player.w/2, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Corpo do personagem
    ctx.fillStyle = player.color || "#0af";
    ctx.fillRect(player.x - player.w/2, player.y, player.w, player.h);
    
    // Olhos do personagem
    ctx.fillStyle = "#fff";
    ctx.fillRect(player.x - player.w/4, player.y + player.h/4, player.w/6, player.h/6);
    ctx.fillRect(player.x + player.w/12, player.y + player.h/4, player.w/6, player.h/6);
    
    // Pupilas
    ctx.fillStyle = "#000";
    ctx.fillRect(player.x - player.w/5, player.y + player.h/3, player.w/10, player.h/10);
    ctx.fillRect(player.x + player.w/8, player.y + player.h/3, player.w/10, player.h/10);
    
    // Nome do personagem
    ctx.font = "12px Arial";
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.fillText(selectedCharacter || "Player", player.x, player.y - 10);
    
    ctx.restore();
    
    // HUD
    ctx.save();
    ctx.setTransform(1,0,0,1,0,0);
    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.fillRect(10, 10, 120, 40);
    ctx.fillStyle = "#fff";
    ctx.font = "16px Arial";
    ctx.textAlign = "left";
    ctx.fillText("ESC - Sair", 20, 35);
    
    const activeQuests = Object.values(cityQuests).filter(q => q.active && !q.completed);
    if(activeQuests.length > 0) {
        ctx.fillStyle = "rgba(0,0,0,0.7)";
        ctx.fillRect(canvas.width - 210, 10, 200, 30 + activeQuests.length * 25);
        ctx.fillStyle = "#ff0";
        ctx.font = "14px Arial";
        ctx.textAlign = "right";
        ctx.fillText("Quests Ativas:", canvas.width - 20, 30);
        activeQuests.forEach((q, i) => {
            ctx.fillStyle = "#fff";
            ctx.font = "12px Arial";
            ctx.fillText(`${q.name} (${q.progress}/${q.target})`, canvas.width - 20, 55 + i * 25);
        });
    }
    
    // ===== UPDATE 18.0: RENDERIZAR ARMA ATUAL =====
    if(typeof renderCurrentWeapon === 'function' && !inCity && gameState === "PLAYING") {
        renderCurrentWeapon();
    }
    
    // ===== UPDATE 18.0: RENDERIZAR PROJÉTEIS DAS ARMAS =====
    if(typeof renderWeaponBullets === 'function' && !inCity && gameState === "PLAYING") {
        renderWeaponBullets();
    }
    
    ctx.restore();
}

console.log("✅ UPDATE 15.0: Sistema de Cidade carregado!");
