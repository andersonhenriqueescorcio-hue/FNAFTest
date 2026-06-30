// 1. Banco de Imagens dos Jumpscares
const animatronics = {
    freddy: "imagens/freddy.gif",
    foxy: "imagens/foxy.gif",
    bonnie: "imagens/bonnie.gif",
    chica: "imagens/chica.gif",
    goldenfreddy: "imagens/gb.gif",
    puppet: "imagens/puppet.gif",
    mango: "imagens/mango.gif",
    springtrap: "imagens/jumpspring.gif"

};

let tempoRestante = 10;
const elementoContador = document.getElementById('countdown-text');

// 2. Sistema Avançado de Loop Sem Pausa (Seamless Audio Loop)
let musicaAtiva = 1;
let loopIntervalo = null;

function gerenciarLoopPerfeito() {
    const trilha1 = document.getElementById('ambient-music-1');
    const trilha2 = document.getElementById('ambient-music-2');

    if (!trilha1 || !trilha2) return;

    // Se o intervalo já estiver rodando, não duplica
    if (loopIntervalo) return;

    // Inicia a primeira trilha
    trilha1.volume = 0.25;
    trilha1.play().catch(e => console.log("Aguardando clique inicial..."));

    // Verifica a cada 100ms se a música está perto do fim para alternar os players
    loopIntervalo = setInterval(() => {
        if (musicaAtiva === 1) {
            // Se a trilha 1 está quase no fim (faltando 0.3 segundos), solta a trilha 2
            if (trilha1.currentTime >= trilha1.duration - 0.1) {
                trilha2.currentTime = 0;
                trilha2.volume = 0.10;
                trilha2.play().catch(e => {});
                musicaAtiva = 2;
            }
        } else {
            // Se a trilha 2 está quase no fim, solta a trilha 1 de volta
            if (trilha2.currentTime >= trilha2.duration - 0.3) {
                trilha1.currentTime = 0;
                trilha1.volume = 0.25;
                trilha1.play().catch(e => {});
                musicaAtiva = 1;
            }
        }
    }, 100);
}

// Ativa o gerenciador no primeiro clique na página
window.addEventListener('click', gerenciarLoopPerfeito);
window.addEventListener('keydown', gerenciarLoopPerfeito);

// 3. Função do Jumpscare em Tela Cheia
function triggerJumpscare(imageSrc) {
    const overlay = document.getElementById('jumpscare-overlay');
    const img = document.getElementById('jumpscare-img');
    const sound = document.getElementById('jumpscare-sound');

    if (img && overlay && sound) {
        img.src = imageSrc;
        overlay.classList.remove('hidden');

        sound.currentTime = 0;
        sound.volume = 1.0;
        sound.play().catch(e => console.log("Erro no som do jumpscare:", e));

        setTimeout(() => {
            overlay.classList.add('hidden');
        }, 1200);
    }
}

function triggerClickJumpscare(character) {
    triggerJumpscare(animatronics[character]);
}

// 4. Temporizador e Sorteio (A cada 10 segundos)
setInterval(() => {
    tempoRestante--;

    if (elementoContador) {
        if (tempoRestante > 0) {
            elementoContador.innerHTML = `ALERTA: PRÓXIMA ATIVIDADE EM <span style="color:#ff003c; text-shadow: 0 0 5px #ff003c; font-weight:bold;">${tempoRestante}s</span>.<br>FICA ESPERTO!`;
        } else {
            elementoContador.innerHTML = `<span style="color:#ffcc00; text-shadow: 0 0 5px #ffcc00; font-weight:bold;">ATIVIDADE DETETADA!</span>`;
        }
    }

    if (tempoRestante <= 0) {
        const ghost = document.getElementById('ghost-animatronic');

        if (ghost && !ghost.classList.contains('hidden')) {
            ghost.classList.add('hidden');
        }

        // Sorteio: 40% Balloon Boy (ÁUDIO PURO), 60% Animatrónicos Normais (VISUAL)
        const chance = Math.random();

        if (chance < 0.4) {
            // --- EVENTO DO BALLOON BOY (APENAS SOM) ---
            const somHello = document.getElementById('bb-hello');
            const somLaugh = document.getElementById('bb-laugh');

            const somSorteado = Math.random() < 0.5 ? somHello : somLaugh;

            if (somSorteado) {
                somSorteado.pause();
                somSorteado.currentTime = 0;
                somSorteado.volume = 0.8;
                somSorteado.play().catch(e => console.log("Erro ao tocar o áudio do BB:", e));
            }

        } else if (ghost) {
            // --- EVENTO VISUAL (FREDDY, FOXY, BONNIE, CHICA NOS CANTOS) ---
            const keys = Object.keys(animatronics);
            const randomCharacter = keys[Math.floor(Math.random() * keys.length)];

            const positions = [
                { bottom: '20px', right: '20px' },
                { bottom: '20px', left: '20px' },
                { top: '120px', left: '20px' },
                { top: '120px', right: '20px' }
            ];

            const randomPos = positions[Math.floor(Math.random() * positions.length)];

            ghost.style.top = randomPos.top || 'auto';
            ghost.style.bottom = randomPos.bottom || 'auto';
            ghost.style.left = randomPos.left || 'auto';
            ghost.style.right = randomPos.right || 'auto';
            ghost.style.backgroundImage = `url('${animatronics[randomCharacter]}')`;

            ghost.onclick = () => {
                ghost.classList.add('hidden');
                triggerJumpscare(animatronics[randomCharacter]);
            };

            ghost.classList.remove('hidden');
        }

        tempoRestante = 10;
    }

}, 1000);