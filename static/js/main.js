document.addEventListener('DOMContentLoaded', () => {
    const noteEl = document.getElementById('selected-service-note');

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const serviceName = this.getAttribute('data-service');
            if (serviceName && noteEl) {
                noteEl.textContent = `Выбран формат: «${serviceName}». Ближайшая запись — 8 декабря 2026.`;
            }

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
