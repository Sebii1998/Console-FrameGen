'use strict';

document.documentElement.classList.add('js');
const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
menu.hidden = false;

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  menu.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && nav.classList.contains('open')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (nav.classList.contains('open') && !nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});

for (const group of document.querySelectorAll('.choices, .routes')) {
  const buttons = group.querySelectorAll('button');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const item of buttons) {
        const active = item === button;
        item.setAttribute('aria-pressed', String(active));
        document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
      }
    });
  }
}
const slider = document.querySelector('.reveal input');
slider.addEventListener('input', () => {
  slider.parentElement.style.setProperty('--pos', slider.value + '%');
});

const video = document.getElementById('comparison');
const speeds = document.querySelector('.speeds');
const rates = speeds.querySelectorAll('button');
speeds.hidden = false;

function setRate(value) {
  video.defaultPlaybackRate = value;
  video.playbackRate = value;
}
function playDemo() {
  // Native controls and a direct MP4 link remain available if playback is restricted.
  video.play().catch(() => {});
}
setRate(1 / 3);
video.addEventListener('ratechange', () => {
  for (const button of rates) {
    button.setAttribute('aria-pressed', String(Math.abs(video.playbackRate - Number(button.dataset.rate)) < 0.01));
  }
});
for (const button of rates) {
  button.addEventListener('click', () => {
    setRate(Number(button.dataset.rate));
    playDemo();
  });
}
document.getElementById('watch').addEventListener('click', playDemo);

// Avoid fetching the clip during initial page load. Respect motion and data preferences.
if ('IntersectionObserver' in window) {
  const allowPreview = !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData;
  let firstVisit = true;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= 0.5 && firstVisit) {
      firstVisit = false;
      if (allowPreview) playDemo();
      else if (!navigator.connection?.saveData && !video.readyState) video.preload = 'metadata';
    } else if (!entry.isIntersecting && !document.fullscreenElement && !video.webkitDisplayingFullscreen) {
      video.pause();
    }
  }, { threshold: [0, 0.5] });
  observer.observe(video);
}
