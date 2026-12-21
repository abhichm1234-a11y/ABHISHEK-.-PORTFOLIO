const menu = document.querySelector('.menu');
const links = document.querySelector('.links');
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));


const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const typingText = document.querySelector('.typing-text');
const phrases = ['Exploring technology', 'Building AI projects', 'Learning every day'];
let typingTimer;
function startTyping() {
  window.clearTimeout(typingTimer);
  if (!typingText || motionPreference.matches) return;
  let phraseIndex = 0, position = phrases[0].length, deleting = true;
  function tick() {
    if (deleting && position === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    } else if (!deleting && position === phrases[phraseIndex].length) {
      deleting = true;
      typingTimer = window.setTimeout(tick, 1800);
      return;
    }
    position += deleting ? -1 : 1;
    typingText.textContent = phrases[phraseIndex].slice(0, position);
    typingTimer = window.setTimeout(tick, deleting ? 45 : 85);
  }
  typingTimer = window.setTimeout(tick, 1800);
}
const particleField = document.querySelector('.particles');
if (particleField) {
  for (let i = 0; i < 22; i++) {
    const particle = document.createElement('i');
    particle.style.setProperty('--x', ((i * 37 + 9) % 100) + '%');
    particle.style.setProperty('--y', ((i * 53 + 13) % 100) + '%');
    particle.style.setProperty('--delay', (-i * .43) + 's');
    particle.style.setProperty('--duration', (4 + i % 5) + 's');
    particleField.appendChild(particle);
  }
}
const revealSections = document.querySelectorAll('.section, .contact');
let observer;
function configureMotion() {
  window.clearTimeout(typingTimer);
  if (motionPreference.matches) {
    if (typingText) typingText.textContent = phrases[0];
    if (observer) observer.disconnect();
    revealSections.forEach(section => section.classList.remove('reveal-pending'));
    return;
  }
  startTyping();
  if ('IntersectionObserver' in window) {
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .08 });
    revealSections.forEach(section => {
      if (section.getBoundingClientRect().top > window.innerHeight) {
        section.classList.add('reveal-pending');
        observer.observe(section);
      }
    });
  }
}
configureMotion();
motionPreference.addEventListener('change', configureMotion);
