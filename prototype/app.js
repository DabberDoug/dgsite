/* dg prototype behaviour
   1. Tabs: show one view at a time, driven by the address (#summon, #logs ...)
   2. Swipe left/right between views on touch screens
   3. Summon line: copy the whisper that the Summon Ledger addon answers */

const VIEWS = ['home', 'summon', 'logs', 'projects'];
const WARLOCK = 'Warlockname';            // PLACEHOLDER: the warlock's character name

const body = document.body;
const track = document.getElementById('track');
const tabbar = document.querySelector('.tabbar');
const tabs = [...document.querySelectorAll('.tab')];
const views = VIEWS.map(v => document.getElementById('view-' + v));

/* ---------- 1. Tabs ---------- */

function currentView() {
  const name = location.hash.slice(1);
  return VIEWS.includes(name) ? name : 'home';
}

function show(name) {
  const index = VIEWS.indexOf(name);
  track.style.setProperty('--index', index);
  body.dataset.view = name;

  // Only the visible view can be focused or read by screen readers.
  views.forEach((v, i) => { v.inert = i !== index; });

  tabs.forEach(t => {
    if (t.dataset.view === name) t.setAttribute('aria-current', 'page');
    else t.removeAttribute('aria-current');
  });
  moveLens();
}

// Slide the glass "lens" behind the active tab (hidden on home).
function moveLens() {
  const active = tabs.find(t => t.hasAttribute('aria-current'));
  tabbar.style.setProperty('--lens-on', active ? 1 : 0);
  if (active) {
    tabbar.style.setProperty('--lens-x', active.offsetLeft + 'px');
    tabbar.style.setProperty('--lens-w', active.offsetWidth + 'px');
  }
}

window.addEventListener('hashchange', () => show(currentView()));
window.addEventListener('resize', moveLens);

// First load: jump straight to the right view without animating.
body.classList.add('no-anim');
show(currentView());
requestAnimationFrame(() => requestAnimationFrame(() => body.classList.remove('no-anim')));

/* ---------- 2. Swipe ---------- */

let start = null;
track.addEventListener('touchstart', e => {
  const t = e.touches[0];
  start = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
}, { passive: true });
track.addEventListener('touchend', e => {
  if (!start) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - start.x, dy = t.clientY - start.y;
  start = null;
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;   // not a clear sideways swipe
  const i = VIEWS.indexOf(currentView()) + (dx < 0 ? 1 : -1);
  if (i >= 0 && i < VIEWS.length) location.hash = VIEWS[i];
}, { passive: true });

/* ---------- 3. Summon line ---------- */

const line = document.getElementById('whisper-line');
const status = document.getElementById('copy-status');

function whisperText() {
  // The addon invites anyone who whispers "summon"; we add Kargath to be clear.
  return `/w ${WARLOCK} summon to kargath please`;
}
line.textContent = whisperText();

document.getElementById('copy-btn').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(whisperText());
    status.textContent = 'Copied. Paste it into WoW chat and press Enter.';
  } catch {
    // Older browsers: select the text so it can be copied by hand.
    getSelection().selectAllChildren(line);
    status.textContent = 'Press and hold the highlighted text to copy it.';
  }
});
