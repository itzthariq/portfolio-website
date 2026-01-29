// --- 1. Custom Cursor ---
const cursorDot = document.getElementById("cursor-dot");
const cursorOutline = document.getElementById("cursor-outline");

window.addEventListener("mousemove", function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows immediately
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with slight delay (handled by CSS transition or GSAP)
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Add hover effect to interactive elements
const clickables = document.querySelectorAll("a, button, input, textarea, .skill-icon-container");
clickables.forEach(el => {
    el.addEventListener("mouseenter", () => {
        cursorOutline.classList.add("hovered");
    });
    el.addEventListener("mouseleave", () => {
        cursorOutline.classList.remove("hovered");
    });
});

// --- 2. Three.js Particle Background ---
const canvas = document.getElementById('bg-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Particles
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 700;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 15; // Spread
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const material = new THREE.PointsMaterial({
    size: 0.02,
    color: 0x00f3ff,
    transparent: true,
    opacity: 0.8,
});

const particlesMesh = new THREE.Points(particlesGeometry, material);
scene.add(particlesMesh);

camera.position.z = 3;

// Mouse interaction for 3D scene
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - windowHalfX);
    mouseY = (event.clientY - windowHalfY);
});

// Clock for animation
const clock = new THREE.Clock();

const tick = () => {
    targetX = mouseX * 0.001;
    targetY = mouseY * 0.001;

    const elapsedTime = clock.getElapsedTime();

    // Rotate particles slowly
    particlesMesh.rotation.y = .1 * elapsedTime;
    particlesMesh.rotation.x = .05 * elapsedTime;

    // Mouse parallax
    particlesMesh.rotation.y += 0.05 * (targetX - particlesMesh.rotation.y);
    particlesMesh.rotation.x += 0.05 * (targetY - particlesMesh.rotation.x);

    renderer.render(scene, camera);
    window.requestAnimationFrame(tick);
};

tick();

// Handle Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// --- 3. GSAP Animations ---
gsap.registerPlugin(ScrollTrigger);

// Hero Animations
const heroTl = gsap.timeline();
heroTl.to(".animate-gsap-hero-1", { opacity: 1, y: 0, duration: 1, delay: 0.2 })
    .to(".animate-gsap-hero-2", { opacity: 1, y: 0, duration: 1, stagger: 0.2 }, "-=0.5")
    .to(".animate-gsap-hero-3", { opacity: 1, scale: 1, duration: 0.8 }, "-=0.5")
    .to(".animate-gsap-hero-4", { opacity: 1, y: 0, duration: 1 }, "-=0.5")
    .to(".animate-gsap-hero-5", { opacity: 1, y: 0, duration: 1 }, "-=0.5")
    .to(".animate-gsap-hero-img", { opacity: 1, x: 0, duration: 1.5, ease: "power4.out" }, "-=1");

// Morphing Text Logic
const titles = ["Digital Marketing Executive", "SEO Executive", "Growth Strategist"];
const titleElement = document.getElementById('morphing-title');
let titleIndex = 0;

function morphText() {
    // Animate out
    gsap.to(titleElement, {
        opacity: 0,
        y: -20,
        duration: 0.5,
        onComplete: () => {
            titleIndex = (titleIndex + 1) % titles.length;
            titleElement.innerText = titles[titleIndex];
            // Animate in
            gsap.to(titleElement, {
                opacity: 1,
                y: 0,
                duration: 0.5
            });
        }
    });
}
setInterval(morphText, 3000);

// About Section Reveals
gsap.from(".gs-reveal-title", {
    scrollTrigger: {
        trigger: "#about",
        start: "top 80%",
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});

gsap.utils.toArray(".gs-reveal-text").forEach((element, i) => {
    gsap.from(element, {
        scrollTrigger: {
            trigger: element,
            start: "top 85%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.2,
        ease: "power3.out"
    });
});

// Experience Timeline ScrollTrigger
const expItems = document.querySelectorAll(".experience-item");
expItems.forEach((item) => {
    const card = item.querySelector(".experience-card");
    gsap.to(card, {
        scrollTrigger: {
            trigger: item,
            start: "top 80%",
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "back.out(1.7)"
    });
});

// Section Titles (Experience, Skills, etc.)
gsap.utils.toArray(".section-title").forEach((title) => {
    gsap.to(title, {
        scrollTrigger: {
            trigger: title,
            start: "top 85%",
        },
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "power3.out"
    });
});

gsap.utils.toArray(".floating-icon").forEach((icon, i) => {
    // Random floating animation
    gsap.to(icon, {
        y: "random(-10, 10)",
        rotation: "random(-5, 5)",
        duration: "random(2, 4)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.1
    });

    // Staggered entrance
    gsap.from(icon, {
        scrollTrigger: {
            trigger: "#skills",
            start: "top 75%",
        },
        scale: 0,
        opacity: 0,
        duration: 0.5,
        delay: i * 0.05,
        ease: "back.out(1.7)"
    });
});

// Contact Section Float
gsap.to(".contact-float", {
    scrollTrigger: {
        trigger: "#contact",
        start: "top bottom",
        scrub: 1
    },
    y: -50,
    rotationX: 5,
    rotationY: -5
});

// Navbar Glass effect enhancement on scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("py-2");
        navbar.classList.remove("py-4");
    } else {
        navbar.classList.add("py-4");
        navbar.classList.remove("py-2");
    }
});

// 3D Tilt Effect
function applyTilt(card) {
    if (!card) return;
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg
        const rotateY = ((x - centerX) / centerX) * 10;

        gsap.to(card.querySelector('.glass-card'), {
            rotationX: rotateX,
            rotationY: rotateY,
            transformPerspective: 1000,
            duration: 0.5,
            ease: "power1.out"
        });
    });

    card.addEventListener('mouseleave', () => {
        gsap.to(card.querySelector('.glass-card'), {
            rotationX: 0,
            rotationY: 0,
            duration: 0.5,
            ease: "power1.out"
        });
    });
}

applyTilt(document.querySelector('.about-img-tilt'));
applyTilt(document.querySelector('.hero-img-tilt'));
