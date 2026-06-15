// Genesis Platform - Procedural Generation System
console.log('🎲 Carregando procedural-system.js...');
const proceduralSystem = {
    seed: Math.floor(Math.random() * 999999),
    rng(max) { this.seed = (this.seed * 1664525 + 1013904223) & 0xffffffff; return Math.abs(this.seed % max); },
    generateLevel(difficulty) {
        return {
            platforms: Array.from({length: 8 + this.rng(5)}, (_, i) => ({
                x: 50 + this.rng(700), y: 100 + this.rng(300), w: 80 + this.rng(120), h: 20
            })),
            enemies: Array.from({length: 3 + difficulty}, (_, i) => ({
                type: ['basic','fast','tank','shooter'][this.rng(4)], x: 100 + this.rng(600), y: 50
            })),
            powerups: this.rng(3) === 0 ? [{ type: ['shield','speed','damage'][this.rng(3)], x: 200 + this.rng(400), y: 200 }] : []
        };
    },
    generateName() {
        const adj = ['Sombrio','Eterno','Arcano','Vazio','Divino','Caótico','Primordial'];
        const noun = ['Abismo','Portal','Nexo','Domínio','Santuário','Labirinto','Fortaleza'];
        return adj[this.rng(adj.length)] + ' ' + noun[this.rng(noun.length)];
    }
};
console.log('✅ procedural-system.js carregado. Seed:', proceduralSystem.seed);
