// Genesis Platform - Level Editor (Geometry Dash Style)
console.log('🛠️ Carregando level-editor.js...');

const EDITOR_CATEGORIES = [
    {
        id: 'platforms', label: '🧱 Plataformas',
        items: [
            { id: 'platform', icon: '🟫', name: 'Sólido' },
            { id: 'movingH', icon: '➡️', name: 'Móvel H' },
            { id: 'movingD', icon: '↗️', name: 'Móvel D' },
            { id: 'plat_ghost', icon: '👻', name: 'Fantasma', cls: 'ghost' },
            { id: 'plat_blink', icon: '✨', name: 'Blink', cls: 'blink' },
            { id: 'plat_fragile', icon: '💔', name: 'Frágil', cls: 'fragile' },
            { id: 'plat_spring', icon: '🌀', name: 'Mola', cls: 'spring' },
            { id: 'plat_conveyor_r', icon: '⏩', name: 'Esteira →' },
            { id: 'plat_conveyor_l', icon: '⏪', name: 'Esteira ←' },
            { id: 'plat_ice', icon: '🧊', name: 'Gelo' },
            { id: 'plat_sticky', icon: '🍯', name: 'Pegajoso' },
            { id: 'plat_bouncer', icon: '🔃', name: 'Quicante' },
            { id: 'plat_ice_wall', icon: '🧊', name: 'Parede Gelo' },
            { id: 'geyser', icon: '💨', name: 'Geyser', cls: 'geyser' },
            { id: 'ladder', icon: '🪜', name: 'Escada', cls: 'mechanic' },
            { id: 'cave_down', icon: '⬇️', name: 'Caverna', cls: 'mechanic' },
            { id: 'ladder_up', icon: '⬆️', name: 'Saída', cls: 'mechanic' },
            { id: 'entrance_minigame', icon: '🎮', name: 'Minigame', cls: 'event' }
        ]
    },
    {
        id: 'hazards', label: '⚠️ Perigos',
        items: [
            { id: 'spike', icon: '⚠️', name: 'Espinho', cls: 'danger' },
            { id: 'lava', icon: '🔥', name: 'Lava', cls: 'danger' },
            { id: 'saw', icon: '⚙️', name: 'Serra', cls: 'danger' },
            { id: 'laser_v', icon: '📡', name: 'Laser V', cls: 'danger' },
            { id: 'hazard_mine', icon: '💣', name: 'Mina', cls: 'danger' },
            { id: 'hazard_pendulum', icon: '🔪', name: 'Pêndulo', cls: 'danger' },
            { id: 'hazard_void_pit', icon: '🕳️', name: 'Poço Void', cls: 'danger' },
            { id: 'hazard_flame_jet', icon: '🔥', name: 'Chama', cls: 'danger' },
            { id: 'hazard_poison_gas', icon: '☁️', name: 'Gás', cls: 'danger' },
            { id: 'hazard_electric_fence', icon: '⚡', name: 'Cerca Elétr.', cls: 'danger' },
            { id: 'hazard_laser_grid', icon: '🔲', name: 'Grade Laser', cls: 'danger' },
            { id: 'hazard_ice_spikes', icon: '❄️', name: 'Gelo Espinho', cls: 'danger' },
            { id: 'hazard_arrow_trap', icon: '🏹', name: 'Flechas', cls: 'danger' },
            { id: 'hazard_crushing_ceiling', icon: '⬇️', name: 'Teto', cls: 'danger' },
            { id: 'hazard_spike_wall', icon: '🌵', name: 'Parede Esp.', cls: 'danger' }
        ]
    },
    {
        id: 'traps', label: '🪤 Armadilhas',
        items: [
            { id: 'trap_spike_wall', icon: '🌵', name: 'Parede Esp.', cls: 'danger' },
            { id: 'trap_flame_jet', icon: '🔥', name: 'Jato Fogo', cls: 'danger' },
            { id: 'trap_poison_gas', icon: '☁️', name: 'Gás Tóxico', cls: 'danger' },
            { id: 'trap_crushing_ceiling', icon: '⬇️', name: 'Teto Prensa', cls: 'danger' },
            { id: 'trap_electric_fence', icon: '⚡', name: 'Cerca Elétr.', cls: 'danger' },
            { id: 'trap_ice_spikes', icon: '❄️', name: 'Gelo Esp.', cls: 'danger' },
            { id: 'trap_laser_grid', icon: '🔲', name: 'Grade Laser', cls: 'danger' },
            { id: 'trap_pendulum_blade', icon: '🔪', name: 'Pêndulo', cls: 'danger' },
            { id: 'trap_arrow_trap', icon: '🏹', name: 'Armadilha', cls: 'danger' },
            { id: 'trap_void_pit', icon: '🕳️', name: 'Poço Void', cls: 'danger' }
        ]
    },
    {
        id: 'items', label: '💎 Itens',
        items: [
            { id: 'coin', icon: '💰', name: 'Moeda', cls: 'coin' },
            { id: 'item_shield', icon: '🛡️', name: 'Escudo', cls: 'shield' },
            { id: 'item_speed', icon: '⚡', name: 'Velocidade', cls: 'speed' },
            { id: 'collectible_relic_shard', icon: '◆', name: 'Relíquia' },
            { id: 'collectible_skill_book', icon: '📖', name: 'Livro' },
            { id: 'collectible_blueprint', icon: '📋', name: 'Blueprint' },
            { id: 'collectible_essence_orb', icon: '●', name: 'Essência' },
            { id: 'collectible_memory_crystal', icon: '💎', name: 'Cristal' },
            { id: 'collectible_ancient_coin', icon: '◉', name: 'Moeda Ant.' },
            { id: 'collectible_star_fragment', icon: '✦', name: 'Estrela' },
            { id: 'collectible_soul_gem', icon: '♦', name: 'Alma' },
            { id: 'collectible_time_shard', icon: '⏳', name: 'Tempo' },
            { id: 'collectible_chaos_core', icon: '☢', name: 'Caos' }
        ]
    },
    {
        id: 'powerups', label: '⭐ Power-Ups',
        items: [
            { id: 'powerup_god_mode', icon: '👑', name: 'God Mode' },
            { id: 'powerup_time_master', icon: '⏰', name: 'Time Master' },
            { id: 'powerup_elemental_fusion', icon: '🔥', name: 'Fusão Elem.' },
            { id: 'powerup_dimension_walker', icon: '🌀', name: 'Dimensão' },
            { id: 'powerup_berserker_rage', icon: '💢', name: 'Berserker' },
            { id: 'powerup_guardian_angel', icon: '😇', name: 'Anjo' },
            { id: 'powerup_treasure_hunter', icon: '🗺️', name: 'Caçador' },
            { id: 'powerup_speed_demon', icon: '👹', name: 'Velocidade' },
            { id: 'powerup_mana_overflow', icon: '💜', name: 'Mana' },
            { id: 'powerup_ultimate_shield', icon: '🛡️', name: 'Escudo Ult.' }
        ]
    },
    {
        id: 'interactive', label: '🔮 Interativos',
        items: [
            { id: 'obj_teleporter_pair', icon: '🌀', name: 'Teleporte' },
            { id: 'obj_bounce_pad_super', icon: '⬆️', name: 'Super Bounce' },
            { id: 'obj_speed_boost_pad', icon: '💨', name: 'Boost Pad' },
            { id: 'obj_healing_fountain', icon: '💧', name: 'Fonte Cura' },
            { id: 'obj_mana_crystal', icon: '💎', name: 'Cristal Mana' },
            { id: 'obj_checkpoint_flag', icon: '🚩', name: 'Checkpoint' },
            { id: 'obj_gravity_inverter', icon: '🔄', name: 'Gravidade' },
            { id: 'obj_time_slow_zone', icon: '⏱️', name: 'Slow Zone' },
            { id: 'obj_shield_generator', icon: '🔋', name: 'Gerador' },
            { id: 'obj_coin_multiplier', icon: '✖️', name: 'Multi Moeda' }
        ]
    },
    {
        id: 'enemies_basic', label: '👾 Básicos',
        items: [
            { id: 'enemy_basic', icon: '🚶', name: 'Patrulha', cls: 'enemy' },
            { id: 'enemy_slime', icon: '🟢', name: 'Slime', cls: 'enemy slime' },
            { id: 'enemy_shooter', icon: '🔫', name: 'Atirador', cls: 'enemy' },
            { id: 'enemy_triple', icon: '🎯', name: 'Triplo', cls: 'enemy' },
            { id: 'enemy_saber', icon: '⚔️', name: 'Sabre', cls: 'enemy' },
            { id: 'enemy_jumper', icon: '🦘', name: 'Saltador', cls: 'enemy' },
            { id: 'enemy_pusher', icon: '💪', name: 'Empurrador', cls: 'enemy' },
            { id: 'enemy_grenade', icon: '💣', name: 'Granadeiro', cls: 'enemy' },
            { id: 'enemy_laser', icon: '📡', name: 'Laser', cls: 'enemy' },
            { id: 'enemy_fly', icon: '🦅', name: 'Voador', cls: 'enemy' },
            { id: 'enemy_ghost', icon: '👻', name: 'Fantasma', cls: 'enemy ghost' },
            { id: 'enemy_tank', icon: '🛡️', name: 'Tanque', cls: 'enemy tank' },
            { id: 'enemy_bat', icon: '🦇', name: 'Morcego', cls: 'enemy' },
            { id: 'enemy_hunter', icon: '🎯', name: 'Caçador', cls: 'enemy elite' }
        ]
    },
    {
        id: 'enemies_advanced', label: '🎯 Avançados',
        items: [
            { id: 'enemy_turret', icon: '🗼', name: 'Torreta', cls: 'enemy' },
            { id: 'enemy_machinegunner', icon: '🔫', name: 'Metralhadora', cls: 'enemy' },
            { id: 'enemy_scientist', icon: '🔬', name: 'Cientista', cls: 'enemy' },
            { id: 'enemy_zigzag_shooter', icon: '🔄', name: 'ZigZag', cls: 'enemy' },
            { id: 'enemy_slammer', icon: '💥', name: 'Slammer', cls: 'enemy elite' },
            { id: 'enemy_summoner', icon: '🔮', name: 'Invocador', cls: 'enemy elite' },
            { id: 'enemy_kamikaze', icon: '💥', name: 'Kamikaze', cls: 'enemy' },
            { id: 'enemy_mutant', icon: '🧬', name: 'Mutante', cls: 'enemy' },
            { id: 'enemy_hydra', icon: '🐍', name: 'Hydra', cls: 'enemy' },
            { id: 'enemy_storm', icon: '🌪️', name: 'Tempestade', cls: 'enemy' },
            { id: 'enemy_megazord', icon: '🤖', name: 'Megazord', cls: 'enemy advanced' },
            { id: 'miniboss_spawn', icon: '👹', name: 'Mini Boss', cls: 'miniboss' }
        ]
    },
    {
        id: 'enemies_elite', label: '⚡ Elite',
        items: [
            { id: 'enemy_void_lord', icon: '🌑', name: 'Void Lord', cls: 'enemy advanced' },
            { id: 'enemy_plasma_titan', icon: '⚡', name: 'Plasma Titan', cls: 'enemy advanced' },
            { id: 'enemy_cyber_demon', icon: '🤖', name: 'Cyber Demon', cls: 'enemy advanced' },
            { id: 'enemy_ancient_lich', icon: '💀', name: 'Ancient Lich', cls: 'enemy advanced' },
            { id: 'enemy_inferno_king', icon: '🔥', name: 'Inferno King', cls: 'enemy advanced' },
            { id: 'enemy_frost_wyrm', icon: '❄️', name: 'Frost Wyrm', cls: 'enemy advanced' },
            { id: 'enemy_storm_god', icon: '⚡', name: 'Storm God', cls: 'enemy advanced' },
            { id: 'enemy_shadow_god', icon: '🌑', name: 'Shadow God', cls: 'enemy advanced' },
            { id: 'enemy_void_reaper', icon: '💀', name: 'Void Reaper', cls: 'enemy ultra' },
            { id: 'enemy_quantum_shifter', icon: '🌀', name: 'Quantum', cls: 'enemy ultra' },
            { id: 'enemy_reality_bender', icon: '🌈', name: 'Reality', cls: 'enemy ultra' },
            { id: 'enemy_dimension_walker', icon: '🌀', name: 'Dimensão', cls: 'enemy ultra' },
            { id: 'enemy_chaos_spawn', icon: '💥', name: 'Chaos', cls: 'enemy ultra' }
        ]
    },
    {
        id: 'enemies_special', label: '🌟 Especiais',
        items: [
            { id: 'enemy_time_warden', icon: '⏰', name: 'Time Warden', cls: 'enemy' },
            { id: 'enemy_parasite', icon: '🦠', name: 'Parasita', cls: 'enemy' },
            { id: 'enemy_engineer', icon: '🔧', name: 'Engenheiro', cls: 'enemy' },
            { id: 'enemy_mirror', icon: '🪞', name: 'Mirror', cls: 'enemy' },
            { id: 'enemy_black_hole', icon: '⚫', name: 'Buraco Negro', cls: 'enemy' },
            { id: 'enemy_mimic_chest', icon: '📦', name: 'Mimic', cls: 'enemy' },
            { id: 'enemy_necromancer', icon: '💀', name: 'Necromante', cls: 'enemy' },
            { id: 'enemy_berserker', icon: '💢', name: 'Berserker', cls: 'enemy' },
            { id: 'enemy_sniper', icon: '🎯', name: 'Sniper', cls: 'enemy' },
            { id: 'enemy_healer', icon: '💚', name: 'Curandeiro', cls: 'enemy' },
            { id: 'enemy_assassin', icon: '🗡️', name: 'Assassino', cls: 'enemy' },
            { id: 'enemy_bomber', icon: '💣', name: 'Bombardeiro', cls: 'enemy' },
            { id: 'enemy_illusionist', icon: '✨', name: 'Ilusionista', cls: 'enemy' },
            { id: 'enemy_puppeteer', icon: '🎭', name: 'Marionetista', cls: 'enemy' }
        ]
    },
    {
        id: 'minibosses', label: '👹 Mini-Bosses',
        items: [
            { id: 'miniboss_iron_colossus', icon: '🗿', name: 'Iron Colossus', cls: 'miniboss' },
            { id: 'miniboss_shadow_reaper', icon: '💀', name: 'Shadow Reaper', cls: 'miniboss' },
            { id: 'miniboss_crystal_guardian', icon: '💎', name: 'Crystal Guard.', cls: 'miniboss' },
            { id: 'miniboss_flame_lord', icon: '🔥', name: 'Flame Lord', cls: 'miniboss' },
            { id: 'miniboss_ice_titan', icon: '❄️', name: 'Ice Titan', cls: 'miniboss' },
            { id: 'miniboss_storm_king', icon: '⚡', name: 'Storm King', cls: 'miniboss' },
            { id: 'miniboss_void_herald', icon: '🌑', name: 'Void Herald', cls: 'miniboss' },
            { id: 'miniboss_nature_warden', icon: '🌿', name: 'Nature Warden', cls: 'miniboss' },
            { id: 'miniboss_tech_overlord', icon: '🤖', name: 'Tech Overlord', cls: 'miniboss' },
            { id: 'miniboss_chaos_spawn', icon: '💥', name: 'Chaos Spawn', cls: 'miniboss' }
        ]
    },
    {
        id: 'bosses_normal', label: '💀 Bosses',
        items: [
            { id: 'boss_level10', icon: '💀', name: 'Boss Lvl 10', cls: 'boss' },
            { id: 'boss_level100', icon: '👑', name: 'Boss Lvl 100', cls: 'boss' },
            { id: 'boss_absolute_void', icon: '🌌', name: 'Absolute Void', cls: 'boss' }
        ]
    },
    {
        id: 'bosses_epic', label: '👹 Épicos',
        items: [
            { id: 'boss_ancient_dragon', icon: '🐉', name: 'Dragon', cls: 'boss epic' },
            { id: 'boss_lich_king', icon: '☠️', name: 'Lich King', cls: 'boss epic' },
            { id: 'boss_mech_destroyer', icon: '🤖', name: 'Mech', cls: 'boss epic' },
            { id: 'boss_eldritch_horror', icon: '👁️', name: 'Eldritch', cls: 'boss epic' },
            { id: 'boss_celestial_emperor', icon: '⚡', name: 'Celestial', cls: 'boss epic' },
            { id: 'boss_infernal_tyrant', icon: '🔥', name: 'Infernal', cls: 'boss epic' },
            { id: 'boss_ocean_leviathan', icon: '🌊', name: 'Leviathan', cls: 'boss epic' },
            { id: 'boss_void_emperor', icon: '🌑', name: 'Void Emp.', cls: 'boss epic' },
            { id: 'boss_cosmic_guardian', icon: '🌟', name: 'Cosmic', cls: 'boss epic' },
            { id: 'boss_stone_colossus', icon: '🗿', name: 'Colossus', cls: 'boss epic' }
        ]
    },
    {
        id: 'bosses_legendary', label: '🔥 Lendários',
        items: [
            { id: 'legendary_phoenix', icon: '🔥', name: 'PHOENIX', cls: 'boss legendary' },
            { id: 'legendary_kraken', icon: '🦑', name: 'KRAKEN', cls: 'boss legendary' },
            { id: 'legendary_dragon', icon: '🐲', name: 'DRAGON', cls: 'boss legendary' },
            { id: 'legendary_titan', icon: '⚡', name: 'TITAN', cls: 'boss legendary' },
            { id: 'legendary_god', icon: '👁️', name: 'GOD', cls: 'boss legendary' }
        ]
    },
    {
        id: 'biome_volcano', label: '🌋 Vulcão',
        items: [
            { id: 'enemy_lava_golem', icon: '🔥', name: 'Lava Golem', cls: 'enemy' },
            { id: 'enemy_fire_elemental', icon: '🔥', name: 'Fire Elem.', cls: 'enemy' },
            { id: 'enemy_magma_worm', icon: '🪱', name: 'Magma Worm', cls: 'enemy' },
            { id: 'enemy_ash_wraith', icon: '💨', name: 'Ash Wraith', cls: 'enemy' },
            { id: 'enemy_volcano_bat', icon: '🦇', name: 'Volcano Bat', cls: 'enemy' }
        ]
    },
    {
        id: 'biome_ice', label: '❄️ Gelo',
        items: [
            { id: 'enemy_ice_golem', icon: '❄️', name: 'Ice Golem', cls: 'enemy' },
            { id: 'enemy_frost_spirit', icon: '❄️', name: 'Frost Spirit', cls: 'enemy' },
            { id: 'enemy_snow_wolf', icon: '🐺', name: 'Snow Wolf', cls: 'enemy' },
            { id: 'enemy_blizzard_mage', icon: '🧙', name: 'Blizzard Mage', cls: 'enemy' },
            { id: 'enemy_frozen_knight', icon: '🛡️', name: 'Frozen Knight', cls: 'enemy' }
        ]
    },
    {
        id: 'biome_forest', label: '🌲 Floresta',
        items: [
            { id: 'enemy_treant', icon: '🌳', name: 'Treant', cls: 'enemy' },
            { id: 'enemy_poison_mushroom', icon: '🍄', name: 'Cogumelo', cls: 'enemy' },
            { id: 'enemy_vine_monster', icon: '🌿', name: 'Vine', cls: 'enemy' },
            { id: 'enemy_forest_spirit', icon: '🧚', name: 'Espírito', cls: 'enemy' },
            { id: 'enemy_wild_boar', icon: '🐗', name: 'Javali', cls: 'enemy' }
        ]
    },
    {
        id: 'biome_desert', label: '🏜️ Deserto',
        items: [
            { id: 'enemy_sand_worm', icon: '🪱', name: 'Sand Worm', cls: 'enemy' },
            { id: 'enemy_scorpion', icon: '🦂', name: 'Escorpião', cls: 'enemy' },
            { id: 'enemy_mummy', icon: '🧟', name: 'Múmia', cls: 'enemy' },
            { id: 'enemy_sand_golem', icon: '🗿', name: 'Sand Golem', cls: 'enemy' },
            { id: 'enemy_desert_bandit', icon: '🏴', name: 'Bandido', cls: 'enemy' }
        ]
    },
    {
        id: 'biome_ocean', label: '🌊 Oceano',
        items: [
            { id: 'enemy_shark', icon: '🦈', name: 'Tubarão', cls: 'enemy' },
            { id: 'enemy_jellyfish', icon: '🪼', name: 'Água-Viva', cls: 'enemy' },
            { id: 'enemy_kraken', icon: '🦑', name: 'Kraken', cls: 'enemy' },
            { id: 'enemy_mermaid', icon: '🧜', name: 'Sereia', cls: 'enemy' },
            { id: 'enemy_water_elemental', icon: '💧', name: 'Water Elem.', cls: 'enemy' }
        ]
    },
    {
        id: 'biome_tech', label: '🤖 Tech',
        items: [
            { id: 'enemy_security_bot', icon: '🤖', name: 'Security Bot', cls: 'enemy' },
            { id: 'enemy_laser_turret', icon: '🔴', name: 'Laser Turret', cls: 'enemy' },
            { id: 'enemy_hacker', icon: '💻', name: 'Hacker', cls: 'enemy' },
            { id: 'enemy_mech_spider', icon: '🕷️', name: 'Mech Spider', cls: 'enemy' },
            { id: 'enemy_ai_core', icon: '🧠', name: 'AI Core', cls: 'enemy' }
        ]
    },
    {
        id: 'biome_space', label: '🚀 Espaço',
        items: [
            { id: 'enemy_asteroid', icon: '☄️', name: 'Asteroide', cls: 'enemy' },
            { id: 'enemy_space_pirate', icon: '🏴‍☠️', name: 'Pirata', cls: 'enemy' },
            { id: 'enemy_alien_queen', icon: '👽', name: 'Alien Queen', cls: 'enemy' },
            { id: 'enemy_cosmic_horror', icon: '🌌', name: 'Horror', cls: 'enemy' },
            { id: 'enemy_star_eater', icon: '⭐', name: 'Star Eater', cls: 'enemy' }
        ]
    },
    {
        id: 'events', label: '🎯 Eventos',
        items: [
            { id: 'dragon_spawn', icon: '🐉', name: 'Dragão', cls: 'event' },
            { id: 'global_laser_trigger', icon: '📡', name: 'Laser Global', cls: 'event danger' },
            { id: 'goal', icon: '🚪', name: 'Portal Saída', cls: 'goal' },
            { id: 'event_electric_storm', icon: '⚡', name: 'Tempestade', cls: 'event' },
            { id: 'event_meteor_shower', icon: '☄️', name: 'Meteoros', cls: 'event' },
            { id: 'event_low_gravity', icon: '🌙', name: 'Grav. Baixa', cls: 'event' },
            { id: 'event_fog', icon: '🌫️', name: 'Neblina', cls: 'event' }
        ]
    }
];

let gdMode = 'build';
let gdCurrentCategory = 'platforms';
let gdSlotAction = 'save';

const LevelEditor = {
    initialized: false,

    init() {
        if (this.initialized) return;
        this.buildTabs();
        this.showCategory('platforms');
        this.initialized = true;
    },

    buildTabs() {
        const tabsEl = document.getElementById('gdEditorTabs');
        if (!tabsEl) return;
        tabsEl.innerHTML = '';
        EDITOR_CATEGORIES.forEach((cat, i) => {
            const btn = document.createElement('button');
            btn.className = 'gd-tab' + (i === 0 ? ' active' : '');
            btn.textContent = cat.label;
            btn.dataset.category = cat.id;
            btn.onclick = () => this.showCategory(cat.id, btn);
            tabsEl.appendChild(btn);
        });
    },

    showCategory(categoryId, tabBtn) {
        gdCurrentCategory = categoryId;
        document.querySelectorAll('#gdEditorTabs .gd-tab').forEach(t => t.classList.remove('active'));
        if (tabBtn) tabBtn.classList.add('active');
        else {
            const tab = document.querySelector(`#gdEditorTabs .gd-tab[data-category="${categoryId}"]`);
            if (tab) tab.classList.add('active');
        }

        const itemsEl = document.getElementById('gdEditorItems');
        if (!itemsEl) return;
        itemsEl.innerHTML = '';

        const cat = EDITOR_CATEGORIES.find(c => c.id === categoryId);
        if (!cat) return;

        cat.items.forEach(item => {
            const btn = document.createElement('button');
            btn.className = 'gd-item-btn' + (item.cls ? ' ' + item.cls : '');
            btn.title = item.name;
            btn.innerHTML = `<span class="gd-item-icon">${item.icon}</span><span class="gd-item-name">${item.name}</span>`;
            btn.onclick = () => {
                document.querySelectorAll('#gdEditorItems .gd-item-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                if (typeof setEditItem === 'function') setEditItem(item.id);
                if (gdMode === 'delete' || gdMode === 'edit') setGDMode('build');
            };
            itemsEl.appendChild(btn);
        });
    }
};

function setGDMode(mode) {
    gdMode = mode;
    document.querySelectorAll('.gd-mode-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });
    if (typeof setEditorMode === 'function') setEditorMode(mode);
    else if (typeof setEditorTool === 'function') {
        if (mode === 'build') setEditorTool('place');
        else setEditorTool('select');
    }
}

function showSaveSlots() {
    gdSlotAction = 'save';
    const title = document.getElementById('gdModalTitle');
    if (title) title.textContent = '💾 SALVAR FASE';
    updateSlotInfo();
    document.getElementById('gdSlotsModal')?.classList.add('active');
}

function showLoadSlots() {
    gdSlotAction = 'load';
    const title = document.getElementById('gdModalTitle');
    if (title) title.textContent = '📂 CARREGAR FASE';
    updateSlotInfo();
    document.getElementById('gdSlotsModal')?.classList.add('active');
}

function updateSlotInfo() {
    for (let i = 1; i <= 5; i++) {
        const data = localStorage.getItem('gdEditorSlot' + i) || localStorage.getItem('customLevel_' + i);
        const info = document.getElementById('slotInfo' + i);
        if (!info) continue;
        if (data) {
            try {
                const parsed = JSON.parse(data);
                const count = (parsed.platforms?.length || 0) + (parsed.enemies?.length || 0) +
                    (parsed.coins?.length || 0) + (parsed.hazards?.length || 0) +
                    (parsed.items?.length || 0) + (parsed.interactiveObjects?.length || 0);
                info.textContent = count + ' objetos';
                info.style.color = '#0f0';
            } catch (e) {
                info.textContent = 'Vazio';
                info.style.color = '#666';
            }
        } else {
            info.textContent = 'Vazio';
            info.style.color = '#666';
        }
    }
}

function handleSlotAction(slotNum) {
    if (gdSlotAction === 'save') {
        if (typeof saveGDLevel === 'function') saveGDLevel(slotNum);
        else if (typeof saveSlot === 'function') saveSlot(slotNum);
    } else {
        if (typeof loadGDLevel === 'function') loadGDLevel(slotNum);
        else if (typeof loadSlot === 'function') loadSlot(slotNum);
    }
    closeGDModal();
}

function closeGDModal() {
    document.getElementById('gdSlotsModal')?.classList.remove('active');
}

function clearGDLevel() {
    if (!confirm('⚠️ Limpar toda a fase? Esta ação não pode ser desfeita!')) return;
    if (typeof clearLevelData === 'function') clearLevelData();
    else {
        ['platforms', 'enemies', 'coins', 'items', 'spikes', 'hazards', 'geysers', 'lavas', 'ladders', 'entrances', 'interactiveObjects'].forEach(k => {
            if (typeof window[k] !== 'undefined') window[k] = [];
        });
        if (typeof goal !== 'undefined') goal = { x: 0, y: 0, w: 50, h: 80 };
        if (typeof boss !== 'undefined') boss = null;
        if (typeof dragon !== 'undefined') dragon = null;
        if (typeof mapLaser !== 'undefined') mapLaser = null;
    }
    alert('✅ Fase limpa!');
}

function exitGDEditor() {
    document.body.classList.remove('editor-mode');
    if (typeof exitEditor === 'function') exitEditor();
    else location.reload();
}

function saveGDLevel(slotNum) {
    const data = typeof getLevelData === 'function' ? getLevelData() : {};
    const json = JSON.stringify(data);
    localStorage.setItem('gdEditorSlot' + slotNum, json);
    localStorage.setItem('customLevel_' + slotNum, json);
    alert('✅ Fase salva no SLOT ' + slotNum + '!');
}

function loadGDLevel(slotNum) {
    const data = localStorage.getItem('gdEditorSlot' + slotNum) || localStorage.getItem('customLevel_' + slotNum);
    if (!data) { alert('⚠️ SLOT ' + slotNum + ' está vazio!'); return; }
    try {
        if (typeof setLevelData === 'function') setLevelData(JSON.parse(data));
        else alert('❌ Erro: função de carregar não disponível');
        alert('✅ Fase carregada do SLOT ' + slotNum + '!');
    } catch (e) {
        alert('❌ Erro ao carregar fase!');
    }
}

document.addEventListener('DOMContentLoaded', () => LevelEditor.init());

console.log('✅ level-editor.js carregado - ' + EDITOR_CATEGORIES.length + ' categorias');
