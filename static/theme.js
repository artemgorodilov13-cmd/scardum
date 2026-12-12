const THEMES = {
    'dark-theme':      { label: 'DARK',      position: 0 },
    'light-theme':     { label: 'LIGHT',     position: 1 },
    'vice-theme':      { label: 'VICE',      position: 2 },
    'halloween-theme': { label: 'HALLOWEEN', position: 3 },
    'ny-theme':        { label: 'NEW YEAR',  position: 4 },
};

function isViceThemeAvailable() {
    // return true; 
    
    const now = new Date();
    const start = new Date('2026-11-19T00:00:00');
    const end   = new Date('2026-11-26T00:00:00');
    return now >= start && now < end;
}

function isHalloweenThemeAvailable() {
    const now = new Date();
    const month = now.getMonth();
    const day = now.getDate();
    if (month === 9 && day >= 25) return true;
    if (month === 10 && day <= 2) return true;
    return false;
}

function isNewYearThemeAvailable() {
    const now = new Date();
    const month = now.getMonth();
    const day = now.getDate();
    
    if (month === 11 && day >= 25) return true;
    
    if (month === 0 && day <= 5) return true;
    
    return false;
}

function getAvailableThemes() {
    const available = ['dark-theme', 'light-theme'];
    if (isViceThemeAvailable()) available.push('vice-theme');
    if (isHalloweenThemeAvailable()) available.push('halloween-theme');
    if (isNewYearThemeAvailable()) available.push('ny-theme');
    return available;
}

// ==========================================
// ЭФФЕКТЫ ХЭЛЛОУИНА (Мыши и Паутина)
// ==========================================
let bats = [];
let batAnimationFrame = null;
let mouse = { x: -1000, y: -1000 };

function toggleHalloweenEffects(isActive) {
    let cobwebTL = document.querySelector('.halloween-cobweb.tl');
    let cobwebTR = document.querySelector('.halloween-cobweb.tr');

    if (isActive) {
        if (!cobwebTL) {
            cobwebTL = document.createElement('div');
            cobwebTL.className = 'halloween-cobweb tl';
            document.body.appendChild(cobwebTL);
        }
        if (!cobwebTR) {
            cobwebTR = document.createElement('div');
            cobwebTR.className = 'halloween-cobweb tr';
            document.body.appendChild(cobwebTR);
        }
        initBats();
    } else {
        removeBats();
    }
}

function initBats() {
    if (bats.length > 0) return; 
    
    if (batAnimationFrame) cancelAnimationFrame(batAnimationFrame);
    batAnimationFrame = null;

    const batCount = 20;
    for (let i = 0; i < batCount; i++) {
        const batEl = document.createElement('div');
        batEl.className = 'halloween-bat';
        
        const innerSpan = document.createElement('span');
        innerSpan.className = 'bat-icon';
        innerSpan.textContent = '🦇';
        batEl.appendChild(innerSpan);
        
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        
        document.body.appendChild(batEl);
        
        bats.push({ 
            el: batEl, 
            x: x, 
            y: y, 
            size: 1 + Math.random() * 1.5,
            flapDuration: 0.3 + Math.random() * 0.3,
            angle: Math.random() * Math.PI * 2, 
            speed: 0.5 + Math.random() * 1.2, 
            wobble: Math.random() * Math.PI * 2
        });
        
        innerSpan.style.animationDuration = `${bats[bats.length-1].flapDuration}s`;
    }
    
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    animateBats();
}

function onMouseMove(e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
}

function onMouseLeave() {
    mouse.x = -1000;
    mouse.y = -1000;
}

function animateBats() {
    const repelRadius = 150; 
    const repelForce = 2.5;
    
    bats.forEach(bat => {
        bat.angle += (Math.random() - 0.5) * 0.1;
        
        let vx = Math.cos(bat.angle) * bat.speed;
        let vy = Math.sin(bat.angle) * bat.speed;
        
        const dx = bat.x - mouse.x;
        const dy = bat.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < repelRadius && dist > 0) {
            const force = (repelRadius - dist) / repelRadius;
            vx += (dx / dist) * force * repelForce;
            vy += (dy / dist) * force * repelForce;
            bat.angle = Math.atan2(vy, vx); 
        }
        
        bat.x += vx;
        bat.y += vy;
        
        if (bat.x < -50) bat.x = window.innerWidth + 50;
        if (bat.x > window.innerWidth + 50) bat.x = -50;
        if (bat.y < -50) bat.y = window.innerHeight + 50;
        if (bat.y > window.innerHeight + 50) bat.y = -50;
        
        if (Math.abs(vx) > 0.2) {
            bat.direction = vx > 0 ? -1 : 1; 
        }
        
        bat.wobble += 0.1;
        const tilt = Math.sin(bat.wobble) * 15; 
        
        bat.el.style.transform = `translate3d(${bat.x}px, ${bat.y}px, 0) scale(${bat.size * bat.direction}, ${bat.size}) rotate(${tilt}deg)`;
    });
    
    batAnimationFrame = requestAnimationFrame(animateBats);
}

function removeBats() {
    if (batAnimationFrame) {
        cancelAnimationFrame(batAnimationFrame);
        batAnimationFrame = null;
    }
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseleave', onMouseLeave);
    
    bats.forEach(bat => bat.el.remove());
    bats = [];
    mouse = { x: -1000, y: -1000 };
}

// ==========================================
// ЭФФЕКТЫ VICE (GTA VI / Synthwave)
// ==========================================
let viceAnimationFrame;
let viceParticles = [];

function toggleViceEffects(isActive) {
    let grid = document.querySelector('.vice-grid');
    let sun = document.querySelector('.vice-sun-container');

    if (isActive) {
        if (!grid) {
            grid = document.createElement('div');
            grid.className = 'vice-grid';
            document.body.appendChild(grid);
        }
        if (!sun) {
            sun = document.createElement('div');
            sun.className = 'vice-sun-container';
            sun.innerHTML = '<div class="vice-sun"></div>';
            document.body.appendChild(sun);
        }
        initViceParticles();
    } else {
        if (grid) grid.remove();
        if (sun) sun.remove();
        stopViceParticles();
    }
}

function initViceParticles() {
    if (viceParticles.length > 0) return; 
    const colors = ['#ff2ea6', '#00e5ff', '#ff8c00', '#ffffff'];
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'vice-particle';
        const size = Math.random() * 4 + 1; 
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        const color = colors[Math.floor(Math.random() * colors.length)];
        p.style.backgroundColor = color;
        p.style.color = color; 
        p.style.left = `${Math.random() * 100}vw`;
        p.style.top = `${Math.random() * 100}vh`;
        p.dataset.speedY = 0.5 + Math.random() * 1.5; 
        p.dataset.drift = (Math.random() - 0.5) * 1;   
        document.body.appendChild(p);
        viceParticles.push(p);
    }
    animateViceParticles();
}

function animateViceParticles() {
    viceParticles.forEach(p => {
        let currentTop = parseFloat(p.style.top);
        let currentLeft = parseFloat(p.style.left);
        let speedY = parseFloat(p.dataset.speedY);
        let drift = parseFloat(p.dataset.drift);
        currentTop -= speedY;
        currentLeft += drift;
        if (currentTop < -10) {
            currentTop = 110;
            currentLeft = Math.random() * 100;
        }
        p.style.top = `${currentTop}vh`;
        p.style.left = `${currentLeft}vw`;
    });
    viceAnimationFrame = requestAnimationFrame(animateViceParticles);
}

function stopViceParticles() {
    cancelAnimationFrame(viceAnimationFrame);
    viceParticles.forEach(p => p.remove());
    viceParticles = [];
}

// ==========================================
// ЭФФЕКТЫ НОВОГО ГОДА (Снег и Ёлка)
// ==========================================
let snowflakes = [];

function toggleNewYearEffects(isActive) {
    let container = document.getElementById('ny-snow-container');
    let tree = document.getElementById('ny-tree');

    if (isActive) {
        if (!container) {
            container = document.createElement('div');
            container.id = 'ny-snow-container';
            document.body.appendChild(container);
        }
        if (!tree) {
            tree = document.createElement('div');
            tree.id = 'ny-tree';
            tree.innerHTML = `
                <div class="tree-star">⭐</div>
                <svg viewBox="0 0 100 150" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <rect x="40" y="120" width="20" height="30" fill="#5a3a1a" rx="3"/>
                    <polygon points="50,10 10,60 90,60" fill="#1e5631"/>
                    <polygon points="50,40 5,95 95,95" fill="#1e6b3a"/>
                    <polygon points="50,70 0,130 100,130" fill="#238c4b"/>
                    <circle cx="35" cy="80" r="4" fill="#ffd700"/>
                    <circle cx="65" cy="90" r="4" fill="#ff2ea6"/>
                    <circle cx="50" cy="110" r="4" fill="#00e5ff"/>
                    <circle cx="30" cy="115" r="4" fill="#ffd700"/>
                    <circle cx="70" cy="120" r="4" fill="#ff2ea6"/>
                </svg>
            `;
            document.body.appendChild(tree);
        }
        createSnow();
    } else {
        if (container) container.remove();
        if (tree) tree.remove();
        snowflakes = [];
    }
}

function createSnow() {
    const container = document.getElementById('ny-snow-container');
    if (!container) return;
    container.innerHTML = '';
    snowflakes = [];
    
    const snowflakeCount = 50;
    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'ny-snowflake';
        snowflake.innerHTML = '❄';
        
        const left = Math.random() * 100;
        const duration = 5 + Math.random() * 10;
        const delay = Math.random() * 5;
        const size = 0.5 + Math.random() * 1.5;
        const opacity = 0.3 + Math.random() * 0.7;
        
        snowflake.style.left = `${left}vw`;
        snowflake.style.animationDuration = `${duration}s`;
        snowflake.style.animationDelay = `${delay}s`;
        snowflake.style.fontSize = `${size}rem`;
        snowflake.style.opacity = opacity;
        
        container.appendChild(snowflake);
        snowflakes.push({ el: snowflake, melted: false });
    }

    // Таяние от курсора
    document.addEventListener('mousemove', (e) => {
        snowflakes.forEach(item => {
            if (item.melted) return;
            const rect = item.el.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY);
            if (dist < 50) {
                item.melted = true;
                item.el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                item.el.style.opacity = '0';
                item.el.style.transform = 'scale(0.1)';
                setTimeout(() => {
                    item.melted = false;
                    item.el.style.transition = 'none';
                    item.el.style.opacity = 0.3 + Math.random() * 0.7;
                    item.el.style.transform = 'scale(1)';
                    item.el.style.left = Math.random() * 100 + 'vw';
                    item.el.style.animation = 'none';
                    void item.el.offsetWidth;
                    item.el.style.animation = `ny-fall ${5 + Math.random() * 10}s linear infinite`;
                }, 500);
            }
        });
    });
}

// ==========================================
// ОСНОВНАЯ ЛОГИКА ТЕМ
// ==========================================
function applyTheme(themeName) {
    const all = Object.keys(THEMES);
    all.forEach(t => document.body.classList.remove(t));

    const meta = THEMES[themeName];
    if (!meta) themeName = 'dark-theme';

    if (themeName !== 'dark-theme') {
        document.body.classList.add(themeName);
    }

    const status = document.getElementById('theme-status');
    if (status) status.innerText = THEMES[themeName].label;

    const input = document.getElementById('position-' + themeName.replace('-theme', ''));
    if (input) input.checked = true;

    const slider = document.querySelector('.triple-switch');
    if (slider) {
        slider.dataset.active = themeName;
        const availableThemes = getAvailableThemes();
        const actualPosition = availableThemes.indexOf(themeName);
        if (actualPosition !== -1) {
            slider.style.setProperty('--slider-pos', actualPosition);
        }
    }

    localStorage.setItem('scardum-current-theme', themeName);
    
    // ВКЛЮЧЕНИЕ/ВЫКЛЮЧЕНИЕ ЭФФЕКТОВ
    if (typeof toggleHalloweenEffects === 'function') {
        toggleHalloweenEffects(themeName === 'halloween-theme'); 
    }
    if (typeof toggleViceEffects === 'function') {
        toggleViceEffects(themeName === 'vice-theme');
    }
    if (typeof toggleNewYearEffects === 'function') {
        toggleNewYearEffects(themeName === 'ny-theme');
    }
}

function setTheme(themeName) {
    const available = getAvailableThemes();
    if (!available.includes(themeName)) {
        applyTheme('dark-theme');
        return;
    }
    applyTheme(themeName);
}

document.addEventListener('DOMContentLoaded', () => {
    const available = getAvailableThemes();

    Object.keys(THEMES).forEach(t => {
        const key = t.replace('-theme', '');
        const input = document.getElementById('position-' + key);
        const label = document.querySelector('label[for="position-' + key + '"]');
        if (!input) return;
        const isAvailable = available.includes(t);
        input.classList.toggle('theme-hidden', !isAvailable);
        if (label) label.classList.toggle('theme-hidden', !isAvailable);
    });

    const slider = document.querySelector('.triple-switch');
    if (slider) {
        slider.style.setProperty('--slider-count', available.length);
    }

    let saved = localStorage.getItem('scardum-current-theme') || 'dark-theme';
    if (!available.includes(saved)) {
        saved = 'dark-theme';
    }

    if (isHalloweenThemeAvailable() && !localStorage.getItem('scardum-current-theme')) {
        saved = 'halloween-theme';
    }
    
    if (isNewYearThemeAvailable() && !localStorage.getItem('scardum-current-theme')) {
        saved = 'ny-theme';
    }

    applyTheme(saved);
});