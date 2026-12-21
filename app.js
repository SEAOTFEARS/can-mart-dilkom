tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                serif: ['Fraunces', 'Georgia', 'serif'],
                sans: ['Plus Jakarta Sans', 'sans-serif'],
            },
            colors: {
                cream: 'var(--c-cream)',
                paper: 'var(--c-paper)',
                sand: 'var(--c-sand)',
                forest: 'var(--c-forest)',
                clay: 'var(--c-clay)',
                ink: 'var(--c-ink)',
                muted: 'var(--c-muted)',
            }
        }
    }
};

const themes = [
    { name: 'Klasik Orman & Bakır', dot: 'linear-gradient(135deg, #16302B 50%, #C46A4A 50%)', vars: { '--c-cream': '#F7F3ED', '--c-paper': '#FFFCF8', '--c-sand': '#ECE3D5', '--c-forest': '#16302B', '--c-clay': '#C46A4A', '--c-ink': '#1C2623', '--c-muted': '#5C6B66', '--c-btn-text': '#FFFCF8', '--c-card-bg': '#FFFCF8', '--c-card-border': 'rgba(22,48,43,0.12)', '--c-nav-bg': 'rgba(255,252,248,0.84)', '--c-bg-grad': 'radial-gradient(circle at 12% 8%, rgba(196,106,74,0.10), transparent 42%), radial-gradient(circle at 88% 18%, rgba(22,48,43,0.08), transparent 46%), #F7F3ED' } },
    { name: 'Gold & Siyah', dot: 'linear-gradient(135deg, #0D0D0D 45%, #D4AF37 55%)', vars: { '--c-cream': '#0E0E10', '--c-paper': '#16161A', '--c-sand': '#22211D', '--c-forest': '#D4AF37', '--c-clay': '#F2C94C', '--c-ink': '#F5F1E6', '--c-muted': '#B5AE9E', '--c-btn-text': '#111111', '--c-card-bg': 'rgba(22,22,26,0.92)', '--c-card-border': 'rgba(212,175,55,0.28)', '--c-nav-bg': 'rgba(18,18,20,0.86)', '--c-bg-grad': 'radial-gradient(circle at 15% 10%, rgba(212,175,55,0.16), transparent 42%), radial-gradient(circle at 85% 80%, rgba(212,175,55,0.08), transparent 45%), #0B0B0D' } },
    { name: 'Mavi Gradient', dot: 'linear-gradient(135deg, #0F172A 40%, #38BDF8 60%)', vars: { '--c-cream': '#0C1628', '--c-paper': '#13223D', '--c-sand': '#1B3054', '--c-forest': '#38BDF8', '--c-clay': '#818CF8', '--c-ink': '#F1F5F9', '--c-muted': '#A6B8D4', '--c-btn-text': '#0B1220', '--c-card-bg': 'rgba(19,34,61,0.88)', '--c-card-border': 'rgba(56,189,248,0.26)', '--c-nav-bg': 'rgba(13,24,44,0.85)', '--c-bg-grad': 'linear-gradient(135deg, #091122 0%, #102548 50%, #1A1C42 100%)' } },
    { name: 'Dark Neon', dot: 'linear-gradient(135deg, #090910 35%, #00F5D4 65%)', vars: { '--c-cream': '#07070D', '--c-paper': '#11111C', '--c-sand': '#1C1B2E', '--c-forest': '#00F5D4', '--c-clay': '#F15BB5', '--c-ink': '#F4F4FF', '--c-muted': '#A3A3C2', '--c-btn-text': '#07070D', '--c-card-bg': 'rgba(17,17,28,0.9)', '--c-card-border': 'rgba(0,245,212,0.28)', '--c-nav-bg': 'rgba(12,12,22,0.86)', '--c-bg-grad': 'radial-gradient(circle at 12% 15%, rgba(0,245,212,0.14), transparent 40%), radial-gradient(circle at 88% 20%, rgba(241,91,181,0.14), transparent 42%), #06060B' } },
    { name: 'Zümrüt Dark', dot: 'linear-gradient(135deg, #06221D 45%, #34D399 55%)', vars: { '--c-cream': '#071D19', '--c-paper': '#0E2D27', '--c-sand': '#173E36', '--c-forest': '#34D399', '--c-clay': '#FBBF24', '--c-ink': '#ECFDF5', '--c-muted': '#9BC3B5', '--c-btn-text': '#06221D', '--c-card-bg': 'rgba(14,45,39,0.9)', '--c-card-border': 'rgba(52,211,153,0.26)', '--c-nav-bg': 'rgba(8,29,25,0.86)', '--c-bg-grad': 'radial-gradient(circle at 20% 10%, rgba(52,211,153,0.14), transparent 45%), #051613' } },
    { name: 'Bordo & Rose Gold', dot: 'linear-gradient(135deg, #3B0D18 45%, #E8A598 55%)', vars: { '--c-cream': '#240910', '--c-paper': '#35101A', '--c-sand': '#471825', '--c-forest': '#E8A598', '--c-clay': '#F4C2B8', '--c-ink': '#FFF3F0', '--c-muted': '#D6B1A9', '--c-btn-text': '#2A0A12', '--c-card-bg': 'rgba(53,16,26,0.9)', '--c-card-border': 'rgba(232,165,152,0.28)', '--c-nav-bg': 'rgba(38,10,17,0.86)', '--c-bg-grad': 'radial-gradient(circle at 80% 12%, rgba(232,165,152,0.16), transparent 44%), #1E070D' } },
    { name: 'Okyanus & Mercan', dot: 'linear-gradient(135deg, #0D5C63 50%, #F07167 50%)', vars: { '--c-cream': '#F1F7F7', '--c-paper': '#FFFFFF', '--c-sand': '#DCEBEC', '--c-forest': '#0D5C63', '--c-clay': '#F07167', '--c-ink': '#102A2E', '--c-muted': '#4D6B70', '--c-btn-text': '#FFFFFF', '--c-card-bg': '#FFFFFF', '--c-card-border': 'rgba(13,92,99,0.14)', '--c-nav-bg': 'rgba(255,255,255,0.86)', '--c-bg-grad': 'radial-gradient(circle at 12% 10%, rgba(240,113,103,0.12), transparent 42%), #F1F7F7' } },
    { name: 'Lavanta & Mor', dot: 'linear-gradient(135deg, #4C1D95 45%, #C084FC 55%)', vars: { '--c-cream': '#F6F2FF', '--c-paper': '#FFFFFF', '--c-sand': '#EAE0FF', '--c-forest': '#5B21B6', '--c-clay': '#DB2777', '--c-ink': '#23133D', '--c-muted': '#645282', '--c-btn-text': '#FFFFFF', '--c-card-bg': '#FFFFFF', '--c-card-border': 'rgba(91,33,182,0.14)', '--c-nav-bg': 'rgba(255,255,255,0.86)', '--c-bg-grad': 'radial-gradient(circle at 85% 15%, rgba(192,132,252,0.18), transparent 44%), #F6F2FF' } }
];

function applyTheme(index) {
    const t = themes[index] || themes[0];
    Object.entries(t.vars).forEach(([k, v]) => document.documentElement.style.setProperty(k, v));
    document.querySelectorAll('.theme-dot').forEach((btn, i) => btn.classList.toggle('active', i === index));
    localStorage.setItem('canmart_theme', String(index));
}

function initThemes() {
    const picker = document.getElementById('themePicker');
    if (picker) {
        picker.innerHTML = themes.map((t, i) => `<button type="button" onclick="applyTheme(${i})" title="${t.name}" aria-label="${t.name}" class="theme-dot w-6 h-6 sm:w-7 sm:h-7 rounded-full shrink-0 border-2 border-white/60" style="background: ${t.dot}"></button>`).join('');
    }
    const saved = parseInt(localStorage.getItem('canmart_theme') || '0', 10);
    applyTheme(Number.isNaN(saved) ? 0 : saved);
}

function bindSpotlights() {
    document.querySelectorAll('.spotlight-card').forEach(card => {
        if (card.dataset.spotBound) return;
        card.dataset.spotBound = '1';
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
        });
    });
}

function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.remove('opacity-0', 'translate-y-2', 'pointer-events-none');
    setTimeout(() => t.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none'), 3500);
}

document.addEventListener('DOMContentLoaded', () => {
    initThemes();
    bindSpotlights();
    if (window.lucide) lucide.createIcons();
});