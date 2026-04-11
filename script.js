// ANIMAÇÃO
const elementos = document.querySelectorAll('.fade');

function animar() {
    const altura = window.innerHeight;

    elementos.forEach(el => {
        if (el.getBoundingClientRect().top < altura - 80) {
            el.classList.add('show');
        }
    });
}

window.addEventListener('scroll', animar);
window.addEventListener('load', animar);

// LOADER
window.onload = () => {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 1000);
};

// CURSOR
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", e => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});

// PARTÍCULAS
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 60; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3,
        speed: Math.random()
    });
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        p.y += p.speed;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.3)";
        ctx.fill();
    });

    requestAnimationFrame(animateParticles);
}

animateParticles();

// PARALLAX
window.addEventListener("scroll", () => {
    const scroll = window.scrollY;
    document.body.style.backgroundPosition = `${scroll * 0.2}px ${scroll * 0.2}px`;
});
