import { gsap } from 'gsap';

/**
 * Small, optional character reactions for Layout 1's animal directory.
 * Keep this file independent from the artwork so behaviour can be tweaked
 * without replacing the character SVGs or changing the guide pages.
 */
export function initAnimalInteractions() {
  const cards = document.querySelectorAll('[data-character-card]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reducedMotion) {
    gsap.from(cards, { y: 22, opacity: 0, duration: 0.65, stagger: 0.12, ease: 'power2.out' });
  }

  cards.forEach((card) => {
    const art = card.querySelector('[data-animal-art]');
    if (!art) return;

    // Pointer position is translated into a tiny character tilt; on touch
    // devices the click reaction below is used instead.
    if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      card.addEventListener('pointermove', (event) => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        art.style.setProperty('--look-x', `${Math.max(-1, Math.min(1, x * 2)) * 4}px`);
        art.style.setProperty('--tilt', `${x * 2.5}deg`);
      });
      card.addEventListener('pointerleave', () => {
        art.style.setProperty('--look-x', '0px');
        art.style.setProperty('--tilt', '0deg');
      });
    }

    // A short attention reaction works for both mouse and touch.
    card.addEventListener('click', () => {
      if (reducedMotion) return;
      art.classList.remove('character-react');
      void art.offsetWidth; // restart the CSS animation on repeated taps
      art.classList.add('character-react');
      window.setTimeout(() => art.classList.remove('character-react'), 650);
    });
  });
}
