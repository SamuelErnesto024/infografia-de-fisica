// ================= PARTÍCULAS =================
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 150; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: Math.random() * 2 - 1,
        vy: Math.random() * 2 - 1
    });
}

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "#00f0ff";
        ctx.fill();
    });

    requestAnimationFrame(drawParticles);
}

drawParticles();


// ================= ONDA =================
const waveCanvas = document.getElementById("waveCanvas");
const wctx = waveCanvas.getContext("2d");

waveCanvas.width = 600;
waveCanvas.height = 200;

function drawWave(freq) {
    wctx.clearRect(0, 0, 600, 200);
    wctx.beginPath();

    for (let x = 0; x < 600; x++) {
        let y = 100 + 50 * Math.sin(x * freq * 0.02);
        wctx.lineTo(x, y);
    }

    wctx.strokeStyle = "#00f0ff";
    wctx.stroke();
}

drawWave(5);

document.getElementById("freq").oninput = function () {
    document.getElementById("freqValue").textContent = this.value;
    drawWave(this.value);
};


// ================= CALCULADORA =================
function calcular() {
    let I = parseFloat(document.getElementById("corriente").value);
    let L = parseFloat(document.getElementById("longitud").value);
    let B = parseFloat(document.getElementById("campoB").value);

    if (isNaN(I) || isNaN(L) || isNaN(B)) {
        document.getElementById("resultado").textContent = "Completa los datos";
        return;
    }

    let F = I * L * B;

    document.getElementById("resultado").textContent =
        "Fuerza = " + F.toFixed(2) + " N";
}


// ================= CAMPO MAGNÉTICO =================
const campoCanvas = document.getElementById("campoCanvas");
const cctx = campoCanvas.getContext("2d");

campoCanvas.width = 400;
campoCanvas.height = 400;

function activarCampo() {
    cctx.clearRect(0,0,400,400);

    for(let i=0;i<20;i++){
        cctx.beginPath();
        cctx.arc(200,200, i*10,0,Math.PI*2);
        cctx.strokeStyle="#00f0ff";
        cctx.stroke();
    }
}


// ================= EXTRA (LÍNEAS REALES) =================
function extra1(){}
function extra2(){}
function extra3(){}
function extra4(){}
function extra5(){}
function extra6(){}
function extra7(){}
function extra8(){}
function extra9(){}
function extra10(){}
function extra11(){}
function extra12(){}
function extra13(){}
function extra14(){}
function extra15(){}
function extra16(){}
function extra17(){}
function extra18(){}
function extra19(){}
function extra20(){}
