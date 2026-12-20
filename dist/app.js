const memories = [
  { title: 'Under the lights', duration: '0:15' },
  { title: 'A café moment', duration: '0:15' },
  { title: 'The violet edit', duration: '0:12' },
  { title: 'A night to remember', duration: '0:15' }
];
const gallery = document.querySelector('#gallery');
memories.forEach((memory, index) => {
  const card = document.createElement('button');
  card.className = 'memory-card';
  card.setAttribute('aria-label', 'Play ' + memory.title);
  card.innerHTML = '<div class="thumb"><img src="media/memory-' + (index + 1) + '.jpg" alt=""><span class="play" aria-hidden="true">▶</span></div><div class="card-caption"><span>' + memory.title + '</span><small>' + memory.duration + '</small></div>';
  card.addEventListener('click', () => openVideo(index));
  gallery.append(card);
});
const letter = document.querySelector('#letter-dialog');
const videoDialog = document.querySelector('#video-dialog');
const player = document.querySelector('#player');
let current = 0;
function loadVideo(index) {
  current = (index + memories.length) % memories.length;
  document.querySelector('#video-title').textContent = memories[current].title;
  player.src = 'media/memory-' + (current + 1) + '.mp4';
  player.poster = 'media/memory-' + (current + 1) + '.jpg';
  player.play().catch(() => {});
}
function openVideo(index) {
  videoDialog.showModal();
  loadVideo(index);
}
document.querySelector('#featured').addEventListener('click', () => openVideo(0));
document.querySelector('#previous').addEventListener('click', () => loadVideo(current - 1));
document.querySelector('#next').addEventListener('click', () => loadVideo(current + 1));
videoDialog.addEventListener('close', () => { player.pause(); player.removeAttribute('src'); player.load(); });
document.querySelectorAll('[data-letter]').forEach(button => button.addEventListener('click', () => letter.showModal()));
const letterScroll = document.querySelector('.letter-scroll');
const progress = document.querySelector('#reading-progress');
function updateReadingProgress() {
  const range = letterScroll.scrollHeight - letterScroll.clientHeight;
  progress.style.width = (range > 0 ? Math.min(100, letterScroll.scrollTop / range * 100) : 100) + '%';
}
letterScroll.addEventListener('scroll', updateReadingProgress, {passive:true});
letter.addEventListener('close', () => { letterScroll.scrollTop = 0; progress.style.width = '0%'; });
document.querySelectorAll('[data-letter]').forEach(button => button.addEventListener('click', updateReadingProgress));
const careDialog = document.querySelector('#care-dialog');
document.querySelector('#care-button').addEventListener('click', () => careDialog.showModal());
document.querySelector('#care-love').addEventListener('click', celebrate);
const art = document.querySelector('.hero-art');
for (let i = 0; i < 15; i++) {
  const mote = document.createElement('span');
  mote.className = 'mote';
  mote.setAttribute('aria-hidden', 'true');
  mote.textContent = ['✦','✧','·','♡'][i % 4];
  mote.style.cssText = 'left:' + (4 + (i * 37 % 92)) + '%;top:' + (5 + (i * 23 % 88)) + '%;font-size:' + (10 + i % 4 * 3) + 'px;--duration:' + (4 + i % 5) + 's;--delay:-' + (i * .47) + 's;z-index:-1';
  art.append(mote);
}
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
  });
});
function celebrate() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div');
  layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:100';
  (document.querySelector('dialog[open]') || document.body).append(layer);
  const symbols = ['✦', '♡', '✧', '♥'];
  for (let i = 0; i < 45; i++) {
    const piece = document.createElement('i');
    piece.textContent = symbols[i % symbols.length];
    piece.style.cssText = 'position:absolute;top:-30px;font-style:normal;animation:fall 3s linear forwards;left:' + Math.random()*100 + '%;color:' + ['#e2b9ff','#c488ff','#ffc6e8','#fff0ff'][i%4] + ';font-size:' + (14 + Math.random()*19) + 'px;animation-delay:' + Math.random()*.7 + 's;--drift:' + (Math.random()*160-80) + 'px';
    layer.append(piece);
  }
  setTimeout(() => layer.remove(), 4000);
}
document.querySelector('#celebrate').addEventListener('click', celebrate);
const reminders = [
  'You are allowed to take up space and shine. ♡',
  'Your kindness is a gift to the people around you. ✦',
  'The world is brighter with you in it. ♡',
  'You deserve gentle days and big dreams. ✧',
  'Being yourself is your very own kind of magic. ♡',
  'You are appreciated more than words can say. ✦'
];
let reminderIndex = 0;
document.querySelector('#surprise-button').addEventListener('click', () => {
  const message = document.querySelector('#compliment');
  message.textContent = reminders[reminderIndex++ % reminders.length];
  message.animate([{opacity:0, transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}], {duration:350});
  celebrate();
});
const navLinks = [...document.querySelectorAll('nav a')];
function updateNavigation() {
  const position = window.scrollY + window.innerHeight * .4;
  let active = 'home';
  for (const id of ['memories','surprises']) {
    if (document.getElementById(id).offsetTop <= position) active = id;
  }
  navLinks.forEach(link => link.classList.toggle('active', link.hash === '#' + active));
}
window.addEventListener('scroll', updateNavigation, {passive:true});
// A quiet, locally generated ambient melody. Audio starts only after a tap.
let audioContext, timer, soundOn = false, noteIndex = 0;
const notes = [261.63, 329.63, 392, 523.25, 440, 392, 329.63, 293.66];
function playNote() {
  if (!soundOn || !audioContext) return;
  const now = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.value = notes[noteIndex++ % notes.length];
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(.045, now + .12);
  gain.gain.exponentialRampToValueAtTime(.0001, now + 2.2);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + 2.3);
}
document.querySelector('#sound').addEventListener('click', async () => {
  const button = document.querySelector('#sound');
  if (!soundOn) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) { document.querySelector('#sound-label').textContent = 'Unavailable'; return; }
    try {
      audioContext ||= new AudioContextClass();
      await audioContext.resume();
      soundOn = true;
      playNote();
      timer = setInterval(playNote, 1500);
    } catch { return; }
  } else {
    soundOn = false;
    clearInterval(timer);
    await audioContext.suspend();
  }
  button.setAttribute('aria-pressed', String(soundOn));
  document.querySelector('#sound-label').textContent = soundOn ? 'Sound on' : 'Sound off';
});
