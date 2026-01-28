document.addEventListener('DOMContentLoaded', () => {
    const rainContainer = document.getElementById('coffee-rain');

    // Configuration
    const BEAN_COUNT = 30; // How many beans on screen roughly
    const SPAWN_RATE = 400; // ms between spawns

    function createBean() {
        const bean = document.createElement('div');
        bean.classList.add('bean');

        // Randomize properties
        const startLeft = Math.random() * 100; // % from left
        const size = Math.random() * 40 + 30; // px (30-70px)
        const duration = Math.random() * 5 + 5; // s (5-10s fall time)
        const delay = Math.random() * 5; // s start delay (not used for intervals but good for initial burst)
        const rotationDirection = Math.random() > 0.5 ? 1 : -1;

        bean.style.left = `${startLeft}%`;
        bean.style.width = `${size}px`;
        bean.style.height = `${size}px`;
        bean.style.animation = `fall ${duration}s linear`;

        // Add specific rotation
        // We can't easily dynamically change keyframe rotation end per element without more complex JS/CSS vars. 
        // The standard @keyframes rotates to 360. We can vary the speed by valid duration.

        rainContainer.appendChild(bean);

        // Cleanup after animation finishes
        setTimeout(() => {
            bean.remove();
        }, duration * 1000);
    }

    // Initial batch
    for (let i = 0; i < 10; i++) {
        setTimeout(createBean, Math.random() * 2000);
    }

    // Continuous spawning
    setInterval(createBean, SPAWN_RATE);
});
