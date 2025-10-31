document.addEventListener("DOMContentLoaded", function() {

    // --- (Req. 5) LOS 3 PROMPTS [Estilo Smash Ultimate Colorido] ---

    // Prompt 1: Preguntar el nombre
    const nombreVisitante = prompt("¡PREPÁRATE PARA LA BATALLA! Ingresa tu Gamertag:");
    
    // Prompt 2: Preguntar por la universidad
    const esDeUMG = prompt("¿Eres un luchador de la UMG? (Escribe Sí o No)");
    
    // Prompt 3: Preguntar qué quiere ver
    const interes = prompt("¡Elige tu destino! ¿Qué quieres explorar? (Escribe: Perfil, Misión, o Baúl)");

    // --- Lógica para usar las respuestas ---
    const mainTitle = document.getElementById("main-title");
    const playerSubtitle = document.getElementById("player-subtitle");

    if (nombreVisitante) {
        mainTitle.textContent = `¡${nombreVisitante.toUpperCase()} AL ATAQUE!`;
        playerSubtitle.textContent = `Bienvenido al portafolio de Ericsso.`;
    } else {
        mainTitle.textContent = "ERICSSO WILLIAN VALENCIA";
        playerSubtitle.textContent = "¡Un nuevo retador se acerca!";
    }

    if (esDeUMG && (esDeUMG.toLowerCase() === 'sí' || esDeUMG.toLowerCase() === 'si')) {
        playerSubtitle.textContent += " ¡Roster UMG confirmado!";
    }

    // --- Navegación por Pestañas (Modo de Juego) ---
    const navTabs = document.querySelectorAll('.nav-tab');
    const tabContents = document.querySelectorAll('.stage-content');

    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;
            navTabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    let tabInicial = 'about';
    if (interes) {
        if (interes.toLowerCase().includes('misión') || interes.toLowerCase().includes('mision') || interes.toLowerCase().includes('proyecto')) {
            tabInicial = 'purpose';
        } else if (interes.toLowerCase().includes('baúl') || interes.toLowerCase().includes('baul') || interes.toLowerCase().includes('archivos')) {
            tabInicial = 'upload-section';
        } else if (interes.toLowerCase().includes('perfil') || interes.toLowerCase().includes('datos')) {
            tabInicial = 'about';
        }
    }
    document.querySelector(`.nav-tab[data-tab="${tabInicial}"]`).click();
});