/* =========================
   CONFIGURACIÓN DEL PROYECTO
========================= */

const nombres = "Isaac 💘 Paola";

// 👉 Cambia aquí la fecha de inicio de la relación
const fechaInicio = new Date("2024-07-06");

// 👉 Fecha del próximo aniversario
const fechaAniversario = new Date("2026-07-06");

/* =========================
   FRASES ROMÁNTICAS
========================= */

const frases = [
    "Eres mi lugar favorito.",
    "Cada día contigo es un regalo.",
    "Contigo todo tiene sentido.",
    "Te volvería a elegir mil veces.",
    "Mi vida es mejor desde que estás tú."
];

/* =========================
   CUANDO CARGA LA PÁGINA
========================= */

document.addEventListener("DOMContentLoaded", () => {

    generarEstrellas(120);
    generarCorazones(25);
    generarEstrellasFugaces(6);

    iniciarFrases();

    iniciarContadores();

    efectoCarta();

});

/* =========================
   ESTRELLAS
========================= */

function generarEstrellas(cantidad) {

    const container = document.getElementById("stars");

    for (let i = 0; i < cantidad; i++) {

        const star = document.createElement("div");

        star.classList.add("star");

        star.style.top = Math.random() * 100 + "vh";
        star.style.left = Math.random() * 100 + "vw";

        star.style.animationDuration = (Math.random() * 3 + 2) + "s";

        container.appendChild(star);
    }
}

/* =========================
   CORAZONES FLOTANTES
========================= */

function generarCorazones(cantidad) {

    const container = document.getElementById("hearts");

    for (let i = 0; i < cantidad; i++) {

        const heart = document.createElement("div");

        heart.classList.add("heart");

        heart.innerHTML = "❤";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.animationDuration = (Math.random() * 5 + 4) + "s";

        heart.style.fontSize = (Math.random() * 15 + 10) + "px";

        container.appendChild(heart);
    }
}

/* =========================
   ESTRELLAS FUGACES
========================= */

function generarEstrellasFugaces(cantidad) {

    const container = document.getElementById("shooting-stars");

    for (let i = 0; i < cantidad; i++) {

        const star = document.createElement("div");

        star.classList.add("shooting-star");

        star.style.top = Math.random() * 100 + "vh";
        star.style.left = Math.random() * 100 + "vw";

        star.style.animationDelay = Math.random() * 5 + "s";

        container.appendChild(star);
    }
}

/* =========================
   INICIAR CARTA (EFECTO MÁQUINA DE ESCRIBIR)
========================= */

function efectoCarta() {

    const letter = document.getElementById("letter");

    const texto = `
Feliz aniversario mi amor, feliz de cumplir 2 años juntos, gracias por estar a mi lado, por ser mi apoyo, 
mi compañera, mi amiga, sos la persona mas maravilla y importante que he conocido, sos muy especial para mi
me haces muyt feliz y que siento muy afortunado de tenerte en mi vida, gracias por todo lo que haces por mi
y por todo lo que me das, por tu amor, tu cariño, tu paciencia y tu comprension.
Desde el primer dia que te vi en persona me enamore de vos, supe que eras la persona con la que queria estar
y cada dia que pasa me doy cuenta de que no me equivoque para nada, sos la mujer de mi vida y quiero pasar por 
el resto de mis dias a tu lado, gracias por elegirme y amarme a pesar de mis errores, como ha pasado el tiempo tan rapido
que parece que fue ayer cuando veniamos hablando por primera vez, la pena que tenia al hablar con vos y que poco a poco
eso me fue cambiando y me fui enamorando de vos, todos esos momentos desde el primer dia que hablamos jamas los olvidare
esos momentos me hacen tan feliz de solo pensar como comenzo todo, y que hoy estemos juntos y dos años y aqui seguimos
estos 2 añitos han sido de los mejores de mi vida y espero que sean mucho mas, hasta que llegue el dia y que nos casemos
de ahi poder llegar a viejitos juntos y que recordemos todo lo que hemos pasado juntos y que sigamos como el prinmer dia
me acostumbre tanto a tu amor y tu cariño que no me imagino mi vida sin vos, era tanto lo que buscaba que te vine encontrando 
en la otra parte del mundo y quien diria que siendo del mismo pais nos venimos a enamorar en otro contintente, y todo fue 
tan rapido que no me di cuenta y poco a poco me vine enamorando, como lo has dicho, pareciera como que llevaramos tanto tiempo 
juntos y que nos conociamos de toda la vida, lo que viniste a hacerle a mi vida jamas me lo espere, que hayas llegado a  mi vida
y hacerme ese cambio tan grande, que me hiciste sentir cosas que jamas habia sentido, me hiciste enamorarme en un abrir y cerrar de 
ojos, me encanta como sos, nuestras locuras que ha hecho que esto sea mucho mas especial, y que a pesar de muchos problemas,
errores y dificultades que hemos pasado, seguimos saliendo adelante, y amo mucho eso y que no nos dejemos ir tan facilmente.
Cuando cumplimos nuestro primer año juntos ahi dije que seria para siempre, quizas pienses que yo no diria algo asi por como era
pero cada dia que pasaba solo queria que llegara el momento de estar juntos y no estar viendonos por videollamada y cada mes, eso 
me dejaba muy triste cuando ya tocaba separarnos y volver a la rutina de siempre en distancia, nunca te lo dije pero me dolia
mucho cuando te ibas, pasaba llorando, me sentia tan triste y quedar solo, y pensaba mucho el momento de volver a vernos y sentia tan 
eterno, solo queria ya poder estar cerca de vos, abrazarte y besarrte todo el tiempo y que nunca se acabara ese momento
y que no nos tuvieramos que separar nunca mas, y verte a diario, y ahora gracias a Dios que me dio esta oportunidad de poder estar 
cerca y a tu lado y permitirme poder abrazarte y besarte que era lo que mas queria, y no volvernos a seperar nunca mas.
Ahora que estamos juntos, quiero que sepas que te amo con todo mi corazon, no quiero que penses que no te amo, porque
te amo mas de lo que pensas, no quiero que penses que no me importas porque claro que me importas mas de lo que imaginas
jamas pienses en esas cosas, te amo demasiado mi amor y siempre estare a tu lado para cuidarte, proteferte y amarte mienntras me lo 
permitas, estare en todo momento para vos, TE AMO CON TODO MI CORAZON Y MI ALMA, GRACIAS POR ESTAR A MI LADO, TE AMO AMOR DE MI VIDA
❤️‍🩹❤️‍🩹🥹🥹.


    `;

    let i = 0;

    letter.innerHTML = "";

    function escribir() {

        if (i < texto.length) {

            letter.innerHTML += texto.charAt(i);

            i++;

            setTimeout(escribir, 40);
        }
    }

    escribir();
}

/* =========================
   CONTADOR DE DÍAS JUNTOS
========================= */

function iniciarContadores() {

    calcularDiasJuntos();

    actualizarCountdown();

    setInterval(() => {

        calcularDiasJuntos();

        actualizarCountdown();

    }, 1000);
}

function calcularDiasJuntos() {

    const hoy = new Date();

    const diferencia = hoy - fechaInicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    const elemento = document.getElementById("daysTogether");

    if (elemento) {
        elemento.textContent = dias;
    }
}

/* =========================
   CUENTA REGRESIVA ANIVERSARIO
========================= */

function actualizarCountdown() {

    const hoy = new Date();

    const diferencia = fechaAniversario - hoy;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    const elemento = document.getElementById("countdown");

    if (elemento) {

        if (dias >= 0) {
            elemento.textContent = dias + " días";
        } else {
            elemento.textContent = "¡Hoy es el aniversario ❤️!";
        }
    }
}

/* =========================
   FRASES ROMÁNTICAS
========================= */

function iniciarFrases() {

    const elemento = document.getElementById("phrase");

    let index = 0;

    function cambiarFrase() {

        if (!elemento) return;

        elemento.style.opacity = 0;

        setTimeout(() => {

            elemento.textContent = frases[index];

            elemento.style.opacity = 1;

            index = (index + 1) % frases.length;

        }, 500);
    }

    cambiarFrase();

    setInterval(cambiarFrase, 4000);
}

/* =========================
   BOTÓN DE SORPRESA
========================= */

document.addEventListener("DOMContentLoaded", () => {

    const btn = document.getElementById("surpriseButton");

    if (btn) {
        btn.addEventListener("click", activarSorpresa);
    }

});

function activarSorpresa() {

    mostrarMensajeEspecial();

    lanzarConfeti();

    lanzarFuegosArtificiales();
}

/* =========================
   MENSAJE ESPECIAL
========================= */

function mostrarMensajeEspecial() {

    const msg = document.getElementById("specialMessage");

    if (!msg) return;

    msg.style.display = "block";

    msg.style.animation = "fadeInUp 1s ease forwards";
}

/* =========================
   CONFETI
========================= */

function lanzarConfeti() {

    const container = document.getElementById("confetti");

    if (!container) return;

    for (let i = 0; i < 80; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti-piece");

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.animationDuration = (Math.random() * 2 + 2) + "s";

        piece.style.background = getRandomColor();

        container.appendChild(piece);

        setTimeout(() => piece.remove(), 4000);
    }
}

/* =========================
   FUEGOS ARTIFICIALES (CANVAS SIMPLE)
========================= */

function lanzarFuegosArtificiales() {

    const canvas = document.getElementById("fireworks");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particulas = [];

    function crearParticula(x, y) {

        for (let i = 0; i < 30; i++) {

            particulas.push({
                x,
                y,
                vx: (Math.random() - 0.5) * 6,
                vy: (Math.random() - 0.5) * 6,
                alpha: 1
            });

        }
    }

    crearParticula(canvas.width / 2, canvas.height / 2);

    function animar() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particulas.forEach((p, i) => {

            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= 0.02;

            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = "#ff4d8d";

            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fill();

            if (p.alpha <= 0) {
                particulas.splice(i, 1);
            }

        });

        if (particulas.length > 0) {
            requestAnimationFrame(animar);
        }
    }

    animar();
}

/* =========================
   UTILIDAD COLORES
========================= */

function getRandomColor() {

    const colors = ["#ff4d8d", "#7b2ff7", "#ffd6ec", "#ffffff"];

    return colors[Math.floor(Math.random() * colors.length)];
}

/* =========================
   MÚSICA (AUTOPLAY CONTROLADO)
========================= */

document.addEventListener("DOMContentLoaded", () => {

    const music = document.getElementById("music");

    if (music) {

        // algunos navegadores bloquean autoplay, esto intenta iniciarlo
        const playPromise = music.play();

        if (playPromise !== undefined) {
            playPromise.catch(() => {
                console.log("Autoplay bloqueado. El usuario debe iniciar la música manualmente.");
            });
        }
    }

});

/* =========================
   BOTÓN INICIO (WELCOME SCREEN)
========================= */

document.addEventListener("DOMContentLoaded", () => {

    const startButton = document.getElementById("startButton");
    const welcome = document.getElementById("welcome");
    const main = document.getElementById("mainContent");

    if (startButton) {

        startButton.addEventListener("click", () => {

            welcome.style.display = "none";
            main.style.display = "block";

            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

});

/* =========================
   AJUSTE RESPONSIVE DINÁMICO
========================= */

window.addEventListener("resize", () => {

    const canvas = document.getElementById("fireworks");

    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});

/* =========================
   PEQUEÑO EFECTO EXTRA DE ENTRADA
========================= */

document.addEventListener("DOMContentLoaded", () => {

    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }

        });

    }, {
        threshold: 0.2
    });

    sections.forEach(sec => observer.observe(sec));

});