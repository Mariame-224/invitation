// ------------------------------------------------------------------
// CONFIGURATION (Votre numéro WhatsApp)
// ------------------------------------------------------------------
const MON_NUMERO_WHATSAPP = "VOTRE_NUMERO_ICI"; // Ex: 33612345678 (sans le +)

const btnNo = document.getElementById('btn-no');
const btnYes = document.getElementById('btn-yes');
const modalOverlay = document.getElementById('error-modal-overlay');
let yesSize = 1.1;

// ------------------------------------------------------------------
// A. SYNTHETISEURS SONORES (API Web Audio)
// ------------------------------------------------------------------
function playErrorSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  
  const ctx = new AudioContext();

  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.type = 'sawtooth';
  osc1.frequency.setValueAtTime(150, ctx.currentTime);
  gain1.gain.setValueAtTime(0.1, ctx.currentTime);
  gain1.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);

  osc1.connect(gain1);
  gain1.connect(ctx.destination);
  osc1.start(ctx.currentTime);
  osc1.stop(ctx.currentTime + 0.15);

  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.type = 'sawtooth';
  osc2.frequency.setValueAtTime(110, ctx.currentTime + 0.12);
  gain2.gain.setValueAtTime(0.1, ctx.currentTime + 0.12);
  gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

  osc2.connect(gain2);
  gain2.connect(ctx.destination);
  osc2.start(ctx.currentTime + 0.12);
  osc2.stop(ctx.currentTime + 0.3);
}

function playVictorySound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  
  const ctx = new AudioContext();
  const notes = [261.63, 329.63, 392.00, 523.25];

  notes.forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.value = freq;

    const startTime = ctx.currentTime + (index * 0.08);
    const duration = index === notes.length - 1 ? 0.6 : 0.2;

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.15, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);
  });
}

// ------------------------------------------------------------------
// B. ANIMATION DES COEURS FLOTTANTS
// ------------------------------------------------------------------
function createHeart() {
  const container = document.getElementById('hearts-container');
  if (!container) return;

  const heart = document.createElement('div');
  heart.classList.add('heart');
  
  const symbols = ['❤️', '💖', '💕', '✨', '💗'];
  heart.innerText = symbols[Math.floor(Math.random() * symbols.length)];

  heart.style.left = Math.random() * 100 + 'vw';
  const size = Math.random() * 20 + 15;
  heart.style.fontSize = size + 'px';

  const duration = Math.random() * 4 + 4;
  heart.style.animationDuration = duration + 's';

  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

setInterval(createHeart, 400);

// ------------------------------------------------------------------
// C. GESTION DU BOUTON "NON" & MODALE
// ------------------------------------------------------------------
btnNo.addEventListener('click', () => {
  playErrorSound();
  modalOverlay.classList.add('active');

  yesSize += 0.2;
  btnYes.style.fontSize = `${yesSize}rem`;
  btnYes.style.padding = `${12 * (yesSize / 1.1)}px ${28 * (yesSize / 1.1)}px`;
});

function closeErrorModal() {
  modalOverlay.classList.remove('active');
}

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    closeErrorModal();
  }
});

// ------------------------------------------------------------------
// D. NAVIGATION ET SOUMISSION DU FORMULAIRE
// ------------------------------------------------------------------
function nextStep(stepNumber) {
  if (stepNumber === 2) {
    playVictorySound();
  }

  document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
  document.getElementById(`step-${stepNumber}`).classList.add('active');
}

function submitForm(event) {
  event.preventDefault();
  
  const activity = document.querySelector('input[name="activity"]:checked').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;

  const text = `Coucou ! C'est confirmé pour notre rendez-vous 😉%0A%0A📍 *Activité :* ${activity}%0A📅 *Date :* ${date}%0A⏰ *Heure :* ${time}%0A%0AÀ très vite !`;
  
  const whatsappUrl = `https://wa.me/${MON_NUMERO_WHATSAPP}?text=${text}`;
  document.getElementById('whatsapp-link').href = whatsappUrl;

  nextStep(3);
}