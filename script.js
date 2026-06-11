// Theme toggle logic and typing animation for the portfolio site
const themeToggle = document.querySelector('.theme-toggle');
const root = document.documentElement;
const typingText = document.getElementById('typing-text');

const phrases = [
  'AI & Data Science Student',
  'Future Software Engineer',
  'Tech Enthusiast',
];

let currentPhrase = 0;
let currentChar = 0;
let isDeleting = false;
let typingSpeed = 100;

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem('portfolioTheme', theme);
  const icon = themeToggle.querySelector('i');
  icon.className = theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
}

function initializeTheme() {
  const savedTheme = localStorage.getItem('portfolioTheme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
}

function cycleTyping() {
  const phrase = phrases[currentPhrase];

  if (isDeleting) {
    currentChar -= 1;
    typingText.textContent = phrase.slice(0, currentChar);
  } else {
    currentChar += 1;
    typingText.textContent = phrase.slice(0, currentChar);
  }

  if (!isDeleting && currentChar === phrase.length) {
    isDeleting = true;
    typingSpeed = 80;
    setTimeout(cycleTyping, 1200);
    return;
  }

  if (isDeleting && currentChar === 0) {
    isDeleting = false;
    currentPhrase = (currentPhrase + 1) % phrases.length;
    typingSpeed = 120;
  }

  setTimeout(cycleTyping, typingSpeed);
}

themeToggle.addEventListener('click', () => {
  const activeTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(activeTheme);
});

window.addEventListener('DOMContentLoaded', () => {
  initializeTheme();
  cycleTyping();

  const contactForm = document.querySelector('.contact-form');
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Thank you for reaching out! Please connect via email or LinkedIn for your message.');
    contactForm.reset();
  });
});
