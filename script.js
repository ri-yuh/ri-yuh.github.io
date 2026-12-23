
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
});
