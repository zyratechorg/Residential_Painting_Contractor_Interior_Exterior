/**
 * THE COLOR ATELIER — BEFORE / AFTER SLIDER ENGINE
 * Provides responsive, touch & mouse draggable split-screen comparisons.
 */

class BeforeAfterSlider {
  constructor(container) {
    this.container = container;
    this.afterLayer = container.querySelector('.comparison-after-layer');
    this.handle = container.querySelector('.comparison-handle');
    this.isDragging = false;

    if (!this.afterLayer || !this.handle) return;

    this.init();
  }

  init() {
    // Mouse events
    this.handle.addEventListener('mousedown', this.startDrag.bind(this));
    this.container.addEventListener('mousedown', this.startDrag.bind(this));
    window.addEventListener('mousemove', this.drag.bind(this));
    window.addEventListener('mouseup', this.stopDrag.bind(this));

    // Touch events for mobile/tablet
    this.handle.addEventListener('touchstart', this.startDrag.bind(this), { passive: true });
    this.container.addEventListener('touchstart', this.startDrag.bind(this), { passive: true });
    window.addEventListener('touchmove', this.drag.bind(this), { passive: false });
    window.addEventListener('touchend', this.stopDrag.bind(this));

    // Initial position 50%
    this.setPosition(50);
  }

  startDrag(e) {
    this.isDragging = true;
    this.container.classList.add('is-dragging');
    this.updatePosition(e);
  }

  drag(e) {
    if (!this.isDragging) return;
    if (e.cancelable && e.type === 'touchmove') {
      e.preventDefault();
    }
    this.updatePosition(e);
  }

  stopDrag() {
    if (this.isDragging) {
      this.isDragging = false;
      this.container.classList.remove('is-dragging');
    }
  }

  updatePosition(e) {
    const rect = this.container.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    let position = ((clientX - rect.left) / rect.width) * 100;

    if (position < 0) position = 0;
    if (position > 100) position = 100;

    this.setPosition(position);
  }

  setPosition(percent) {
    if (this.afterLayer) {
      this.afterLayer.style.clipPath = `polygon(0 0, ${percent}% 0, ${percent}% 100%, 0 100%)`;
      this.afterLayer.style.webkitClipPath = `polygon(0 0, ${percent}% 0, ${percent}% 100%, 0 100%)`;
    }
    if (this.handle) {
      this.handle.style.left = `${percent}%`;
    }
  }
}

// Automatically instantiate all sliders on the page
document.addEventListener('DOMContentLoaded', () => {
  const sliders = document.querySelectorAll('.comparison-wrapper');
  sliders.forEach(slider => new BeforeAfterSlider(slider));
});
