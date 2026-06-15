// Genesis Platform - MODO IA GROQ
// Powered by Groq AI (llama3-70b-8192)
console.log('🤖 Carregando groq-ai-mode.js...');

const GROQ_CONFIG = {
    apiKey: localStorage.getItem('genesis_groq_key') || '',
    model: 'llama3-70b-8192',
    apiUrl: 'https://api.groq.com/openai/v1/chat/completions',
    maxTokens: 400,
    temperature: 0.85,
};

const groqAI = {
    active: false,
    chatHistory: [],
    currentTheme: 'cyber',
    currentDifficulty: 'normal',
    narratorPersonality: 'épico e dramático',
    buffApplied: false,

    getSystemPrompt() {
        const themes = {
            cyber: 'um mundo cyberpunk distópico cheio de IA rebelde e megacorporações',
            fantasy: 'um reino de fantasia medieval com dragões, magia e heróis lendários',
            horror: 'um pesadelo cósmico onde entidades além da compreensão humana existem',
            space: 'uma galáxia em guerra entre facções estelares e civilizações alienígenas',
            void: 'o vazio eterno onde a realidade se dissolve e apenas a força pura sobrevive',
        };
        const difficulties = {
            iniciante: 'encorajador e amigável, dando dicas ao jogador',
            normal: 'equilibrado entre desafiador e justo',
            hardcore: 'implacável, sem misericórdia, cada passo pode ser o último',
            lendario: 'brutal e épico, onde apenas os verdadeiros lendários sobrevivem',
        };
        return `Você é o MESTRE DA DUNGEON de Genesis, um jogo de plataforma de ação extremamente épico ambientado em ${themes[this.currentTheme] || themes.cyber}.

Seu estilo é ${this.narratorPersonality}, ${difficulties[this.currentDifficulty] || difficulties.normal}.

REGRAS:
- Responda SEMPRE em Português Brasileiro
- Máximo 3 frases por resposta
- Use emojis relevantes (⚔️🌑💀🔥👑💎🏆)
- Crie narrativa imersiva baseada no contexto do jogo
- Quando gerar inimigos, use formato: [INIMIGO: nome|hp|velocidade|habilidade]
- Quando dar buff, use formato: [BUFF: tipo|valor|duração]
- Quando dar recompensa, use formato: [RECOMPENSA: tipo|quantidade]
- Mantenha consistência com o tema escolhido`;
    },

    async chat(userMessage) {
        if (!GROQ_CONFIG.apiKey) {
            return '❌ Configure sua API Key do Groq primeiro! Insira ela no campo acima e clique em SALVAR.';
        }
        this.chatHistory.push({ role: 'user', content: userMessage });
        if (this.chatHistory.length > 20) this.chatHistory = this.chatHistory.slice(-20);

        try {
            const response = await fetch(GROQ_CONFIG.apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + GROQ_CONFIG.apiKey },
                body: JSON.stringify({
                    model: GROQ_CONFIG.model,
                    messages: [{ role: 'system', content: this.getSystemPrompt() }, ...this.chatHistory],
                    max_tokens: GROQ_CONFIG.maxTokens,
                    temperature: GROQ_CONFIG.temperature,
                }),
            });
            if (!response.ok) {
                const err = await response.json();
                return '❌ Erro Groq: ' + (err.error?.message || response.statusText);
            }
            const data = await response.json();
            const aiMessage = data.choices[0].message.content;
            this.chatHistory.push({ role: 'assistant', content: aiMessage });
            this.parseAICommands(aiMessage);
            return aiMessage;
        } catch (e) {
            return '❌ Erro de conexão: ' + e.message;
        }
    },

    parseAICommands(text) {
        // Parse [INIMIGO: nome|hp|vel|habilidade]
        const enemyMatch = text.match(/\[INIMIGO:\s*([^|]+)\|(\d+)\|(\d+)\|([^\]]+)\]/i);
        if (enemyMatch && typeof enemies !== 'undefined') {
            const [, name, hp, speed, ability] = enemyMatch;
            enemies.push({
                x: typeof player !== 'undefined' ? player.x + 200 + Math.random()*100 : 400,
                y: 50, w: 35, h: 35,
                hp: parseInt(hp), maxHp: parseInt(hp), speed: parseInt(speed),
                color: '#' + Math.floor(Math.random()*0xffffff).toString(16).padStart(6,'0'),
                type: 'ai_summoned', name: name.trim(), aiAbility: ability.trim(),
                vx: 0, vy: 0, onGround: false, shootCooldown: 60,
                points: parseInt(hp) * 10,
            });
        }
        // Parse [BUFF: tipo|valor|duração]
        const buffMatch = text.match(/\[BUFF:\s*([^|]+)\|(\d+)\|(\d+)\]/i);
        if (buffMatch && typeof player !== 'undefined') {
            const [, type, value, duration] = buffMatch;
            this.applyBuff(type.trim(), parseInt(value), parseInt(duration));
        }
        // Parse [RECOMPENSA: tipo|quantidade]
        const rewardMatch = text.match(/\[RECOMPENSA:\s*([^|]+)\|(\d+)\]/i);
        if (rewardMatch) {
            const [, type, amount] = rewardMatch;
            this.giveReward(type.trim(), parseInt(amount));
        }
    },

    applyBuff(type, value, duration) {
        if (typeof player === 'undefined') return;
        const t = type.toLowerCase();
        if (t.includes('vida') || t.includes('hp') || t.includes('life')) {
            if (typeof lives !== 'undefined') { window.lives = Math.min((window.lives || 3) + value, 10); }
            if (typeof addFloatingText === 'function') addFloatingText(player.x, player.y - 40, '+' + value + ' VIDA!', '#0f0');
        } else if (t.includes('velocidade') || t.includes('speed')) {
            player.speedBoost = (player.speedBoost || 0) + value;
            setTimeout(() => { if(player) player.speedBoost = Math.max(0, (player.speedBoost||0) - value); }, duration * 16);
            if (typeof addFloatingText === 'function') addFloatingText(player.x, player.y - 40, '⚡ VELOCIDADE+' + value, '#0ff');
        } else if (t.includes('dano') || t.includes('damage')) {
            player.damageBoost = (player.damageBoost || 0) + value;
            setTimeout(() => { if(player) player.damageBoost = Math.max(0, (player.damageBoost||0) - value); }, duration * 16);
            if (typeof addFloatingText === 'function') addFloatingText(player.x, player.y - 40, '💥 DANO+' + value, '#f00');
        } else if (t.includes('escudo') || t.includes('shield')) {
            player.shield = (player.shield || 0) + value;
            if (typeof addFloatingText === 'function') addFloatingText(player.x, player.y - 40, '🛡️ ESCUDO+' + value, '#0af');
        }
    },

    giveReward(type, amount) {
        const t = type.toLowerCase();
        if (t.includes('moeda') || t.includes('coin') || t.includes('gold')) {
            if (typeof window.coinsTotal !== 'undefined') window.coinsTotal += amount;
            else if (typeof coinsTotal !== 'undefined') coinsTotal += amount;
            if (typeof addFloatingText === 'function' && typeof player !== 'undefined') {
                addFloatingText(player.x, player.y - 60, '+' + amount + ' 💰', '#ff0');
            }
        } else if (t.includes('cristal') || t.includes('crystal')) {
            if (typeof window.crystalsTotal !== 'undefined') window.crystalsTotal += amount;
            else if (typeof crystalsTotal !== 'undefined') crystalsTotal += amount;
            if (typeof addFloatingText === 'function' && typeof player !== 'undefined') {
                addFloatingText(player.x, player.y - 60, '+' + amount + ' 💎', '#0ff');
            }
        }
    },
};

// === UI FUNCTIONS ===

function openGroqModal() {
    const modal = document.getElementById('groqAIModal');
    if (modal) {
        modal.style.display = 'block';
        const input = document.getElementById('groqApiKeyInput');
        if (input && GROQ_CONFIG.apiKey) input.value = GROQ_CONFIG.apiKey;
    }
}

function closeGroqModal() {
    const modal = document.getElementById('groqAIModal');
    if (modal) modal.style.display = 'none';
}

function saveGroqKey() {
    const input = document.getElementById('groqApiKeyInput');
    if (input && input.value.trim()) {
        GROQ_CONFIG.apiKey = input.value.trim();
        localStorage.setItem('genesis_groq_key', GROQ_CONFIG.apiKey);
        appendGroqMessage('Sistema', '✅ API Key salva com sucesso! O Mestre da Dungeon está pronto.', '#0f0');
    } else {
        appendGroqMessage('Sistema', '❌ Insira uma API Key válida do Groq.', '#f00');
    }
}

function appendGroqMessage(sender, text, color) {
    const container = document.getElementById('groqChatContainer');
    if (!container) return;
    const msgDiv = document.createElement('div');
    msgDiv.style.cssText = 'margin-bottom:12px; padding:10px; background:rgba(0,0,0,0.4); border-radius:8px; border-left:3px solid ' + (color||'#0f0') + ';';
    msgDiv.innerHTML = '<span style="color:' + (color||'#0f0') + '; font-weight:bold; font-size:11px;">' + sender + '</span><br><span style="color:#ddd; font-size:13px; line-height:1.6;">' + text + '</span>';
    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
}

function setGroqLoading(loading) {
    const btn = document.querySelector('#groqAIModal button[onclick="sendGroqMessage()"]');
    if (btn) { btn.disabled = loading; btn.textContent = loading ? '...' : 'ENVIAR'; }
}

async function sendGroqMessage() {
    const input = document.getElementById('groqUserInput');
    if (!input || !input.value.trim()) return;
    const msg = input.value.trim();
    input.value = '';
    appendGroqMessage('Você', msg, '#0af');
    setGroqLoading(true);
    const reply = await groqAI.chat(msg);
    setGroqLoading(false);
    appendGroqMessage('Mestre da Dungeon 🤖', reply, '#0f0');
}

async function startGroqNarration() {
    const diff = document.getElementById('groqDifficulty')?.value || 'normal';
    const theme = document.getElementById('groqTheme')?.value || 'cyber';
    groqAI.currentDifficulty = diff;
    groqAI.currentTheme = theme;
    appendGroqMessage('Sistema', '📖 Gerando narrativa épica...', '#fa0');
    const phase = typeof currentPhase !== 'undefined' ? currentPhase : 1;
    const lives_val = typeof lives !== 'undefined' ? lives : 3;
    const msg = `Narre de forma épica a situação atual: o herói está na fase ${phase}, com ${lives_val} vidas, tema ${theme}, dificuldade ${diff}. Crie uma introdução dramática para a próxima batalha.`;
    const reply = await groqAI.chat(msg);
    appendGroqMessage('Mestre da Dungeon 🤖', reply, '#0f0');
}

async function generateGroqChallenge() {
    const diff = document.getElementById('groqDifficulty')?.value || 'normal';
    groqAI.currentDifficulty = diff;
    appendGroqMessage('Sistema', '⚔️ Gerando desafio especial...', '#fa0');
    const reply = await groqAI.chat('Crie um desafio especial único e criativo para o jogador neste momento. Deve ser algo que possa ser implementado no jogo de plataforma. Inclua recompensas épicas no formato [RECOMPENSA: tipo|quantidade].');
    appendGroqMessage('Mestre da Dungeon 🤖', reply, '#f80');
}

async function generateGroqEnemy() {
    const diff = document.getElementById('groqDifficulty')?.value || 'normal';
    appendGroqMessage('Sistema', '👹 Invocando inimigo lendário...', '#f00');
    const phase = typeof currentPhase !== 'undefined' ? currentPhase : 1;
    const reply = await groqAI.chat(`Crie um inimigo ÉPICO e único para a fase ${phase} com dificuldade ${diff}. Use o formato [INIMIGO: nome|hp|velocidade|habilidade] e descreva-o de forma dramática.`);
    appendGroqMessage('Mestre da Dungeon 🤖', reply, '#f00');
}

async function applyGroqBuffs() {
    appendGroqMessage('Sistema', '⚡ Solicitando poderes do Mestre...', '#ff0');
    const reply = await groqAI.chat('Conceda um BUFF poderoso e temático ao herói neste momento épico! Use o formato [BUFF: tipo|valor|duração] e anuncie de forma grandiosa. Tipos válidos: velocidade, dano, escudo, vida.');
    appendGroqMessage('Mestre da Dungeon 🤖', reply, '#ff0');
}

async function groqSummonBoss() {
    appendGroqMessage('Sistema', '👹 Invocando Boss Lendário via IA...', '#f80');
    const reply = await groqAI.chat('Invoque um BOSS lendário e único! Descreva-o com drama máximo. Use [INIMIGO: NomeDoBoss|50|2|habilidade_especial] para que ele apareça no jogo. Este boss deve ter uma história épica.');
    appendGroqMessage('Mestre da Dungeon 🤖', reply, '#f80');
}

async function groqGiveReward() {
    appendGroqMessage('Sistema', '🎁 Solicitando recompensa épica...', '#0ff');
    const reply = await groqAI.chat('O herói merece uma recompensa épica! Conceda moedas e cristais usando [RECOMPENSA: moedas|500] e [RECOMPENSA: cristais|50]. Anuncie com grandiosidade!');
    appendGroqMessage('Mestre da Dungeon 🤖', reply, '#0ff');
}

async function startGroqMode() {
    groqAI.active = true;
    closeGroqModal();
    const diff = document.getElementById('groqDifficulty')?.value || 'normal';
    const theme = document.getElementById('groqTheme')?.value || 'cyber';
    groqAI.currentDifficulty = diff;
    groqAI.currentTheme = theme;
    if (typeof setDifficulty === 'function') {
        const diffMap = { iniciante: 'NORMAL', normal: 'NORMAL', hardcore: 'HARDCORE', lendario: 'GOD' };
        setDifficulty(diffMap[diff] || 'NORMAL');
    }
    if (typeof initGame === 'function') {
        const phase = typeof currentPhase !== 'undefined' ? currentPhase : 1;
        initGame(phase);
        setTimeout(async () => {
            const msg = `O Modo IA foi ativado! Tema: ${theme}, Dificuldade: ${diff}. Narre o início épico desta aventura e conceda um buff inicial ao herói usando [BUFF: velocidade|2|300].`;
            const reply = await groqAI.chat(msg);
            if (typeof addFloatingText === 'function' && typeof player !== 'undefined') {
                addFloatingText(player.x, player.y - 80, '🤖 MODO IA ATIVO!', '#0f0');
            }
            console.log('🤖 Groq AI:', reply);
        }, 1000);
    }
}

// Load saved key on startup
if (GROQ_CONFIG.apiKey) {
    console.log('🤖 Groq API Key carregada do localStorage');
}

// Export
window.groqAI = groqAI;
window.openGroqModal = openGroqModal;
window.closeGroqModal = closeGroqModal;
window.saveGroqKey = saveGroqKey;
window.sendGroqMessage = sendGroqMessage;
window.startGroqNarration = startGroqNarration;
window.generateGroqChallenge = generateGroqChallenge;
window.generateGroqEnemy = generateGroqEnemy;
window.applyGroqBuffs = applyGroqBuffs;
window.groqSummonBoss = groqSummonBoss;
window.groqGiveReward = groqGiveReward;
window.startGroqMode = startGroqMode;

console.log('✅ groq-ai-mode.js carregado! Modo IA pronto.');
