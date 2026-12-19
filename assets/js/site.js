// Small behaviours for the portfolio. No libraries. The page works without this file.
document.documentElement.classList.add('js');

// 1. The floating nav appears once the hero has scrolled away.
const float = document.querySelector('.float');
const hero = document.querySelector('.hero');
if (float && hero && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    const on = !entry.isIntersecting;
    float.classList.toggle('on', on);
    float.inert = !on;
  }, { rootMargin: '-120px 0px 0px 0px' }).observe(hero);
}

// 2. The globe's lines draw themselves the first time the section is seen.
const places = document.querySelector('.places');
if (places && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry], observer) => {
    if (entry.isIntersecting) {
      places.classList.add('seen');
      observer.disconnect();
    }
  }, { threshold: 0.35 }).observe(places);
} else if (places) {
  places.classList.add('seen');
}

// 3. The small idle movements run only while they are on screen.
const idle = document.querySelectorAll('.art, .num, .panel');
if ('IntersectionObserver' in window) {
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('live', entry.isIntersecting));
  }, { threshold: 0.25 });
  idle.forEach((element) => watcher.observe(element));
} else {
  idle.forEach((element) => element.classList.add('live'));
}
