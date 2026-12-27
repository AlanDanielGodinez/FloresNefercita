const ns = "http://www.w3.org/2000/svg";

function el(tag, attrs, parent) {
    const element = document.createElementNS(ns, tag);

    for (const [key, value] of Object.entries(attrs)) {
        element.setAttribute(key, value);
    }

    parent.appendChild(element);
    return element;
}

const stems = document.getElementById("stems");
const flowers = document.getElementById("flowers");

// ==================== LIRIOS ====================

function drawLily(parent, color = "pink") {
    const white = color === "white";

    for (let i = 0; i < 6; i++) {
        const petal = el("g", {
            transform: `rotate(${i * 60})`
        }, parent);

        el("path", {
            d: `M0 0
                C-20 -15 -16 -35 0 -48
                C16 -35 20 -15 0 0Z`,
            fill: white ? "#fff8f2" : "url(#petal)",
            stroke: white ? "#d8b9bc" : "#d35b8a",
            "stroke-width": ".8"
        }, petal);

        el("path", {
            d: "M0 -3 Q-4 -24 0 -40",
            fill: "none",
            stroke: white ? "#dfb7c2" : "#c43f76",
            "stroke-width": "1.4"
        }, petal);

        // Manchas de los pétalos
        for (let j = 0; j < 4; j++) {
            el("circle", {
                cx: j % 2 === 0 ? -5 : 5,
                cy: -12 - j * 4,
                r: 1.4,
                fill: white ? "#c78c9e" : "#a82f60"
            }, petal);
        }
    }

    // Estambres
    for (let i = 0; i < 6; i++) {
        const angle = i * Math.PI / 3;
        const x = Math.cos(angle) * 15;
        const y = Math.sin(angle) * 15;

        el("line", {
            x1: 0,
            y1: 0,
            x2: x,
            y2: y,
            stroke: "#ffe2ab",
            "stroke-width": 2
        }, parent);

        el("ellipse", {
            cx: x,
            cy: y,
            rx: 4,
            ry: 2,
            fill: "#b77938",
            transform: `rotate(${i * 60} ${x} ${y})`
        }, parent);
    }
}

// ================= LISIANTHUS =================

function drawLisianthus(parent, color = "purple") {
    const pink = color === "pink";

    const layers = [
        {
            n: 8,
            scale: 1,
            color: pink ? "#e98aab" : "#b78bd2"
        },
        {
            n: 7,
            scale: .76,
            color: pink ? "#f5b0c8" : "#d6b1eb"
        },
        {
            n: 5,
            scale: .49,
            color: pink ? "#ffd6e3" : "#edcff7"
        }
    ];

    layers.forEach((layer, index) => {
        for (let i = 0; i < layer.n; i++) {
            el("path", {
                d: `M0 0
                    C-20 -6 -25 -23 -17 -31
                    Q-12 -39 -5 -34
                    Q2 -42 10 -34
                    Q24 -35 20 -21
                    C17 -10 8 -3 0 0Z`,
                fill: layer.color,
                stroke: pink ? "#cf7897" : "#a67abb",
                "stroke-width": ".8",
                transform: `
                    rotate(${i * 360 / layer.n + index * 19})
                    scale(${layer.scale})
                `
            }, parent);
        }
    });

    el("circle", {
        r: 5,
        fill: "#e5c78a"
    }, parent);
}

// ================ ALSTROEMERIAS ================

function drawAlstroemeria(parent) {
    for (let i = 0; i < 6; i++) {
        const petal = el("g", {
            transform: `rotate(${i * 60})`
        }, parent);

        el("path", {
            d: `M0 0
                C-16 -8 -17 -27 -7 -35
                Q0 -41 7 -35
                C17 -27 16 -8 0 0Z`,
            fill: i % 2 === 0 ? "#f5a8c1" : "#ffd3d8",
            stroke: "#d77c9c",
            "stroke-width": ".7"
        }, petal);

        // Detalles característicos
        if (i % 2 === 0) {
            el("path", {
                d: "M0 -4 Q-10 -15 0 -28 Q10 -15 0 -4Z",
                fill: "#ffe1a0"
            }, petal);

            for (let j = 0; j < 4; j++) {
                const y = -12 - j * 4;

                el("path", {
                    d: `M-6 ${y} l4 3 M6 ${y} l-4 3`,
                    stroke: "#8e3c57",
                    "stroke-width": 1.8,
                    "stroke-linecap": "round",
                    fill: "none"
                }, petal);
            }
        }
    }

    el("circle", {
        r: 4,
        fill: "#f4c76c"
    }, parent);
}

// ============== DISTRIBUCIÓN DEL RAMO ==============

// [X, Y, tamaño, tipo de flor, color]
const data = [
    [100, 140, .85, "alstro"],
    [147,  92, .90, "lisianthus", "pink"],
    [218,  70, 1.1, "lily", "white"],
    [287, 105, .95, "lisianthus", "purple"],
    [325, 165, .80, "alstro"],
    [157, 168, 1.0, "lily", "pink"],
    [246, 158, 1.0, "lily", "pink"],
    [204, 215, .85, "alstro"]
];

// ==================== TALLOS Y HOJAS ====================

data.forEach(([x, y]) => {
    el("path", {
        d: `M${x} ${y} Q${x} 245 200 340`
    }, stems);

    const lx = x + (200 - x) * .4;
    const ly = y + (340 - y) * .4;

    el("path", {
        d: `M${lx} ${ly}
            q-35 -8 -38 -35
            q32 2 38 35Z`,
        fill: "#709b7a",
        stroke: "none"
    }, stems);
});

// ==================== GENERACIÓN DE FLORES ====================

data.forEach(([x, y, size, type, color], i) => {
    const position = el("g", {
        transform: `translate(${x} ${y}) scale(${size})`
    }, flowers);

    const bloom = el("g", {
        class: "bloom",
        style: `--d:${i * .16}s`
    }, position);

    if (type === "lily") {
        drawLily(bloom, color);
    } else if (type === "lisianthus") {
        drawLisianthus(bloom, color);
    } else {
        drawAlstroemeria(bloom);
    }
});

// ==================== MÚSICA Y BOTONES ====================

const music = document.getElementById("bg-music");
const replay = document.getElementById("replay");
const startBtn = document.getElementById("start-btn");
const intro = document.getElementById("intro");
const ramo = document.getElementById("ramo");

music.volume = 1;

// Reproducir la canción desde el principio
function playMusic() {
    music.currentTime = 0;

    const playPromise = music.play();

    if (playPromise !== undefined) {
        playPromise.catch(function (error) {
            console.error("Error al reproducir música:", error);

            alert(
                "No se pudo reproducir la música.\n\n" +
                "Error: " + error.name + "\n" +
                "Detalle: " + error.message
            );
        });
    }
}

// Reiniciar la animación de las flores
function restartFlowers() {
    document.querySelectorAll(".bloom").forEach(function (bloom) {
        bloom.style.animation = "none";
        void bloom.getBoundingClientRect();
        bloom.style.animation = "";
    });
}

// ==================== BOTÓN TÓCAME ====================

startBtn.addEventListener("click", function () {
    // Reproducir música directamente con el clic
    playMusic();

    // Ocultar pantalla inicial
    intro.hidden = true;

    // Mostrar ramo
    ramo.hidden = false;

    // Iniciar animación de flores
    restartFlowers();
});

// ==================== VOLVER A VER EL RAMO ====================

replay.addEventListener("click", function () {
    

    // Reiniciar flores
    restartFlowers();
});

// ==================== CIELO ESTRELLADO ====================

const sky = document.getElementById("starry-sky");
const ctxSky = sky.getContext("2d");

let skyWidth = window.innerWidth;
let skyHeight = window.innerHeight;

let stars = [];
let shootingStars = [];
let nextShootingStar = 0;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function random(min, max) {
    return Math.random() * (max - min) + min;
}

// Ajustar el canvas al tamaño de la pantalla
function resizeSky() {
    skyWidth = window.innerWidth;
    skyHeight = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    sky.width = skyWidth * dpr;
    sky.height = skyHeight * dpr;

    ctxSky.setTransform(dpr, 0, 0, dpr, 0, 0);

    const amount = Math.min(
        140,
        Math.round(skyWidth * skyHeight / 8500)
    );

    stars = Array.from({ length: amount }, () => ({
        x: random(0, skyWidth),
        y: random(0, skyHeight),
        radius: random(0.6, 1.8),
        phase: random(0, Math.PI * 2),
        speed: random(0.001, 0.003),
        color: Math.random() > 0.5
            ? "#ffd5e8"
            : "#eee0ff"
    }));

    shootingStars = [];
}

// ==================== ESTRELLAS PEQUEÑAS ====================

function drawStars(time) {
    for (const star of stars) {
        const brightness = reducedMotion
            ? 0.7
            : 0.25 + 0.75 * (
                (Math.sin(time * star.speed + star.phase) + 1) / 2
            );

        ctxSky.save();
        ctxSky.globalAlpha = brightness;
        ctxSky.fillStyle = star.color;
        ctxSky.shadowColor = star.color;
        ctxSky.shadowBlur = 7;

        ctxSky.beginPath();
        ctxSky.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctxSky.fill();

        ctxSky.restore();
    }
}

// ==================== ESTRELLAS FUGACES ====================

function createShootingStar() {
    shootingStars.push({
        x: random(skyWidth * 0.35, skyWidth + 80),
        y: random(-30, skyHeight * 0.35),
        vx: -random(350, 550),
        vy: random(150, 250),
        life: 0,
        duration: random(0.8, 1.3),
        tail: random(80, 140)
    });
}

// Dibujar y mover las estrellas fugaces
function drawShootingStars(dt) {
    shootingStars = shootingStars.filter(star => {
        star.life += dt;

        if (star.life >= star.duration) return false;

        star.x += star.vx * dt;
        star.y += star.vy * dt;

        const alpha = Math.sin(
            Math.PI * star.life / star.duration
        );

        const speed = Math.hypot(star.vx, star.vy);
        const tailX = star.x - star.vx / speed * star.tail;
        const tailY = star.y - star.vy / speed * star.tail;

        const gradient = ctxSky.createLinearGradient(
            tailX, tailY, star.x, star.y
        );

        gradient.addColorStop(0, "rgba(255, 170, 210, 0)");
        gradient.addColorStop(0.7, "rgba(255, 185, 220, 0.6)");
        gradient.addColorStop(1, "#ffffff");

        ctxSky.save();
        ctxSky.globalAlpha = alpha;
        ctxSky.strokeStyle = gradient;
        ctxSky.lineWidth = 2;
        ctxSky.lineCap = "round";
        ctxSky.shadowColor = "#ffb5d9";
        ctxSky.shadowBlur = 12;

        ctxSky.beginPath();
        ctxSky.moveTo(tailX, tailY);
        ctxSky.lineTo(star.x, star.y);
        ctxSky.stroke();

        ctxSky.fillStyle = "#ffffff";
        ctxSky.beginPath();
        ctxSky.arc(star.x, star.y, 2, 0, Math.PI * 2);
        ctxSky.fill();

        ctxSky.restore();

        return true;
    });
}

// ==================== ANIMACIÓN DEL CIELO ====================

let lastSkyFrame = 0;

function animateSky(time) {
    const dt = lastSkyFrame
        ? Math.min((time - lastSkyFrame) / 1000, 0.05)
        : 0;

    lastSkyFrame = time;

    ctxSky.clearRect(0, 0, skyWidth, skyHeight);

    drawStars(time);

    if (!reducedMotion) {
        if (time >= nextShootingStar) {
            createShootingStar();
            nextShootingStar = time + random(3500, 7500);
        }

        drawShootingStars(dt);
        requestAnimationFrame(animateSky);
    }
}

resizeSky();

window.addEventListener("resize", function () {
    resizeSky();

    if (reducedMotion) {
        drawStars(0);
    }
});

nextShootingStar = performance.now() + 1500;
requestAnimationFrame(animateSky);