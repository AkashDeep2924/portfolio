// Replay the sample test run line by line (skipped for reduced motion)
const lines = document.querySelectorAll('#log li');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  lines.forEach((li, i) => {
    li.classList.add('wait');
    setTimeout(() => li.classList.remove('wait'), 350 * i + 300);
  });
}

// Soft highlight that follows the pointer over cards
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - r.left}px`);
    card.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
});

// Show the resume button once the PDF is in the repository
fetch('Akash_Deep_Resume.pdf', { method: 'HEAD' })
  .then(r => { if (r.ok) document.getElementById('cv').hidden = false; })
  .catch(() => {});
