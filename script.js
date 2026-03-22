

function enter() {
    const loader = document.getElementById('loader');
    const site = document.getElementById('site');
    const video = document.getElementById('bg-video');

    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 800);

    site.classList.remove('site-hidden');
    site.classList.add('site-visible');


    if (video) {
        video.muted = false;
        video.volume = 0.6;
    }
}


document.addEventListener('mousemove', (e) => {
    const panels = document.querySelectorAll('.glass-panel, .logo-wrap');
    const x = (window.innerWidth / 2 - e.pageX) / 100;
    const y = (window.innerHeight / 2 - e.pageY) / 100;

    panels.forEach(panel => {
        panel.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`;
    });
});


const updateClock = () => {
    const clockEl = document.getElementById('clock');
    if (clockEl) {
        const t = new Date();
        clockEl.innerText = t.toLocaleTimeString('tr-TR');
    }
};

async function updateViews() {
    const viewEl = document.getElementById('views');
    if (!viewEl) return;

    try {
        const res = await fetch('https://api.countapi.xyz/hit/texanmcx-texan0x/visits');
        const data = await res.json();
        viewEl.innerText = data.value.toLocaleString('tr-TR');
    } catch (e) {
        // Fallback: localStorage
        let count = parseInt(localStorage.getItem('siteViews')) || 0;
        count++;
        localStorage.setItem('siteViews', count);
        viewEl.innerText = count.toLocaleString('tr-TR');
    }
}

setInterval(updateClock, 1000);
document.addEventListener('DOMContentLoaded', () => {
    updateClock();
    updateViews();
});


function showSecret() {
    const msg = document.getElementById('secret-msg');
    if (msg) {
        msg.classList.add('active');
        spawnHearts();
        setTimeout(() => {
            msg.classList.remove('active');
        }, 3000);
    }
}

function spawnHearts() {
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = '❤';
            heart.style.left = (Math.random() * 100) + 'vw';
            heart.style.top = (Math.random() * 100) + 'vh';


            const colors = ['#ff4d4d', '#ff3366', '#ff80bf', '#ffb3d9', '#ff0000'];
            heart.style.color = colors[Math.floor(Math.random() * colors.length)];
            heart.style.fontSize = (Math.random() * 20 + 15) + 'px';

            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 1500);
        }, i * 30);
    }
}