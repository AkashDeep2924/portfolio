const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;

// Theme switcher, remembered per visitor
const themeBtn = $('#theme');
function setTheme(t, save) {
  root.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? '☀' : '☾';
  themeBtn.setAttribute('aria-label', `Switch to ${t === 'dark' ? 'light' : 'dark'} theme`);
  if (save) { try { localStorage.setItem('theme', t); } catch (e) {} }
}
setTheme(root.dataset.theme);
themeBtn.onclick = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);

// Mobile menu
const burger = $('#burger'), menu = $('#menu');
const toggleMenu = open => {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
};
burger.onclick = () => toggleMenu(!menu.classList.contains('open'));
menu.onclick = () => toggleMenu(false);

// Project tabs
$$('[role=tablist]').forEach(list => {
  const tabs = $$('[role=tab]', list);
  const pick = tab => tabs.forEach(t => {
    t.setAttribute('aria-selected', t === tab);
    t.tabIndex = t === tab ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = t !== tab;
  });
  pick(tabs[0]);
  list.onclick = e => { if (e.target.matches('[role=tab]')) pick(e.target); };
  list.onkeydown = e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(tabs.indexOf(document.activeElement) + step + tabs.length) % tabs.length];
    pick(next);
    next.focus();
  };
});

// Filter classifier
$$('.picks button').forEach(b => b.onclick = () => {
  $$('.picks button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $('.result code').textContent = b.dataset.k;
  $('.result span').textContent = b.dataset.v;
});

// Copy email
$('#copy').onclick = async e => {
  try {
    await navigator.clipboard.writeText('akashdeep292402@gmail.com');
    e.target.textContent = 'Copied ✓';
  } catch (err) {
    e.target.textContent = 'Select the address to copy';
  }
};

// Hide the photo or resume links if a file is missing
const photo = $('#photo');
const dropPhoto = () => photo.remove();
photo.onerror = dropPhoto;
if (photo.complete && !photo.naturalWidth) dropPhoto();
fetch('Akash_Deep_AI_SDET_Resume.pdf', { method: 'HEAD' })
  .then(r => { if (!r.ok) $$('.cv').forEach(a => a.hidden = true); })
  .catch(() => {});

// Reveal sections and highlight the current one
if ('IntersectionObserver' in window) {
  root.classList.add('js');
  const reveal = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('in');
  }), { threshold: 0.02 });
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$('a', menu).forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('.block').forEach(s => { reveal.observe(s); spy.observe(s); });
}
