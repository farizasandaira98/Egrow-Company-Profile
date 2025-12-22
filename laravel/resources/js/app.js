import './bootstrap';

import Alpine from 'alpinejs';

window.Alpine = Alpine;

const THEME_KEY = 'ergrow_theme';

function applyTheme(next) {
    const root = document.documentElement;
    if (next === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
}

function detectSystemTheme() {
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredTheme() {
    const stored = window.localStorage?.getItem(THEME_KEY);
    return stored === 'dark' || stored === 'light' ? stored : null;
}

function setStoredTheme(next) {
    window.localStorage?.setItem(THEME_KEY, next);
}

// Initialize theme ASAP (before Alpine components mount).
(() => {
    try {
        const initial = getStoredTheme() ?? 'light';
        applyTheme(initial);
    } catch {
        // no-op
    }
})();

window.__toggleTheme = () => {
    const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(next);
    setStoredTheme(next);
    return next;
};

// Scroll reveal (lightweight)
(() => {
    const supports = typeof window !== 'undefined' && 'IntersectionObserver' in window;
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    if (elements.length === 0) return;
    if (!supports) {
        elements.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        },
        { root: null, threshold: 0.08, rootMargin: '0px 0px -12% 0px' },
    );

    elements.forEach((el) => observer.observe(el));
})();

Alpine.start();
