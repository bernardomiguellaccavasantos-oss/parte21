// Sistema Mestre RPG v3.0 - Script Principal
class PainelMestreRPG {
    constructor() {
        this.personagens = JSON.parse(localStorage.getItem('personagensRPG')) || [];
        this.mapaPins = JSON.parse(localStorage.getItem('mapaPins')) || [];
        this.blocoNotas = localStorage.getItem('blocoNotas') || '';
        this.ataquesCount = 5;
        this.init();
    }

    init() {
        this.renderPersonagens();
        this.initMapa();
        this.initBlocoNotas();
        this.initAtaques();
        this.aplicarBuffsRaca();
    }

    // === SISTEMA DE RAÇAS ===
    getBuffsRaca(raca) {
        const racas = {
            humano: { per: -1, vid: 1 },
            elfo: { for: -1, per: -1, agi: 1, car: 1 },
            anao: { for: -1, int: 1 },
            dragonborn: { car: -2, agi: 1, for: 1 },
            orc: { car: -2, sor: -1, vid: 1, for: 2 },
            goblin: { car: -1, int: -1, sor: 1, agi: 1 },
            tiefling: { car: -1, sor: -1, for: 2 },
            fada: { for: -2, car: 2 },
            tritao: { agi: 1, vid: 1, for: -1, int: -1 },
            'meio-fera': {}
        };
        return racas[raca] || {};
    }

    aplicarBuffsRaca() {
        const raca = document.getElementById('charRace').value;
        const buffs = this.getBuffsRaca(raca);
        
        // Reset para valores base
        const baseValues = { vida: 10, forca: 10, agilidade: 10, sorte: 10, carisma: 10, inteligencia: 10, percepcao: 10 };
        
        Object.keys(buffs).forEach(attr => {
            const input = document.getElementById(attr);
            if (input) {
                const valorBase = parseInt(input.dataset.base) || baseValues[attr];
                input.value = Math.max(1, valorBase + buffs[attr]);
            }
        });
    }

    // === GESTÃO DE PERSONAGENS ===
    initAtaques() {
        const container = document.getElementById('ataques-container');
        container.innerHTML = '';
        for (let i = 0; i < 5; i++) {
            this.addAtaque();
        }
    }

    addAtaque() {
        const container = document.getElementById('ataques-container');
        const div = document.createElement('div');
        div.className = 'ataque-item';
        div.innerHTML = `
            <input type="text" placeholder="Nome do Ataque