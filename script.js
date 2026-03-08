const buttons = document.querySelectorAll('.gold-btn, .card-btn');

buttons.forEach(btn => {
    btn.addEventListener('click', e => {
        const circle = document.createElement('span');
        circle.classList.add('ripple');
        btn.appendChild(circle);

        const d = Math.max(btn.clientWidth, btn.clientHeight);
        circle.style.width = circle.style.height = d + 'px';
        circle.style.left = e.clientX - btn.getBoundingClientRect().left - d/2 + 'px';
        circle.style.top = e.clientY - btn.getBoundingClientRect().top - d/2 + 'px';

        setTimeout(() => circle.remove(), 600);
    });
});