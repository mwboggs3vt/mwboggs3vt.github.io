/* Accessible expandable project sections. */
document.querySelectorAll('.toggle[aria-controls]').forEach(button => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) return;
    let animation;
    button.addEventListener('click', () => {
        const opening = button.getAttribute('aria-expanded') !== 'true';
        const currentHeight = panel.hidden ? 0 : panel.getBoundingClientRect().height;
        if (animation) animation.cancel();
        button.setAttribute('aria-expanded', String(opening));
        panel.hidden = false;
        panel.inert = !opening;
        panel.style.height = 'auto';
        const targetHeight = opening ? panel.getBoundingClientRect().height : 0;
        const finish = () => {
            panel.style.height = opening ? 'auto' : '0px';
            panel.hidden = !opening;
            animation = null;
        };
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !panel.animate) {
            finish();
            return;
        }
        animation = panel.animate([
            { height: `${currentHeight}px` },
            { height: `${targetHeight}px` }
        ], { duration: 400, easing: 'ease', fill: 'forwards' });
        const active = animation;
        active.onfinish = () => {
            if (animation !== active) return;
            active.cancel();
            finish();
        };
    });
});
