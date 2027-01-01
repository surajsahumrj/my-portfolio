import { setupCommands } from './commands';

const root = document.documentElement;
const menu = document.querySelector<HTMLButtonElement>('#menu')!;
const theme = document.querySelector<HTMLButtonElement>('#theme')!;
const nav = document.querySelector<HTMLElement>('#nav')!;

function syncTheme() {
  const dark = root.dataset.theme !== 'light';
  theme.setAttribute('aria-pressed', String(dark));
  theme.title = dark ? 'Switch to daylight' : 'Switch to dusk';
  document.querySelector('meta[name="theme-color"]')!.setAttribute('content', dark ? '#090d1e' : '#f8f9ff');
}
syncTheme();
theme.hidden = false;
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme !== 'light' ? 'light' : 'dark';
  syncTheme();
  try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch { /* Optional storage */ }
});

function toggleMenu(open: boolean) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.hidden = false;
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target as Node)) toggleMenu(false);
});
document.addEventListener('focusin', event => {
  const target = event.target as Node;
  if (!nav.contains(target) && !menu.contains(target)) toggleMenu(false);
});
matchMedia('(min-width: 901px)').addEventListener('change', () => toggleMenu(false));

// Use a narrow observation band so long sections count even on small screens.
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector<HTMLElement>(link.hash)!);
function updateLocation() {
  const bottom = Math.ceil(scrollY + innerHeight) >= root.scrollHeight - 1;
  let current = 0;
  sections.forEach((section, i) => {
    if (bottom || section.getBoundingClientRect().top <= innerHeight * .34) current = i;
  });
  links.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
if ('IntersectionObserver' in window) {
  let observer: IntersectionObserver;
  function observeSections() {
    observer?.disconnect();
    observer = new IntersectionObserver(updateLocation, {
      rootMargin: `-${Math.floor(innerHeight * .31)}px 0px -${Math.floor(innerHeight * .66)}px 0px`,
    });
    sections.forEach(section => observer.observe(section));
    updateLocation();
  }
  observeSections();
  addEventListener('resize', observeSections);
  addEventListener('scrollend', updateLocation);
}

function expandAnchor() {
  const anchor = document.getElementById(location.hash.slice(1));
  if (anchor instanceof HTMLDetailsElement) anchor.open = true;
}
expandAnchor();
addEventListener('hashchange', expandAnchor);

const filters = document.querySelector<HTMLElement>('.filters')!;
const options = filters.querySelectorAll('button');
const projects = document.querySelectorAll<HTMLElement>('[data-category]');
filters.hidden = false;
options.forEach(option => {
  option.addEventListener('click', () => {
    const category = option.dataset.filter;
    const all = category === 'All';
    options.forEach(button => button.setAttribute('aria-pressed', String(button === option)));
    const visible = [...projects].filter(project => all || category === project.dataset.category);
    const count = visible.length;
    projects.forEach(project => {
      project.hidden = !visible.includes(project);
      project.classList.toggle('featured', count % 2 === 1 && project === visible[0]);
    });
    document.querySelector<HTMLElement>('[data-all-only]')!.hidden = !all;
    document.getElementById('results')!.textContent = `${count} project${count === 1 ? '' : 's'} shown`;
    updateLocation();
  });
});

// If Web3Forms is unconfigured, keep the direct email and profile links.
const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
const form = document.querySelector<HTMLFormElement>('#message')!;
if (accessKey) {
  form.hidden = false;
  const submit = form.querySelector('button')!;
  const label = submit.querySelector('span')!;
  const status = form.querySelector<HTMLElement>('[role=status]')!;
  form.addEventListener('input', () => { if (!submit.disabled) status.textContent = ''; });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const data = new FormData(form);
    if (data.has('botcheck')) return;
    if (!String(data.get('name')).trim() || !String(data.get('message')).trim()) {
      status.textContent = 'Please enter your name and a message.';
      return;
    }
    data.set('access_key', accessKey);
    data.set('subject', 'New portfolio contact — Suraj Sahu');
    submit.disabled = true;
    label.textContent = 'Sending…';
    status.textContent = '';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { Accept: 'application/json' }, body: data, signal: controller.signal,
      });
      if (!response.ok || !(await response.json()).success) throw new Error('Submission failed');
      form.reset();
      status.textContent = 'Message sent. Thanks for reaching out!';
    } catch {
      status.textContent = 'Couldn’t confirm delivery. Please try again or email me directly.';
    } finally {
      clearTimeout(timer);
      submit.disabled = false;
      label.textContent = 'Send message';
    }
  });
}
root.classList.add('enhanced');
setupCommands(theme);

// The three cats are an optional, page-local Easter egg. No storage or timers.
const cats = [...document.querySelectorAll<HTMLButtonElement>('.cat')];
const score = document.getElementById('cat-count')!;
cats.forEach(cat => {
  cat.hidden = false;
  cat.addEventListener('click', () => {
    cat.setAttribute('aria-pressed', String(cat.getAttribute('aria-pressed') !== 'true'));
    const total = cats.filter(button => button.getAttribute('aria-pressed') === 'true').length;
    score.textContent = total === cats.length
      ? 'All three cats found!'
      : total ? `${total} of ${cats.length} cats found` : '';
  });
});

const clock = document.querySelector('time')!;
const localTime = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata',
});
let tick: number;
function setTime() {
  clearTimeout(tick);
  if (document.hidden) return;
  clock.textContent = localTime.format(new Date());
  tick = window.setTimeout(setTime, 60000 - Date.now() % 60000);
}
setTime();
document.addEventListener('visibilitychange', setTime);

const copy = document.querySelector<HTMLButtonElement>('#copy')!;
const feedback = document.getElementById('copied')!;
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  let clearMessage: number;
  copy.addEventListener('click', async () => {
    const email = document.querySelector<HTMLAnchorElement>('a.email')!;
    try {
      await navigator.clipboard.writeText(email.textContent!.trim());
      feedback.textContent = 'Email copied';
    } catch {
      feedback.textContent = 'Select the email address to copy it.';
    }
    clearTimeout(clearMessage);
    clearMessage = window.setTimeout(() => { feedback.textContent = ''; }, 3000);
  });
}
