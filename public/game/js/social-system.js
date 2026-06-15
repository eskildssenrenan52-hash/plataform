// Genesis Platform - Social System
console.log('👥 Carregando social-system.js...');
const socialSystem = {
    friends: [],
    guilds: [],
    messages: [],
    addFriend(name) { if (!this.friends.includes(name)) { this.friends.push(name); return true; } return false; },
    sendMessage(to, msg) { this.messages.push({ to, msg, time: Date.now() }); },
    createGuild(name) { this.guilds.push({ name, members: ['JOGADOR'], created: Date.now() }); },
    showSocial() { alert('👥 Sistema Social\n\nAmigos: ' + (this.friends.length || 'Nenhum ainda') + '\nGuildas: ' + (this.guilds.length || 'Nenhuma ainda') + '\n\nConvide amigos para jogar Genesis!'); }
};
function showSocial() { socialSystem.showSocial(); }
console.log('✅ social-system.js carregado');
