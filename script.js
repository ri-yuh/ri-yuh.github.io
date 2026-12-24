document.addEventListener('DOMContentLoaded', () => {
    const y = document.getElementById('year');

    if (y) {
        y.textContent = new Date().getFullYear();
    }

    const b = document.querySelector('.menu-toggle');
    const n = document.querySelector('nav');

    if (b && n) {
        b.addEventListener('click', () => {
            n.classList.toggle('open');
        });
    }

    const themeToggle = document.querySelector('.theme-toggle');
    const root = document.documentElement;

    const updateToggleState = (theme) => {
        if (!themeToggle) return;
        const isDark = theme === 'dark';
        themeToggle.setAttribute('aria-pressed', String(isDark));
        themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        themeToggle.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    };

    const currentTheme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    updateToggleState(currentTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            if (nextTheme === 'dark') {
                root.setAttribute('data-theme', 'dark');
            } else {
                root.removeAttribute('data-theme');
            }
            try {
                localStorage.setItem('theme', nextTheme);
            } catch (e) {
                // Ignore storage errors (e.g. restricted contexts)
            }
            updateToggleState(nextTheme);
        });
    }
});
