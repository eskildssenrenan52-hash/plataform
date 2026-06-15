// Genesis Platform - Optimization System  
console.log('⚡ Carregando optimization-system.js...');
const optimizationSystem = {
    fps: 60, targetFps: 60, frameTime: 0, lastFrameTime: 0,
    particleLimit: 100, enemyLimit: 50, shadowsEnabled: true,
    fpsSamples: [], adaptCounter: 0, qualityLevel: 2,

    autoOptimize() {
        const isMobile = /Android|iPhone|iPad/i.test(navigator.userAgent);
        if (isMobile) {
            this.particleLimit = 30;
            this.enemyLimit = 15;
            this.shadowsEnabled = false;
            this.qualityLevel = 0;
        }
        if (typeof GAME_CONFIG !== 'undefined' && isMobile) {
            GAME_CONFIG.performance.maxParticles = 30;
            GAME_CONFIG.performance.shadowBlur = false;
        }
    },

    measureFps(now) {
        if (this.lastFrameTime) {
            const delta = now - this.lastFrameTime;
            this.fps = Math.round(1000 / delta);
            this.fpsSamples.push(this.fps);
            if (this.fpsSamples.length > 30) this.fpsSamples.shift();
            this.adaptCounter++;
            if (this.adaptCounter >= 60) {
                this.adaptCounter = 0;
                this.adaptQuality();
            }
        }
        this.lastFrameTime = now;
    },

    adaptQuality() {
        if (this.fpsSamples.length < 10) return;
        const avg = this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length;
        if (avg < 40 && this.qualityLevel > 0) {
            this.qualityLevel--;
            this.particleLimit = Math.max(15, this.particleLimit - 10);
            this.enemyLimit = Math.max(8, this.enemyLimit - 3);
            this.shadowsEnabled = false;
            if (typeof GAME_CONFIG !== 'undefined') {
                GAME_CONFIG.performance.maxParticles = this.particleLimit;
                GAME_CONFIG.performance.shadowBlur = false;
            }
        } else if (avg > 55 && this.qualityLevel < 2) {
            this.qualityLevel++;
            this.particleLimit = Math.min(100, this.particleLimit + 5);
            this.enemyLimit = Math.min(50, this.enemyLimit + 2);
        }
    },

    shouldSkipEffect() {
        return this.qualityLevel === 0;
    },

    capParticles(list) {
        if (list.length > this.particleLimit) list.splice(0, list.length - this.particleLimit);
    }
};
optimizationSystem.autoOptimize();
console.log('✅ optimization-system.js carregado');
