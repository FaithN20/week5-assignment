/* ===========================================================
   Part 1 – Variables, Data Types, Conditionals
   =========================================================== */
const ratePerHour = 5000; // KES

// Quick demo: decision based on user input
const hoursInput = document.getElementById('hours');
const calcBtn    = document.getElementById('calcBtn');
const quoteOut   = document.getElementById('quoteResult');

calcBtn.addEventListener('click', () => {
  const hours = Number(hoursInput.value);
  if (hours > 0) {
    const total = hours * ratePerHour;
    quoteOut.textContent = `Estimated cost: KES ${total.toLocaleString()}`;
  } else {
    quoteOut.textContent = 'Please enter a positive number.';
  }
});

/* ===========================================================
   Part 2 – Reusable Functions
   =========================================================== */

/**
 * Calculates final quote with optional discount.
 * @param {number} hrs – hours required
 * @param {number} discountPercent – 0-100
 * @returns {number} final price in KES
 */
function calculateQuote(hrs, discountPercent = 0) {
  const raw = hrs * ratePerHour;
  return raw - (raw * discountPercent) / 100;
}

/**
 * Capitalises first letter of every word.
 * @param {string} str
 * @returns {string}
 */
function toTitleCase(str) {
  return str.replace(/\b\w/g, c => c.toUpperCase());
}

/* demonstrate the functions in console */
console.log('Quote (10 hrs, 10% off):', calculateQuote(10, 10));
console.log('Title case demo:', toTitleCase('semantic html5 training'));

/* ===========================================================
   Part 3 – Loops
   =========================================================== */
const services = ['Accessibility Audit', 'SEO Foundations', 'Performance Tune-up', 'HTML5 Training'];

const listBtn   = document.getElementById('listBtn');
const serviceUL = document.getElementById('serviceList');

// Loop example 1: classic for
listBtn.addEventListener('click', () => {
  serviceUL.innerHTML = ''; // reset
  for (let i = 0; i < services.length; i++) {
    const li = document.createElement('li');
    li.textContent = `${i + 1}. ${services[i]}`;
    serviceUL.appendChild(li);
  }
});

// Loop example 2: forEach (run on load to show once)
services.forEach(name => console.log('Service offered:', name));

/* ===========================================================
   Part 4 – DOM Manipulation
   =========================================================== */
const toggleBtn = document.getElementById('toggleBtn');
const addBtn    = document.getElementById('addBtn');
const tipBox    = document.getElementById('tipContainer');
const tips = [
  'Use semantic tags for better SEO.',
  'Add alt text to every image.',
  'Test keyboard navigation early.',
  'Lazy-load off-screen images.'
];

// Interaction 1: toggle theme class on body
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Interaction 2 & 3: create and append elements
addBtn.addEventListener('click', () => {
  const p = document.createElement('p');
  p.textContent = tips[Math.floor(Math.random() * tips.length)];
  tipBox.appendChild(p);
});

// Interaction 4: remove last tip when clicking any tip
tipBox.addEventListener('click', (e) => {
  if (e.target.tagName === 'P') e.target.remove();
});