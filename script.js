// --- CONFIGURACIÓN ---
const fechaInicio = new Date("2023-11-09T13:52:00"); 

// Elementos
const pasoIntro = document.getElementById('paso-intro');
const pasoPregunta = document.getElementById('paso-pregunta');
const pasoFinal = document.getElementById('paso-final');
const audio1 = document.getElementById('audio1');
const audio2 = document.getElementById('audio2');
const btnNo = document.getElementById('btnNo');
const btnSi = document.getElementById('btnSi');

// --- 1. INTRO ---
function comenzarExperiencia() {
    pasoIntro.classList.add('hidden');
    pasoPregunta.classList.remove('hidden');
    crearCorazones(); // Empiezan a caer corazones
    audio1.play().catch(e => console.log("Audio bloq"));
}

// --- 2. BOTONES (EMPUJAR) ---
let sizeSi = 1; // Tamaño base en REM

function esquivar() {
    // 1. Aumentamos el tamaño de la fuente del SI (esto empuja físicamente al NO)
    sizeSi += 0.2; 
    btnSi.style.fontSize = `${sizeSi}rem`;
    btnSi.style.padding = `${12 + (sizeSi * 2)}px ${25 + (sizeSi * 5)}px`; // Crece el padding también
    
    // 2. Texto persuasivo en el NO
    const frases = ["¿Seguuuuura?", "Tas crazy", "Dale al otro ombe", "Error por black", "No funciona", "Nada tita?", "iiii que manca"];
    btnNo.innerText = frases[Math.floor(Math.random() * frases.length)];

    // 3. Mover un poco el NO para que sea difícil
    const x = Math.random() * 100 - 50; 
    const y = Math.random() * 100 - 50;
    btnNo.style.transform = `translate(${x}px, ${y}px)`;
}

// --- 3. ACEPTAR ---
function aceptar() {
    pasoPregunta.classList.add('hidden');
    pasoFinal.classList.remove('hidden');
    
    // Cambio música
    audio1.pause();
    audio2.volume = 0.2;
    audio2.play();
    
    lanzarConfeti();
    iniciarContador();
    iniciarIdiomas(); // Empieza el loop de Te Amo
}

// --- 4. CONTADOR PRECISO (AÑOS, MESES, DÍAS) ---
function iniciarContador() {
    actualizarReloj();
    setInterval(actualizarReloj, 1000);
}

function actualizarReloj() {
    const ahora = new Date();
    
    // Calcular diferencias básicas
    let anios = ahora.getFullYear() - fechaInicio.getFullYear();
    let meses = ahora.getMonth() - fechaInicio.getMonth();
    let dias = ahora.getDate() - fechaInicio.getDate();
    
    // Ajustar si los días son negativos (pedir prestado al mes anterior)
    if (dias < 0) {
        meses--;
        // Obtener días del mes anterior
        const ultimoDiaMesAnterior = new Date(ahora.getFullYear(), ahora.getMonth(), 0).getDate();
        dias += ultimoDiaMesAnterior;
    }

    // Ajustar si los meses son negativos (pedir prestado al año anterior)
    if (meses < 0) {
        anios--;
        meses += 12;
    }

    // Calcular horas, minutos y segundos de la diferencia del día
    let horas = ahora.getHours() - fechaInicio.getHours();
    let minutos = ahora.getMinutes() - fechaInicio.getMinutes();
    let segundos = ahora.getSeconds() - fechaInicio.getSeconds();

    if (segundos < 0) { segundos += 60; minutos--; }
    if (minutos < 0) { minutos += 60; horas--; }
    if (horas < 0) { horas += 24; /* No restamos día porque ya se calculó arriba con fechas */ }

    // Formatear texto en una línea
    const texto = `${anios} Años, ${meses} Meses, ${dias} Días, ${horas} Hrs, ${minutos} Min, ${segundos} Seg`;
    document.getElementById('reloj').innerText = texto;
}

// --- 5. TE AMO EN IDIOMAS ---
const idiomas = [
    "Te Amo ❤️", // Español
    "I Love You ❤️", // Inglés
    "Je t'aime ❤️", // Francés
    "Ti Amo ❤️", // Italiano
    "Ich liebe dich ❤️", // Alemán
    "Eu te amo ❤️", // Portugués
    "Aishiteru (愛してる) ❤️", // Japonés
    "Saranghae (사랑해) ❤️", // Coreano
    "Ya Habibi (يا حبيبي) ❤️", // Árabe
    "Lyublyu tebya (Люблю тебя) ❤️" // Ruso
];

let indiceIdioma = 0;
function iniciarIdiomas() {
    setInterval(() => {
        const elemento = document.getElementById('texto-cambiante');
        // Efecto fade-out
        elemento.style.opacity = 0;
        
        setTimeout(() => {
            indiceIdioma = (indiceIdioma + 1) % idiomas.length;
            elemento.innerText = idiomas[indiceIdioma];
            // Efecto fade-in
            elemento.style.opacity = 1;
        }, 500); // Espera medio segundo invisible para cambiar texto
    }, 4000); // Cada 4 segundos
}

// ... (Tus configuraciones anteriores de fecha, audios, intro, botones, etc se mantienen igual) ...

// --- 6. GALERÍA / OCULTAR TARJETA ---
let tarjetaOculta = false;

function cambiarFoto() {
    // Al tocar la polaroid, alternamos la visibilidad de la tarjeta
    const card = document.getElementById('paso-final'); // O el ID de tu tarjeta principal
    // Nota: Como 'paso-final' es un div interno, mejor ocultamos el contenedor '.card' visible
    // Buscamos el elemento que tenga la clase 'card' y no esté hidden
    const tarjetaVisible = document.querySelector('.card:not(.hidden)');
    
    if (tarjetaVisible) {
        tarjetaVisible.classList.add('card-hidden');
        tarjetaOculta = true;
        mostrarHintVolver();
    }
}

// Función para mostrar mensaje temporal
function mostrarHintVolver() {
    const hint = document.createElement('div');
    hint.id = "hint-volver";
    hint.innerText = "✨ Toca la pantalla para volver ✨";
    document.body.appendChild(hint);
    
    // Fade In
    setTimeout(() => { hint.style.opacity = 1; }, 100);
    
    // Fade Out
    setTimeout(() => { 
        hint.style.opacity = 0; 
        setTimeout(() => hint.remove(), 500);
    }, 3000);
}

// Evento global para recuperar la tarjeta
document.addEventListener('click', (e) => {
    if (tarjetaOculta) {
        // Si tocamos cualquier cosa que NO sea la polaroid (para evitar loop)
        // Aunque como la tarjeta está oculta (pointer-events: none), el click pasará al body directo.
        const tarjetaVisible = document.querySelector('.card.card-hidden');
        if (tarjetaVisible) {
            tarjetaVisible.classList.remove('card-hidden');
            tarjetaOculta = false;
        }
    }
});


// --- 7. CARTA DESPLEGABLE (LOGICA MARGEN EXACTO) ---
function toggleCarta() {
    const sobre = document.getElementById('sobre');
    const hint = document.getElementById('hintSobre');
    const carta = document.getElementById('contenidoCarta');
    
    sobre.classList.toggle('open');
    
    if (sobre.classList.contains('open')) {
        hint.style.opacity = 0;
        
        // Calculamos cuánto mide la carta de alto
        const alturaCarta = carta.scrollHeight;
        // El margen debe ser lo que sobresale del sobre (aprox altura - 80px que quedan dentro)
        // Ajusta este "- 60" si sientes que deja mucho o poco espacio
        const margenNecesario = Math.max(alturaCarta - 60, 20); 
        
        sobre.style.marginBottom = margenNecesario + "px";
        
    } else {
        hint.style.opacity = 1;
        // Al cerrar, forzamos margen 0 para eliminar el espacio vacío
        sobre.style.marginBottom = "0px";
    }
}

// --- 8. LLUVIA DE CORAZONES ---
function crearCorazones() {
    const container = document.getElementById('hearts-container');
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerText = '❤️'; // Puedes alternar emojis: 💖, 💘, 💝
        
        // Posición aleatoria
        heart.style.left = Math.random() * 100 + 'vw';
        
        // Tamaño aleatorio
        const size = Math.random() * 1.5 + 0.5; // Entre 0.5rem y 2rem
        heart.style.fontSize = size + 'rem';
        
        // Duración aleatoria de caída
        heart.style.animationDuration = Math.random() * 3 + 2 + 's'; // Entre 2 y 5s
        
        container.appendChild(heart);
        
        // Eliminar del DOM después de caer para no saturar memoria
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 300); // Crea un corazón cada 300ms
}

// --- 9. CONFETI FINAL ---
function lanzarConfeti() {
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInOut(min, max) { return Math.random() * (max - min) + min; }

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);

        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInOut(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInOut(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

function voltearCalendario() {
    const flipper = document.getElementById('flipper-reloj');
    flipper.classList.toggle('flip-active');
}