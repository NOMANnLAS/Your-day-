// ======================================
// ELEMENTS
// ======================================

const loader = document.getElementById("loader");
const heartButton = document.getElementById("heartButton");
const website = document.getElementById("website");

const tree = document.getElementById("heartTree");

const typing = document.getElementById("typewriter");

const music = document.getElementById("bgMusic");

const floating = document.getElementById("floatingHearts");

// ======================================
// TYPEWRITER MESSAGE
// ======================================

const message =
`Every heartbeat reminds me how special you are.
May your smile never fade,
your dreams always come true,
and your life always stay filled with love,
happiness and beautiful memories.

Happy Birthday ❤️`;

let index = 0;

function typeWriter(){

    if(index < message.length){

        typing.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter,40);

    }

}

// ======================================
// HEART CLICK
// ======================================

heartButton.addEventListener("click",()=>{

    loader.style.opacity="0";

    setTimeout(()=>{

        loader.style.display="none";

        website.style.display="block";

        startAnimation();

    },900);

});

// ======================================
// START ANIMATION
// ======================================

function startAnimation(){

    createBlast();

    setTimeout(()=>{

        tree.classList.add("show");

    },700);

    setTimeout(()=>{

        typeWriter();

    },1600);

    startCountdown();

    createFloatingHearts();

    if(music){

        music.play().catch(()=>{});

    }

}

// ======================================
// HEART BLAST
// ======================================

function createBlast(){

    for(let i=0;i<80;i++){

        const heart=document.createElement("div");

        heart.innerHTML="❤";

        heart.style.position="fixed";

        heart.style.left="50%";

        heart.style.top="50%";

        heart.style.color="#ff4d94";

        heart.style.fontSize=(12+Math.random()*22)+"px";

        heart.style.pointerEvents="none";

        heart.style.transition="all 1.8s ease";

        document.body.appendChild(heart);

        const angle=Math.random()*360;

        const distance=120+Math.random()*350;

        setTimeout(()=>{

            heart.style.transform=
            `translate(
            ${Math.cos(angle)*distance}px,
            ${Math.sin(angle)*distance}px
            ) rotate(${angle}deg)`;

            heart.style.opacity="0";

        },20);

        setTimeout(()=>{

            heart.remove();

        },1900);

    }

}// ======================================
// HEART TREE
// ======================================

function createTree() {

    tree.innerHTML = "";

    const totalHearts = 280;

    for (let i = 0; i < totalHearts; i++) {

        const heart = document.createElement("div");

        heart.className = "treeHeart";

        heart.innerHTML = "❤";

        const t = Math.random() * Math.PI;

        const r = 170 * (1 - Math.sin(t));

        const x = r * Math.cos(t);
        const y = -r * Math.sin(t);

        heart.style.left = (250 + x + (Math.random()*18-9)) + "px";
        heart.style.top = (220 + y + (Math.random()*18-9)) + "px";

        heart.style.opacity = "0";
        heart.style.transform = "scale(0)";

        tree.appendChild(heart);

        setTimeout(() => {

            heart.style.opacity = "1";
            heart.style.transform = "scale(1)";

        }, i * 15);

    }

    /* Tree trunk */

    const trunk = document.createElement("div");

    trunk.style.position = "absolute";
    trunk.style.width = "24px";
    trunk.style.height = "220px";
    trunk.style.left = "248px";
    trunk.style.bottom = "0";
    trunk.style.borderRadius = "30px";
    trunk.style.background = "#5b3924";

    tree.appendChild(trunk);

}

setTimeout(createTree,900);

// ======================================
// COUNTDOWN
// ======================================

function startCountdown(){

    const target =
    new Date("July 26, 2026 00:00:00").getTime();

    setInterval(()=>{

        const now = new Date().getTime();

        const gap = target-now;

        const days =
        Math.floor(gap/(1000*60*60*24));

        const hours =
        Math.floor(
        (gap%(1000*60*60*24))/
        (1000*60*60));

        const minutes =
        Math.floor(
        (gap%(1000*60*60))/
        (1000*60));

        const seconds =
        Math.floor(
        (gap%(1000*60))/1000);

        document.getElementById("days").innerHTML=days;
        document.getElementById("hours").innerHTML=hours;
        document.getElementById("minutes").innerHTML=minutes;
        document.getElementById("seconds").innerHTML=seconds;

    },1000);

}

// ======================================
// FLOATING HEARTS
// ======================================

function createFloatingHearts(){

    setInterval(()=>{

        const h=document.createElement("div");

        h.className="floatHeart";

        h.innerHTML="❤";

        h.style.left=Math.random()*100+"vw";

        h.style.fontSize=
        (12+Math.random()*20)+"px";

        h.style.animationDuration=
        (5+Math.random()*4)+"s";

        floating.appendChild(h);

        setTimeout(()=>{

            h.remove();

        },9000);

    },220);

}// ======================================
// PREVENT DOUBLE START
// ======================================

let animationStarted = false;

heartButton.addEventListener("click", () => {

    if (animationStarted) return;

    animationStarted = true;

});

// ======================================
// MOON GLOW
// ======================================

setInterval(() => {

    const moon = document.querySelector(".moon");

    if (!moon) return;

    moon.animate([
        {
            transform: "scale(1)",
            filter: "brightness(1)"
        },
        {
            transform: "scale(1.08)",
            filter: "brightness(1.25)"
        },
        {
            transform: "scale(1)",
            filter: "brightness(1)"
        }
    ], {
        duration: 4000,
        iterations: 1
    });

}, 4200);

// ======================================
// FIREWORKS
// ======================================

function launchFireworks() {

    const duration = 7000;

    const end = Date.now() + duration;

    (function frame() {

        confetti({

            particleCount: 6,
            spread: 70,
            angle: 60,
            origin: { x: 0 }

        });

        confetti({

            particleCount: 6,
            spread: 70,
            angle: 120,
            origin: { x: 1 }

        });

        if (Date.now() < end) {

            requestAnimationFrame(frame);

        }

    })();

}

setTimeout(launchFireworks, 3200);

// ======================================
// SPARKLES
// ======================================

function sparkle() {

    const star = document.createElement("div");

    star.innerHTML = "✨";

    star.style.position = "fixed";
    star.style.left = Math.random() * innerWidth + "px";
    star.style.top = Math.random() * innerHeight + "px";
    star.style.pointerEvents = "none";
    star.style.fontSize = (8 + Math.random() * 18) + "px";
    star.style.transition = "2s";

    document.body.appendChild(star);

    setTimeout(() => {

        star.style.opacity = "0";
        star.style.transform = "translateY(-40px) scale(1.6)";

    }, 50);

    setTimeout(() => {

        star.remove();

    }, 2000);

}

setInterval(sparkle, 500);

// ======================================
// BACKGROUND MUSIC
// ======================================

function playMusic() {

    if (!music) return;

    music.volume = 0;

    music.play().catch(() => {});

    let volume = 0;

    const fade = setInterval(() => {

        volume += 0.05;

        music.volume = Math.min(volume, 1);

        if (volume >= 1) {

            clearInterval(fade);

        }

    }, 180);

}

heartButton.addEventListener("click", playMusic);

// ======================================
// END
// ======================================

console.log("❤️ Birthday Animation Loaded");/* ======================================
   FINAL POLISH
====================================== */

// Realistic Heart Tree Grow Animation
function growTree() {

    const hearts = document.querySelectorAll(".treeHeart");

    hearts.forEach((heart, i) => {

        setTimeout(() => {

            heart.animate([
                {
                    transform: "scale(0)",
                    opacity: 0
                },
                {
                    transform: "scale(1.25)",
                    opacity: 1
                },
                {
                    transform: "scale(1)",
                    opacity: 1
                }
            ], {
                duration: 500,
                fill: "forwards"
            });

        }, i * 12);

    });

}

setTimeout(growTree, 1200);

/* ======================================
   HEART SHIMMER
====================================== */

setInterval(() => {

    document.querySelectorAll(".treeHeart").forEach((heart) => {

        if (Math.random() > 0.96) {

            heart.animate([
                {
                    transform: "scale(1)"
                },
                {
                    transform: "scale(1.3)"
                },
                {
                    transform: "scale(1)"
                }
            ], {
                duration: 800
            });

        }

    });

}, 1000);

/* ======================================
   EXTRA HEART PARTICLES
====================================== */

function heartRain() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * innerWidth + "px";
    heart.style.top = "-30px";
    heart.style.fontSize = (12 + Math.random() * 18) + "px";
    heart.style.color = "#ff4d94";
    heart.style.pointerEvents = "none";
    heart.style.transition = "8s linear";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.style.transform =
            `translateY(${innerHeight + 100}px) rotate(360deg)`;

        heart.style.opacity = "0";

    }, 50);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}

setInterval(heartRain, 400);

/* ======================================
   AUTO FIREWORKS
====================================== */

setInterval(() => {

    confetti({

        particleCount: 180,
        spread: 120,
        origin: {
            x: Math.random(),
            y: Math.random() * 0.5
        }

    });

}, 9000);

/* ======================================
   MOBILE FIX
====================================== */

window.addEventListener("resize", () => {

    if (window.innerWidth < 768) {

        document.body.style.fontSize = "15px";

    } else {

        document.body.style.fontSize = "16px";

    }

});

/* ======================================
   END
====================================== */

console.log("🎂 Premium Birthday Website Loaded Successfully ❤️");