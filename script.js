document.documentElement.classList.add('js');

const menuButton = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-links');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

function closeMenu() {
  menu.dataset.open = 'false';
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const open = menu.dataset.open !== 'true';
  menu.dataset.open = String(open);
  menuButton.setAttribute('aria-expanded', String(open));
});

menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.dataset.open === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', (event) => {
  if (menu.dataset.open === 'true' && !menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 680) closeMenu();
});

const navAnchors = [...menu.querySelectorAll('a[href^="#"]')];
const sections = navAnchors.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach((link) => {
        if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-25% 0px -65% 0px' });
  sections.forEach((section) => navObserver.observe(section));
}

document.querySelectorAll('[data-reveal]').forEach((target, index) => {
  if (motionPreference.matches || !('IntersectionObserver' in window) || index === 0) {
    target.classList.add('is-visible');
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      target.classList.add('is-visible');
      observer.disconnect();
    }
  }, { threshold: 0.08 });
  observer.observe(target);
});

document.querySelectorAll('.detail-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const detail = button.nextElementSibling;
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    detail.hidden = expanded;
  });
});

const skillCopy = {
  'Node.js': 'Powers the Class Orbit backend and API workflows I have built.',
  'Express.js': 'Used to implement Class Orbit routes for account access, verification, and product workflows.',
  MongoDB: 'Stores application data for Class Orbit alongside its Express API.',
  'REST APIs': 'I connect the Class Orbit web client with its deployed backend through API endpoints.',
  'JWT authentication': 'Implemented authenticated access and role-aware flows in Class Orbit.',
  'HTML, CSS and JavaScript': 'Used across responsive client sites and student-facing tools such as Exam Center Help.',
  'Git and GitHub': 'Used to track project changes and publish source code for review.',
  'React.js (learning)': 'React is one of the technologies I am currently learning.',
};
const skillNote = document.querySelector('.skill-note');
document.querySelectorAll('.skill-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.skill-chip').forEach((item) => item.classList.toggle('is-selected', item === chip));
    skillNote.textContent = skillCopy[chip.dataset.skill] || chip.dataset.skill;
  });
});

document.querySelectorAll('.milestone').forEach((milestone) => {
  milestone.addEventListener('toggle', () => {
    if (milestone.open) document.querySelectorAll('.milestone').forEach((other) => { if (other !== milestone) other.open = false; });
  });
});

document.querySelector('#contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const values = new FormData(form);
  const subject = `Portfolio enquiry from ${values.get('name').trim()}`;
  const body = `Name: ${values.get('name').trim()}\nEmail: ${values.get('email').trim()}\n\n${values.get('message').trim()}`;
  document.querySelector('#formNote').textContent = 'Your email app should open with the message ready to send.';
  window.location.href = `mailto:nikhilsingh.zip@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const debugQuestions = [
  {
    prompt: 'What is printed?',
    code: '<span class="syntax-keyword">int</span> x = <span class="syntax-number">5</span>;\nprintf(<span class="syntax-string">"%d"</span>, x++);',
    choices: ['4', '5', '6', 'Compilation error'],
    answer: 1,
    explanation: 'Post-increment yields the current value first. The expression gives printf 5, then x is incremented.',
  },
  {
    prompt: 'What sequence does this loop print?',
    code: '<span class="syntax-keyword">for</span> (<span class="syntax-keyword">int</span> i = <span class="syntax-number">1</span>; i &lt;= <span class="syntax-number">3</span>; i++) {\n  printf(<span class="syntax-string">"%d"</span>, i);\n}',
    choices: ['012', '123', '234', '321'],
    answer: 1,
    explanation: 'The loop starts at 1 and runs while i is at most 3, so it prints 1, then 2, then 3.',
  },
  {
    prompt: 'What does this condition print?',
    code: '<span class="syntax-keyword">int</span> n = <span class="syntax-number">8</span>;\n<span class="syntax-keyword">if</span> (n % <span class="syntax-number">2</span> == <span class="syntax-number">0</span>)\n  printf(<span class="syntax-string">"even"</span>);',
    choices: ['even', 'odd', '8', 'Nothing'],
    answer: 0,
    explanation: 'Eight divided by two has remainder zero, so the condition is true and “even” is printed.',
  },
  {
    prompt: 'What does JavaScript log?',
    code: 'console.log(<span class="syntax-keyword">typeof</span> <span class="syntax-keyword">null</span>);',
    choices: ['null', 'undefined', 'object', 'boolean'],
    answer: 2,
    explanation: 'JavaScript reports typeof null as "object" for a long-standing historical reason.',
  },
  {
    prompt: 'How many values remain after this filter?',
    code: '<span class="syntax-keyword">const</span> values = [<span class="syntax-number">0</span>, <span class="syntax-number">2</span>, <span class="syntax-number">4</span>];\nconsole.log(values.filter(Boolean).length);',
    choices: ['0', '1', '2', '3'],
    answer: 2,
    explanation: 'Boolean keeps truthy values. Zero is falsy, while 2 and 4 are truthy, leaving two values.',
  },
];

const game = {
  index: 0,
  score: 0,
  answered: false,
  selected: null,
};
const gamePlay = document.querySelector('#gamePlay');
const gameResult = document.querySelector('#gameResult');
const answerList = document.querySelector('#answerList');
const answerButton = document.querySelector('#answerButton');
const nextButton = document.querySelector('#nextButton');
const gameFeedback = document.querySelector('#gameFeedback');
const gameProgress = document.querySelector('#gameProgress');
const progressTrack = document.querySelector('.progress-track');
const questionPrompt = document.querySelector('#questionPrompt');

function renderQuestion() {
  const question = debugQuestions[game.index];
  game.answered = false;
  game.selected = null;
  gamePlay.hidden = false;
  gameResult.hidden = true;
  questionPrompt.textContent = question.prompt;
  document.querySelector('#questionCode').innerHTML = question.code;
  document.querySelector('#questionCount').textContent = `QUESTION ${String(game.index + 1).padStart(2, '0')} / ${String(debugQuestions.length).padStart(2, '0')}`;
  document.querySelector('#scoreCount').textContent = `SCORE ${game.score}`;
  gameFeedback.hidden = true;
  gameFeedback.classList.remove('is-wrong');
  answerButton.disabled = true;
  answerButton.hidden = false;
  nextButton.hidden = true;
  nextButton.textContent = game.index === debugQuestions.length - 1 ? 'See your score →' : 'Next question →';
  answerList.replaceChildren();

  question.choices.forEach((choice, choiceIndex) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    const text = document.createElement('span');
    input.type = 'radio';
    input.name = 'debug-answer';
    input.value = String(choiceIndex);
    input.setAttribute('aria-label', `${String.fromCharCode(65 + choiceIndex)}. ${choice}`);
    text.textContent = `${String.fromCharCode(65 + choiceIndex)}. ${choice}`;
    label.append(input, text);
    answerList.append(label);
    input.addEventListener('change', () => {
      game.selected = choiceIndex;
      answerButton.disabled = false;
    });
  });

  const completed = game.answered ? game.index + 1 : game.index;
  gameProgress.style.width = `${(completed / debugQuestions.length) * 100}%`;
  progressTrack.setAttribute('aria-valuenow', String(completed));
}

function checkAnswer() {
  if (game.selected === null || game.answered) return;
  const question = debugQuestions[game.index];
  const correct = game.selected === question.answer;
  game.answered = true;
  if (correct) game.score += 1;
  document.querySelector('#scoreCount').textContent = `SCORE ${game.score}`;
  [...answerList.querySelectorAll('label')].forEach((label, index) => {
    const input = label.querySelector('input');
    input.disabled = true;
    if (index === question.answer) label.classList.add('is-correct');
    else if (index === game.selected) label.classList.add('is-wrong');
  });
  gameFeedback.textContent = `${correct ? 'That’s right. ' : `Not quite — the answer is ${String.fromCharCode(65 + question.answer)}. `}${question.explanation}`;
  gameFeedback.classList.toggle('is-wrong', !correct);
  gameFeedback.hidden = false;
  answerButton.hidden = true;
  nextButton.hidden = false;
  gameProgress.style.width = `${((game.index + 1) / debugQuestions.length) * 100}%`;
  progressTrack.setAttribute('aria-valuenow', String(game.index + 1));
  nextButton.focus();
}

function finishGame() {
  gamePlay.hidden = true;
  gameResult.hidden = false;
  document.querySelector('#finalScore').textContent = `${game.score} / ${debugQuestions.length}`;
  const result = game.score === debugQuestions.length
    ? 'Clean run. Nikhil approves of this commit.'
    : game.score >= 3
      ? 'Nice debugging. A couple more reps and you’ll have it nailed.'
      : 'Good start. The explanations are there if you want another pass.';
  document.querySelector('#finalMessage').textContent = result;
  document.querySelector('#restartGame').focus();
}

answerButton.addEventListener('click', checkAnswer);
nextButton.addEventListener('click', () => {
  if (game.index === debugQuestions.length - 1) {
    finishGame();
    return;
  }
  game.index += 1;
  renderQuestion();
  questionPrompt.tabIndex = -1;
  questionPrompt.focus();
});
document.querySelector('#restartGame').addEventListener('click', () => {
  game.index = 0;
  game.score = 0;
  renderQuestion();
  questionPrompt.tabIndex = -1;
  questionPrompt.focus();
});
renderQuestion();

const proxy = document.querySelector('#proxyWidget');
const proxyPanel = document.querySelector('#proxyPanel');
const proxyLauncher = document.querySelector('#proxyLauncher');
const proxyCat = document.querySelector('#proxyCat');
const proxyMessage = document.querySelector('#proxyMessage');
const proxyRestore = document.querySelector('#proxyRestore');
const proxyHide = document.querySelector('#proxyHide');
const proxySleep = document.querySelector('#proxySleep');
const proxyStorageKey = 'nikhil-proxy-pet-v1';
const proxyInitialState = { hunger: 24, happiness: 72, affection: 0, needsSince: Date.now(), baseHunger: 24, baseHappiness: 72, lastInteractionAt: Date.now(), sleeping: false };
const proxyState = { ...proxyInitialState };
let proxyTimer = 0;
let proxySoundEnabled = false;
let proxyAudio = null;
let launcherPointer = null;
let launcherDragged = false;
let dragPetAt = 0;
let returnTime = 0;
const proxyTimeouts = new Map();
const proxyIdleMessages = [
  'Have you checked out Nikhil’s latest project?',
  '404: Treats not found.',
  'Debugging again? I understand.',
  'Purr... everything compiles!',
  'Don’t forget to explore the projects.',
];
let proxyIdleMessageIndex = 0;

function boundedPetValue(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(0, Math.min(100, number)) : fallback;
}

try {
  const savedPet = JSON.parse(window.localStorage.getItem(proxyStorageKey) || 'null');
  if (savedPet && typeof savedPet === 'object') {
    proxyState.hunger = boundedPetValue(savedPet.hunger, proxyInitialState.hunger);
    proxyState.happiness = boundedPetValue(savedPet.happiness, proxyInitialState.happiness);
    proxyState.affection = boundedPetValue(savedPet.affection, proxyInitialState.affection);
    proxyState.baseHunger = boundedPetValue(savedPet.baseHunger, proxyState.hunger);
    proxyState.baseHappiness = boundedPetValue(savedPet.baseHappiness, proxyState.happiness);
    proxyState.needsSince = Number.isFinite(Number(savedPet.needsSince)) ? Number(savedPet.needsSince) : Date.now();
    proxyState.lastInteractionAt = Number.isFinite(Number(savedPet.lastInteractionAt)) ? Number(savedPet.lastInteractionAt) : Date.now();
    proxyState.sleeping = savedPet.sleeping === true;
  } else {
    const oldPurrCount = Number.parseInt(window.localStorage.getItem('nikhil-proxy-purrs') || '0', 10);
    if (Number.isFinite(oldPurrCount)) proxyState.affection = boundedPetValue(oldPurrCount * 3, 0);
  }
} catch {
  // Proxy remains usable when storage is unavailable or contains invalid data.
}

function saveProxyState() {
  try { window.localStorage.setItem(proxyStorageKey, JSON.stringify(proxyState)); } catch { /* Storage can be disabled. */ }
}

function updateProxyNeeds(now = Date.now()) {
  const elapsed = Math.max(0, now - proxyState.needsSince);
  proxyState.hunger = boundedPetValue(proxyState.baseHunger + Math.floor(elapsed / 180000) * 3, 24);
  proxyState.happiness = boundedPetValue(proxyState.baseHappiness - Math.floor(elapsed / 900000) * 2, 72);
}

function resetProxyNeedClock() {
  proxyState.needsSince = Date.now();
  proxyState.baseHunger = proxyState.hunger;
  proxyState.baseHappiness = proxyState.happiness;
}

function resetProxyNeedClockAndSave() {
  resetProxyNeedClock();
  renderProxy();
  saveProxyState();
}

function setProxyMessage(message) {
  proxyMessage.textContent = message;
}

function renderProxy() {
  updateProxyNeeds();
  const hunger = document.querySelector('#proxyHunger');
  const happiness = document.querySelector('#proxyHappy');
  const bond = document.querySelector('#proxyBond');
  hunger.value = proxyState.hunger;
  happiness.value = proxyState.happiness;
  bond.value = proxyState.affection;
  document.querySelector('#proxyHungerValue').textContent = `${Math.round(proxyState.hunger)}%`;
  document.querySelector('#proxyHappyValue').textContent = `${Math.round(proxyState.happiness)}%`;
  document.querySelector('#proxyBondValue').textContent = `${Math.round(proxyState.affection)}%`;
  const mood = proxyState.sleeping ? 'asleep' : proxyState.hunger >= 70 ? 'snack radar on' : proxyState.happiness >= 80 ? 'very happy' : 'curious';
  document.querySelector('#proxyMood').textContent = mood;
  proxy.classList.toggle('is-sleeping', proxyState.sleeping);
  proxySleep.setAttribute('aria-pressed', String(proxyState.sleeping));
  proxySleep.innerHTML = `<span aria-hidden="true">${proxyState.sleeping ? '☀' : '☾'}</span> ${proxyState.sleeping ? 'Wake' : 'Sleep'}`;
}

function setProxyPanel(open, focusPanel = false) {
  proxyPanel.hidden = !open;
  proxyLauncher.setAttribute('aria-expanded', String(open));
  if (open) {
    updateProxyNeeds();
    renderProxy();
    if (focusPanel) document.querySelector('#proxyFeed').focus({ preventScroll: true });
  } else if (focusPanel) {
    proxyLauncher.focus({ preventScroll: true });
  }
}

function resetPetNeedClockAndSave() {
  resetProxyNeedClock();
  renderProxy();
  saveProxyState();
}

function setTemporaryPetMood(className, duration = 1200) {
  proxy.classList.add(className);
  const oldTimer = proxyTimeouts.get(className);
  if (oldTimer) window.clearTimeout(oldTimer);
  const timer = window.setTimeout(() => {
    proxy.classList.remove(className);
    proxyTimeouts.delete(className);
  }, duration);
  proxyTimeouts.set(className, timer);
}

function playProxySound(type) {
  if (!proxySoundEnabled) return;
  const AudioContextType = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextType) return;
  try {
    if (!proxyAudio) proxyAudio = new AudioContextType();
    if (proxyAudio.state === 'suspended') {
      const resumeResult = proxyAudio.resume();
      if (resumeResult && typeof resumeResult.catch === 'function') resumeResult.catch(() => { });
    }
    const oscillator = proxyAudio.createOscillator();
    const gain = proxyAudio.createGain();
    const now = proxyAudio.currentTime;
    const purr = type === 'purr' || type === 'sleep';
    oscillator.type = purr ? 'sawtooth' : type === 'play' ? 'sine' : 'triangle';
    oscillator.frequency.setValueAtTime(type === 'feed' ? 690 : purr ? 45 : 540, now);
    if (purr) oscillator.frequency.linearRampToValueAtTime(type === 'sleep' ? 42 : 50, now + .32);
    else {
      oscillator.frequency.linearRampToValueAtTime(type === 'feed' ? 850 : 760, now + .07);
      oscillator.frequency.exponentialRampToValueAtTime(type === 'feed' ? 410 : 320, now + .2);
    }
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(purr ? .018 : .055, now + .025);
    gain.gain.exponentialRampToValueAtTime(.0001, now + (purr ? .36 : .23));
    oscillator.connect(gain);
    gain.connect(proxyAudio.destination);
    oscillator.start(now);
    oscillator.stop(now + (purr ? .38 : .25));
  } catch {
    // Visual responses continue when Web Audio is unavailable or blocked.
  }
}

function wakeProxy() {
  const wasSleeping = proxyState.sleeping;
  proxyState.sleeping = false;
  proxyState.lastInteractionAt = Date.now();
  renderProxy();
  if (wasSleeping) {
    setProxyMessage('Stretch complete. I’m back on the case.');
    setTemporaryPetMood('is-stretching', 850);
  }
}

function petProxy(soundType = 'purr') {
  const now = Date.now();
  const returning = now - proxyState.lastInteractionAt > 120000;
  if (proxyState.sleeping) wakeProxy();
  updateProxyNeeds(now);
  proxyState.happiness = boundedPetValue(proxyState.happiness + 7, 72);
  proxyState.affection = boundedPetValue(proxyState.affection + 4, 0);
  proxyState.lastInteractionAt = now;
  resetProxyNeedClockAndSave();
  proxy.classList.remove('is-curious', 'is-surprised');
  proxy.classList.add('is-happy', 'is-petting');
  setTemporaryPetMood('is-petting', 900);
  setTemporaryPetMood('is-happy', 1400);
  if (returning) setTemporaryPetMood('is-excited', 1100);
  setProxyMessage(returning ? 'You’re back! I missed you.' : proxyState.affection >= 20 ? 'You again! Best human on the internet.' : 'Mrrrow. Nice scratches, human.');
  playProxySound(soundType);
}

function feedProxy() {
  wakeProxy();
  updateProxyNeeds();
  proxyState.hunger = boundedPetValue(proxyState.hunger - 34, 0);
  proxyState.happiness = boundedPetValue(proxyState.happiness + 15, 72);
  proxyState.affection = boundedPetValue(proxyState.affection + 1, 0);
  proxyState.lastInteractionAt = Date.now();
  resetProxyNeedClockAndSave();
  setTemporaryPetMood('is-feeding', 850);
  setTemporaryPetMood('is-eating', 1100);
  setTemporaryPetMood('is-happy', 1500);
  setProxyMessage('Yummy! Thank you!');
  playProxySound('feed');
}

function playWithProxy() {
  wakeProxy();
  updateProxyNeeds();
  proxyState.hunger = boundedPetValue(proxyState.hunger + 4, 24);
  proxyState.happiness = boundedPetValue(proxyState.happiness + 10, 72);
  proxyState.affection = boundedPetValue(proxyState.affection + 2, 0);
  proxyState.lastInteractionAt = Date.now();
  resetProxyNeedClockAndSave();
  setTemporaryPetMood('is-playing', 2700);
  setTemporaryPetMood('is-excited', 1100);
  setProxyMessage('Catch that little blue ball!');
  playProxySound('play');
}

document.querySelector('#proxyFeed').addEventListener('click', feedProxy);
document.querySelector('#proxyPetAction').addEventListener('click', petProxy);
document.querySelector('#proxyPlay').addEventListener('click', playWithProxy);
proxySleep.addEventListener('click', () => {
  if (proxyState.sleeping) {
    wakeProxy();
    playProxySound('play');
    return;
  }
  proxyState.sleeping = true;
  proxyState.lastInteractionAt = Date.now();
  renderProxy();
  saveProxyState();
  setProxyMessage('Power-saving mode. Tap Wake when you need a paw.');
  playProxySound('sleep');
});

proxyLauncher.addEventListener('click', (event) => {
  if (launcherDragged) {
    event.preventDefault();
    launcherDragged = false;
    return;
  }
  petProxy('meow');
  if (proxyPanel.hidden) setProxyPanel(true, true);
});
proxyLauncher.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  launcherPointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
  launcherDragged = false;
  try { proxyLauncher.setPointerCapture(event.pointerId); } catch { /* Pointer capture is optional. */ }
});
proxyLauncher.addEventListener('pointermove', (event) => {
  if (!launcherPointer || event.pointerId !== launcherPointer.id) return;
  const distance = Math.hypot(event.clientX - launcherPointer.x, event.clientY - launcherPointer.y);
  if (distance < 6) return;
  launcherDragged = true;
  if (Date.now() - dragPetAt > 500) {
    dragPetAt = Date.now();
    petProxy();
  }
});
function finishLauncherDrag(event) {
  if (!launcherPointer || event.pointerId !== launcherPointer.id) return;
  const dragged = launcherDragged;
  launcherPointer = null;
  if (dragged) {
    window.setTimeout(() => { launcherDragged = false; }, 100);
  }
}
proxyLauncher.addEventListener('pointerup', finishLauncherDrag);
proxyLauncher.addEventListener('pointercancel', finishLauncherDrag);

const proxyMinimize = document.querySelector('#proxyMinimize');
proxyMinimize.addEventListener('click', () => setProxyPanel(false, true));
proxyHide.addEventListener('click', () => {
  setProxyPanel(false);
  proxy.classList.add('is-hidden');
  proxyRestore.hidden = false;
  syncProxyTicker();
});
proxyRestore.addEventListener('click', () => {
  proxy.classList.remove('is-hidden');
  proxyRestore.hidden = true;
  renderProxy();
  setProxyMessage('You’re back! I missed you.');
  setTemporaryPetMood('is-excited', 1200);
  syncProxyTicker();
  proxyLauncher.focus({ preventScroll: true });
});
proxyLauncher.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !proxyPanel.hidden) setProxyPanel(false, true);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !proxyPanel.hidden) setProxyPanel(false, true);
});
document.addEventListener('click', (event) => {
  if (!proxyPanel.hidden && !proxy.contains(event.target)) setProxyPanel(false);
});
window.addEventListener('scroll', () => {
  if (!proxyPanel.hidden) setProxyPanel(false);
}, { passive: true });
window.addEventListener('resize', () => {
  if (!proxyPanel.hidden) setProxyPanel(false);
});

const proxySoundButton = document.querySelector('#proxySound');
proxySoundButton.addEventListener('click', () => {
  proxySoundEnabled = !proxySoundEnabled;
  proxySoundButton.setAttribute('aria-pressed', String(proxySoundEnabled));
  proxySoundButton.innerHTML = `<span aria-hidden="true">♫</span> Sound ${proxySoundEnabled ? 'on' : 'off'}`;
  setProxyMessage(proxySoundEnabled ? 'Sound is on. Only the buttons you press make a noise.' : 'Sound off. I’ll keep the reactions visual.');
});

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !motionPreference.matches) {
  window.addEventListener('pointermove', (event) => {
    if (proxyState.sleeping || proxy.classList.contains('is-hidden')) return;
    const x = Math.max(-2.5, Math.min(2.5, ((event.clientX / window.innerWidth) - .5) * 5));
    const y = Math.max(-1.5, Math.min(1.5, ((event.clientY / window.innerHeight) - .5) * 3));
    proxyCat.style.setProperty('--look-x', `${x}px`);
    proxyCat.style.setProperty('--look-y', `${y}px`);
  }, { passive: true });
}

function stopProxyTicker() {
  if (proxyTimer) window.clearInterval(proxyTimer);
  proxyTimer = 0;
}

function syncProxyTicker() {
  stopProxyTicker();
  if (document.hidden || proxy.classList.contains('is-hidden')) return;
  proxyTimer = window.setInterval(() => {
    updateProxyNeeds();
    renderProxy();
    if (!proxyPanel.hidden && !proxyState.sleeping && Date.now() - proxyState.lastInteractionAt > 45000) {
      setProxyMessage(proxyIdleMessages[proxyIdleMessageIndex % proxyIdleMessages.length]);
      proxyIdleMessageIndex += 1;
    }
    saveProxyState();
  }, 60000);
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    returnTime = Date.now();
    proxy.classList.add('is-paused');
    stopProxyTicker();
    return;
  }
  proxy.classList.remove('is-paused');
  updateProxyNeeds();
  renderProxy();
  if (returnTime && Date.now() - returnTime > 30000 && !proxy.classList.contains('is-hidden')) {
    setProxyMessage('You’re back! I missed you.');
    setTemporaryPetMood('is-excited', 1200);
  }
  saveProxyState();
  syncProxyTicker();
});

renderProxy();
syncProxyTicker();
