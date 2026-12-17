// Progressive enhancement only: all HTML content and links remain 100% visible without JS.
document.addEventListener('DOMContentLoaded', () => {
  const chips = document.querySelectorAll('[data-pet-filter]');
  const cards = document.querySelectorAll('[data-pet-group]');

  if (chips.length && cards.length) {
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const target = chip.getAttribute('data-pet-filter');
        chips.forEach((c) => c.classList.remove('is-selected'));
        chip.classList.add('is-selected');

        cards.forEach((card) => {
          const group = card.getAttribute('data-pet-group');
          if (target === 'all') {
            card.classList.remove('is-highlighted', 'is-dimmed');
          } else if (group === target) {
            card.classList.add('is-highlighted');
            card.classList.remove('is-dimmed');
          } else {
            card.classList.remove('is-highlighted');
            card.classList.add('is-dimmed');
          }
        });
      });
    });
  }

  const copyButtons = document.querySelectorAll('[data-copy-text]');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy-text');
      if (!text) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = 'คัดลอกแล้ว';
      } catch {
        btn.textContent = text;
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 1600);
    });
  });
});
