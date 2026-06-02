// // =========================
// // NOCTURNE CORE DATA
// // =========================

// const moods = [
//   { name: "Serene", emoji: "🌙" },
//   { name: "Melancholy", emoji: "🖤" },
//   { name: "Inspired", emoji: "✨" },
//   { name: "Overwhelmed", emoji: "🌊" },
//   { name: "Grateful", emoji: "🙏" },
//   { name: "Restless", emoji: "⚡" },
//   { name: "Hopeful", emoji: "🌅" },
//   { name: "Nostalgic", emoji: "🍂" },
//   { name: "Reflective", emoji: "📖" },
//   { name: "Lonely", emoji: "🌧️" },
//   { name: "Determined", emoji: "🔥" },
//   { name: "Content", emoji: "☕" }
// ];

// const negativeMoods = [
//   "Overwhelmed",
//   "Melancholy",
//   "Lonely",
//   "Restless"
// ];

// const prompts = [
//   "What is one thing you are grateful for today?",
//   "What truth are you avoiding?",
//   "What gave you energy today?",
//   "What deserves forgiveness?",
//   "If today was a chapter, what would its title be?",
//   "What is quietly growing in your life right now?",
//   "What fear has too much power over you?",
//   "What would your future self thank you for?"
// ];

// const shadowPrompts = [
//   "Which habit is trying to protect you?",
//   "What truth are you afraid to face?",
//   "What part of yourself do you hide most often?",
//   "When did you last betray your own values?",
//   "What wound still asks to be heard?",
//   "What do you judge in others that exists in yourself?",
//   "What emotion are you refusing to feel?"
// ];

// const whispers = {
//   Serene: [
//     "Still waters run deepest.",
//     "Peace is not the absence of chaos but mastery within it."
//   ],
//   Inspired: [
//     "The soul expands where curiosity survives.",
//     "Creation begins where certainty ends."
//   ],
//   Grateful: [
//     "What you appreciate appreciates.",
//     "Abundance begins with noticing."
//   ],
//   Melancholy: [
//     "Even the moon must disappear before returning.",
//     "This feeling is a visitor, not your identity."
//   ],
//   Overwhelmed: [
//     "You do not have to carry tomorrow today.",
//     "Focus only on the next small step."
//   ],
//   Restless: [
//     "Stillness is a skill, not a gift.",
//     "A wandering mind can always return home."
//   ],
//   default: [
//     "The night remembers every star.",
//     "What is written becomes lighter to carry."
//   ]
// };

// // =========================
// // GLOBAL STATE
// // =========================

// let selectedMood = null;
// let entries = JSON.parse(localStorage.getItem("nocturneEntries")) || [];

// // =========================
// // ELEMENTS
// // =========================

// const moodGrid = document.getElementById("moodGrid");
// const saveBtn = document.getElementById("saveBtn");
// const diaryText = document.getElementById("diaryText");
// const archivesGrid = document.getElementById("archivesGrid");
// const promptText = document.getElementById("promptText");
// const newPromptBtn = document.getElementById("newPromptBtn");
// const reframingSection = document.getElementById("reframingSection");

// // =========================
// // DATE
// // =========================

// document.getElementById("currentDate").textContent =
// new Date().toLocaleDateString("en-US", {
//   weekday: "long",
//   month: "long",
//   day: "numeric",
//   year: "numeric"
// });

// // =========================
// // PROMPTS
// // =========================

// function randomPrompt() {
//   promptText.textContent =
//     prompts[Math.floor(Math.random() * prompts.length)];
// }

// randomPrompt();

// newPromptBtn.addEventListener("click", randomPrompt);

// // =========================
// // MOODS
// // =========================

// moods.forEach(mood => {

//   const btn = document.createElement("button");

//   btn.className = "mood-btn";

//   btn.innerHTML =
//     `${mood.emoji} ${mood.name}`;

//   btn.addEventListener("click", () => {

//     document
//       .querySelectorAll(".mood-btn")
//       .forEach(b => b.classList.remove("selected"));

//     btn.classList.add("selected");

//     selectedMood = mood.name;

//     if (negativeMoods.includes(mood.name)) {
//       reframingSection.classList.remove("hidden");
//       loadEchoes();
//     } else {
//       reframingSection.classList.add("hidden");
//     }
//   });

//   moodGrid.appendChild(btn);
// });

// // =========================
// // SAVE ENTRY
// // =========================

// saveBtn.addEventListener("click", () => {

//   const text = diaryText.value.trim();

//   if (!text || !selectedMood) {
//     alert("Please write something and choose a mood.");
//     return;
//   }

//   const entry = {
//     id: Date.now(),
//     text,
//     mood: selectedMood,
//     date: new Date().toLocaleString()
//   };

//   entries.unshift(entry);

//   localStorage.setItem(
//     "nocturneEntries",
//     JSON.stringify(entries)
//   );

//   diaryText.value = "";

//   renderArchives();

//   updateCanvasSelect();

//   showWhisper(selectedMood);
// });

// // =========================
// // MIDNIGHT WHISPER
// // =========================

// function showWhisper(mood) {

//   const overlay =
//     document.getElementById("midnightWhisper");

//   const text =
//     document.getElementById("whisperText");

//   const collection =
//     whispers[mood] || whispers.default;

//   text.textContent =
//     collection[Math.floor(Math.random() * collection.length)];

//   overlay.classList.remove("hidden");
// }

// document
// .getElementById("whisperClose")
// .addEventListener("click", () => {
//   document
//     .getElementById("midnightWhisper")
//     .classList.add("hidden");
// });

// // =========================
// // ARCHIVES
// // =========================

// function renderArchives(search = "") {

//   archivesGrid.innerHTML = "";

//   const filtered = entries.filter(e =>
//     e.text.toLowerCase().includes(search.toLowerCase())
//   );

//   if (!filtered.length) {

//     archivesGrid.innerHTML =
//       `<p class="no-entries">No matching entries.</p>`;

//     return;
//   }

//   filtered.forEach(entry => {

//     const card = document.createElement("div");

//     card.className = "archive-card";

//     card.innerHTML = `
//       <div class="archive-card-mood">${entry.mood}</div>
//       <div class="archive-card-text">
//         ${entry.text.slice(0,120)}
//       </div>
//       <div class="archive-card-date">${entry.date}</div>
//     `;

//     card.addEventListener("click", () => {
//       openModal(entry);
//     });

//     archivesGrid.appendChild(card);
//   });
// }

// renderArchives();

// // =========================
// // SEARCH
// // =========================

// document
// .getElementById("searchInput")
// .addEventListener("input", e => {
//   renderArchives(e.target.value);
// });

// // =========================
// // MODAL
// // =========================

// function openModal(entry) {

//   document
//     .getElementById("entryModal")
//     .classList.remove("hidden");

//   document.getElementById("modalMood").textContent =
//     entry.mood;

//   document.getElementById("modalDate").textContent =
//     entry.date;

//   document.getElementById("modalText").textContent =
//     entry.text;

//   document.getElementById("modalDelete").onclick = () => {

//     entries =
//       entries.filter(e => e.id !== entry.id);

//     localStorage.setItem(
//       "nocturneEntries",
//       JSON.stringify(entries)
//     );

//     renderArchives();

//     document
//       .getElementById("entryModal")
//       .classList.add("hidden");
//   };
// }

// document
// .getElementById("modalClose")
// .addEventListener("click", () => {

//   document
//     .getElementById("entryModal")
//     .classList.add("hidden");
// });

// // =========================
// // ECHOES OF THE PAST
// // =========================

// function loadEchoes() {

//   const container =
//     document.getElementById("echoesContent");

//   const positive = entries.filter(e =>
//     ["Grateful","Inspired","Serene","Content"]
//     .includes(e.mood)
//   );

//   if (!positive.length) return;

//   const random =
//     positive[Math.floor(Math.random()*positive.length)];

//   container.innerHTML = `
//     <div class="echo-card">
//       <div class="echo-mood">${random.mood}</div>
//       <div class="echo-text">${random.text.slice(0,150)}</div>
//       <div class="echo-date">${random.date}</div>
//     </div>
//   `;
// }

// // =========================
// // SHADOW WORK
// // =========================

// function randomShadow() {

//   document.getElementById("shadowPromptCard")
//   .textContent =
//     shadowPrompts[
//       Math.floor(Math.random()*shadowPrompts.length)
//     ];
// }

// document
// .getElementById("shadowWorkBtn")
// .addEventListener("click", () => {

//   document
//     .getElementById("shadowPanel")
//     .classList.remove("hidden");

//   randomShadow();
// });

// document
// .getElementById("newShadowBtn")
// .addEventListener("click", randomShadow);

// // =========================
// // TABS
// // =========================

// document
// .querySelectorAll("[data-tab]")
// .forEach(btn => {

//   btn.addEventListener("click", () => {

//     const tab = btn.dataset.tab;

//     document
//       .querySelectorAll(".tab-panel")
//       .forEach(p =>
//         p.classList.remove("active")
//       );

//     document
//       .querySelectorAll(".nav-icon,.mobile-nav-btn")
//       .forEach(b =>
//         b.classList.remove("active")
//       );

//     document
//       .getElementById(`tab-${tab}`)
//       .classList.add("active");

//     document
//       .querySelectorAll(`[data-tab="${tab}"]`)
//       .forEach(x =>
//         x.classList.add("active")
//       );
//   });
// });

// // =========================
// // EXPORT
// // =========================

// document
// .getElementById("exportData")
// .addEventListener("click", () => {

//   const blob = new Blob(
//     [JSON.stringify(entries, null, 2)],
//     { type: "application/json" }
//   );

//   const a = document.createElement("a");

//   a.href = URL.createObjectURL(blob);

//   a.download = "nocturne-backup.json";

//   a.click();
// });

// // =========================
// // IMPORT
// // =========================

// document
// .getElementById("importFile")
// .addEventListener("change", e => {

//   const file = e.target.files[0];

//   if (!file) return;

//   const reader = new FileReader();

//   reader.onload = () => {

//     entries = JSON.parse(reader.result);

//     localStorage.setItem(
//       "nocturneEntries",
//       JSON.stringify(entries)
//     );

//     renderArchives();
//     updateCanvasSelect();
//   };

//   reader.readAsText(file);
// });

// // =========================
// // CLEAR DATA
// // =========================

// document
// .getElementById("clearData")
// .addEventListener("click", () => {

//   if (!confirm("Delete all entries?")) return;

//   localStorage.removeItem("nocturneEntries");

//   entries = [];

//   renderArchives();
// });

// // =========================
// // VELVET BREATH
// // =========================

// window.addEventListener("load", () => {

//   const overlay =
//     document.getElementById("velvetBreath");

//   overlay.classList.remove("hidden");

//   setTimeout(() => {
//     overlay.classList.add("hidden");
//   }, 60000);
// });

// document
// .getElementById("skipBreath")
// .addEventListener("click", () => {

//   document
//     .getElementById("velvetBreath")
//     .classList.add("hidden");
// });

// // =========================
// // BURN MODE
// // =========================

// const burnMode =
// document.getElementById("burnMode");

// const releaseBtn =
// document.getElementById("releaseBtn");

// const modeHint =
// document.getElementById("modeHint");

// burnMode.addEventListener("change", () => {

//   if (burnMode.checked) {

//     releaseBtn.classList.remove("hidden");
//     saveBtn.classList.add("hidden");

//     modeHint.textContent =
//       "Nothing will be saved";
//   } else {

//     releaseBtn.classList.add("hidden");
//     saveBtn.classList.remove("hidden");

//     modeHint.textContent =
//       "Entries will be saved to your sanctuary";
//   }
// });

// releaseBtn.addEventListener("click", () => {

//   diaryText.value = "";

//   const overlay =
//     document.getElementById("burnOverlay");

//   overlay.classList.remove("hidden");

//   setTimeout(() => {
//     overlay.classList.add("hidden");
//   }, 3000);
// });

// // =========================
// // CANVAS
// // =========================

// function updateCanvasSelect() {

//   const select =
//     document.getElementById("selectEntry");

//   select.innerHTML =
//     `<option value="">Select an entry...</option>`;

//   entries.forEach(entry => {

//     const option =
//       document.createElement("option");

//     option.value = entry.id;

//     option.textContent =
//       `${entry.mood} - ${entry.date}`;

//     select.appendChild(option);
//   });
// }

// updateCanvasSelect();

// document
// .getElementById("selectEntry")
// .addEventListener("change", e => {

//   const entry =
//     entries.find(x =>
//       x.id == e.target.value
//     );

//   if (!entry) return;

//   document.getElementById("exportQuote").textContent =
//     entry.text;

//   document.getElementById("exportMood").textContent =
//     entry.mood;

//   document.getElementById("exportDate").textContent =
//     entry.date;
// });

// // =========================
// // DICHOTOMY
// // =========================

// document
// .getElementById("analyzeBtn")
// .addEventListener("click", () => {

//   document
//     .getElementById("dichotomyGrid")
//     .classList.remove("hidden");
// });









// ============================================================
//  NOCTURNE — app.js  (Complete)
// ============================================================

// ── DATA ────────────────────────────────────────────────────
const MOODS = [
  { id:'serene',      label:'Serene',      emoji:'🌿', color:'#2d6a4f', glow:'rgba(45,106,79,0.3)',   positive:true  },
  { id:'grateful',    label:'Grateful',    emoji:'✨', color:'#b5862a', glow:'rgba(181,134,42,0.3)',  positive:true  },
  { id:'inspired',    label:'Inspired',    emoji:'🔥', color:'#cc3300', glow:'rgba(204,51,0,0.3)',    positive:true  },
  { id:'hopeful',     label:'Hopeful',     emoji:'🌅', color:'#4a7fa5', glow:'rgba(74,127,165,0.3)', positive:true  },
  { id:'content',     label:'Content',     emoji:'☁️', color:'#6a6a7a', glow:'rgba(106,106,122,0.3)',positive:true  },
  { id:'nostalgic',   label:'Nostalgic',   emoji:'🕰️',color:'#7a5c3a', glow:'rgba(122,92,58,0.3)',  positive:true  },
  { id:'melancholy',  label:'Melancholy',  emoji:'🌧️',color:'#4a0d5c', glow:'rgba(74,13,92,0.3)',   positive:false },
  { id:'overwhelmed', label:'Overwhelmed', emoji:'🌪️',color:'#8b0000', glow:'rgba(139,0,0,0.3)',    positive:false },
  { id:'restless',    label:'Restless',    emoji:'⚡', color:'#5c4a00', glow:'rgba(92,74,0,0.3)',    positive:false },
  { id:'anxious',     label:'Anxious',     emoji:'🌑', color:'#1a1a3a', glow:'rgba(26,26,58,0.3)',   positive:false },
  { id:'grief',       label:'Grief',       emoji:'🖤', color:'#2a2a2a', glow:'rgba(42,42,42,0.4)',   positive:false },
  { id:'numb',        label:'Numb',        emoji:'🩶', color:'#3a3a3a', glow:'rgba(58,58,58,0.3)',   positive:false },
];

const REFLECTION_PROMPTS = [
  "What is one thing that deserves your gratitude today?",
  "Where did you feel most like yourself this week?",
  "What truth are you avoiding looking at right now?",
  "If your feelings were weather, what would the forecast be?",
  "What would you say to someone who felt exactly as you do?",
  "What is quietly asking for your attention?",
  "Which relationship is teaching you the most right now?",
  "What does your body know that your mind refuses to accept?",
  "Where are you spending energy that no longer serves you?",
  "What would you do differently if no one were watching?",
  "What are you holding onto that you could gently release?",
  "What did solitude reveal to you today?",
  "Which version of yourself showed up today?",
  "What boundary did you honour — or fail to honour — today?",
];

const SHADOW_PROMPTS = [
  "Which habit of mine might secretly be protecting me from something I fear?",
  "Did I resist something today? What was I actually afraid of beneath the surface?",
  "What truth about my life am I not yet ready to fully face?",
  "When I criticise others most harshly, what am I refusing to see in myself?",
  "What does my anger today tell me about my unmet needs?",
  "If my deepest wound had a voice, what would it say right now?",
  "Whose approval am I still unconsciously seeking, and why does it matter?",
  "What would I dare to want if I knew no one could judge me?",
  "Where in my life am I playing small because greatness frightens me?",
  "What feeling have I been numbing — and what would happen if I let myself feel it?",
];

const STOIC_WHISPERS = {
  positive: [
    "\"You have power over your mind — not outside events. Realise this, and you will find strength.\" — Marcus Aurelius",
    "\"The secret of happiness: find something more important than you are and dedicate your life to it.\" — Marcus Aurelius",
    "\"He who is brave is free.\" — Seneca",
    "\"Waste no more time arguing about what a good man should be. Be one.\" — Marcus Aurelius",
    "\"It is not the man who has too little, but the man who craves more, that is poor.\" — Seneca",
  ],
  negative: [
    "\"This too shall pass. Every storm runs out of rain.\"",
    "\"You have survived every hard day until now. That is your evidence.\"",
    "\"The impediment to action advances action. What stands in the way becomes the way.\" — Marcus Aurelius",
    "\"Do not indulge in expectations. Do not grieve over the past. The present moment is all you truly have.\" — Marcus Aurelius",
    "\"Even in the darkest night, a single candle refuses to be nothing.\"",
    "\"Begin at once to live, and count each separate day as a separate life.\" — Seneca",
    "\"The first rule is to keep an untroubled spirit. The second is to look things in the face and know them for what they are.\" — Marcus Aurelius",
  ],
};

// ── STATE ───────────────────────────────────────────────────
let selectedMood = null;
let breathPhase   = 'inhale';
let breathTimer   = null;
let breathCount   = 0;
let currentPromptIndex = 0;
let currentShadowIndex = 0;
let openEntryId   = null;

// ── LOCAL STORAGE HELPERS ───────────────────────────────────
function getEntries() {
  try { return JSON.parse(localStorage.getItem('nocturne_entries') || '[]'); }
  catch { return []; }
}
function saveEntries(entries) {
  localStorage.setItem('nocturne_entries', JSON.stringify(entries));
}
function addEntry(entry) {
  const entries = getEntries();
  entries.unshift(entry);
  saveEntries(entries);
}
function deleteEntry(id) {
  saveEntries(getEntries().filter(e => e.id !== id));
}

// ── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  setDate();
  buildMoodGrid();
  loadPrompt();
  loadShadowPrompt();
  setupNavigation();
  setupSanctuaryActions();
  setupArchives();
  setupCanvas();
  setupDichotomy();
  setupSettings();
  setupModal();
  setupMoodStats(); // stats tab setup
});

// ── DATE ─────────────────────────────────────────────────────
function setDate() {
  const el = document.getElementById('currentDate');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
}

// ── MOOD GRID ─────────────────────────────────────────────────
function buildMoodGrid() {
  const grid = document.getElementById('moodGrid');
  if (!grid) return;
  grid.innerHTML = '';
  MOODS.forEach(m => {
    const btn = document.createElement('button');
    btn.className = 'mood-btn';
    btn.dataset.id = m.id;
    btn.innerHTML = `<span>${m.emoji}</span> ${m.label}`;
    btn.addEventListener('click', () => selectMood(m.id));
    grid.appendChild(btn);
  });
}

function selectMood(id) {
  selectedMood = id;
  document.querySelectorAll('.mood-btn').forEach(b => {
    b.classList.toggle('selected', b.dataset.id === id);
  });
  const mood = MOODS.find(m => m.id === id);
  if (mood && !mood.positive) {
    document.getElementById('reframingSection').classList.remove('hidden');
    showEchoes();
  } else {
    document.getElementById('reframingSection').classList.add('hidden');
  }
}

// ── PROMPTS ──────────────────────────────────────────────────
function loadPrompt() {
  const el = document.getElementById('promptText');
  if (!el) return;
  el.textContent = REFLECTION_PROMPTS[currentPromptIndex];
}
function loadShadowPrompt() {
  const el = document.getElementById('shadowPromptCard');
  if (!el) return;
  el.textContent = SHADOW_PROMPTS[currentShadowIndex];
}
document.addEventListener('click', e => {
  if (e.target.id === 'newPromptBtn') {
    currentPromptIndex = (currentPromptIndex + 1) % REFLECTION_PROMPTS.length;
    loadPrompt();
  }
  if (e.target.id === 'newShadowBtn') {
    currentShadowIndex = (currentShadowIndex + 1) % SHADOW_PROMPTS.length;
    loadShadowPrompt();
  }
});

// ── NAVIGATION ───────────────────────────────────────────────
function setupNavigation() {
  const allNavBtns = document.querySelectorAll('[data-tab]');
  allNavBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      switchTab(tab);
    });
  });
}

function switchTab(tab) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('[data-tab]').forEach(b => b.classList.remove('active'));
  const panel = document.getElementById('tab-' + tab);
  if (panel) panel.classList.add('active');
  document.querySelectorAll(`[data-tab="${tab}"]`).forEach(b => b.classList.add('active'));

  if (tab === 'archives') renderArchives();
  if (tab === 'canvas')   renderCanvasSelect();
  if (tab === 'stats')    renderStats();
}

// ── SANCTUARY ACTIONS ────────────────────────────────────────
function setupSanctuaryActions() {
  // Burn mode toggle
  const burnToggle = document.getElementById('burnMode');
  const releaseBtn = document.getElementById('releaseBtn');
  const saveBtn    = document.getElementById('saveBtn');
  const modeHint   = document.getElementById('modeHint');

  burnToggle.addEventListener('change', () => {
    const on = burnToggle.checked;
    releaseBtn.classList.toggle('hidden', !on);
    saveBtn.classList.toggle('hidden', on);
    modeHint.textContent = on
      ? '⚠ Nothing will be saved — only released'
      : 'Entries will be saved to your sanctuary';
  });

  // Velvet Breath — open when focusing textarea
  const textarea = document.getElementById('diaryText');
  let breathShown = false;
  textarea.addEventListener('focus', () => {
    if (!breathShown) { breathShown = true; startVelvetBreath(); }
  });

  // Skip breath
  document.getElementById('skipBreath').addEventListener('click', closeVelvetBreath);

  // Save
  saveBtn.addEventListener('click', saveEntry);

  // Release (Burn)
  releaseBtn.addEventListener('click', burnEntry);

  // Shadow Work toggle
  document.getElementById('shadowWorkBtn').addEventListener('click', () => {
    const sp = document.getElementById('shadowPanel');
    const es = document.getElementById('echoesSection');
    const isHidden = sp.classList.contains('hidden');
    sp.classList.toggle('hidden', !isHidden);
    es.classList.toggle('hidden', isHidden);
    loadShadowPrompt();
  });

  // Whisper close
  document.getElementById('whisperClose').addEventListener('click', () => {
    document.getElementById('midnightWhisper').classList.add('hidden');
  });
}

function saveEntry() {
  const text = document.getElementById('diaryText').value.trim();
  if (!text) return shake(document.getElementById('diaryText'));

  const entry = {
    id:    Date.now().toString(),
    text,
    mood:  selectedMood,
    date:  new Date().toISOString(),
  };
  addEntry(entry);
  document.getElementById('diaryText').value = '';
  selectedMood = null;
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
  document.getElementById('reframingSection').classList.add('hidden');

  showMidnightWhisper(entry.mood);
}

function burnEntry() {
  const text = document.getElementById('diaryText').value.trim();
  if (!text) return shake(document.getElementById('diaryText'));
  document.getElementById('diaryText').value = '';
  selectedMood = null;
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
  startBurnAnimation();
}

function shake(el) {
  el.style.animation = 'none';
  el.offsetHeight;
  el.style.animation = 'shake 0.4s ease-out';
  setTimeout(() => el.style.animation = '', 400);
}

// ── VELVET BREATH (Box Breathing) ───────────────────────────
// Box breathing: Inhale 4s → Hold 4s → Exhale 4s → Hold 4s
const BOX_PHASES = [
  { label: 'Inhale',  duration: 4000, scale: 1.4, opacity: 1   },
  { label: 'Hold',    duration: 4000, scale: 1.4, opacity: 0.85 },
  { label: 'Exhale',  duration: 4000, scale: 0.6, opacity: 0.4  },
  { label: 'Hold',    duration: 4000, scale: 0.6, opacity: 0.55 },
];
let boxPhaseIndex = 0;
let boxCycleCount = 0;

// function startVelvetBreath() {
//   document.getElementById('velvetBreath').classList.remove('hidden');
//   boxPhaseIndex = 0;
//   boxCycleCount = 0;
//   runBoxBreath();
// }

// function runBoxBreath() {
//   const phase = BOX_PHASES[boxPhaseIndex];
//   const orb   = document.getElementById('breathOrb');
//   const label = document.getElementById('breathLabel');

//   label.textContent = phase.label;

//   // Animate the orb with CSS transition instead of CSS animation
//   orb.style.transition = `transform ${phase.duration}ms ease-in-out, opacity ${phase.duration}ms ease-in-out, box-shadow ${phase.duration}ms ease-in-out`;
//   orb.style.transform  = `scale(${phase.scale})`;
//   orb.style.opacity    = phase.opacity;

//   if (phase.scale === 1.4) {
//     orb.style.boxShadow = '0 0 60px rgba(179,0,0,0.5), 0 0 120px rgba(179,0,0,0.2)';
//   } else {
//     orb.style.boxShadow = '0 0 20px rgba(179,0,0,0.2)';
//   }

//   breathTimer = setTimeout(() => {
//     boxPhaseIndex = (boxPhaseIndex + 1) % BOX_PHASES.length;
//     if (boxPhaseIndex === 0) boxCycleCount++;
//     // Auto-close after 3 full cycles (~48s), or keep running until skipped
//     if (boxCycleCount >= 3) {
//       closeVelvetBreath();
//     } else {
//       runBoxBreath();
//     }
//   }, phase.duration);
// }

function startVelvetBreath() {
  const orb = document.getElementById('breathOrb');
  
  // ၁။ စစချင်း ပွင့်လာတဲ့အချိန်မှာ အလုံးကို အသေးဆုံးအနေအထားဖြစ်အောင် အတင်းသတ်မှတ်လိုက်တယ်
  orb.style.transition = 'none'; // transition ကို ခဏပိတ်တယ်
  orb.style.transform = 'scale(0.6)';
  orb.style.opacity = '0.4';
  orb.style.boxShadow = '0 0 20px rgba(179,0,0,0.2)';

  // ၂။ Overlay ကို မျက်နှာပြင်ပေါ် ပြသလိုက်တယ်
  document.getElementById('velvetBreath').classList.remove('hidden');
  
  boxPhaseIndex = 0;
  boxCycleCount = 0;

  // ၃။ Browser က အသေးဆုံးအနေအထားကို သိရှိသွားအောင် စက္ကန့်အနည်းငယ် (50ms) စောင့်ပြီးမှ Animation စတင်စေတယ်
  setTimeout(() => {
    runBoxBreath();
  }, 50);
}

function runBoxBreath() {
  const phase = BOX_PHASES[boxPhaseIndex];
  const orb   = document.getElementById('breathOrb');
  const label = document.getElementById('breathLabel');

  label.textContent = phase.label;

  // Animate the orb with CSS transition
  orb.style.transition = `transform ${phase.duration}ms ease-in-out, opacity ${phase.duration}ms ease-in-out, box-shadow ${phase.duration}ms ease-in-out`;
  orb.style.transform  = `scale(${phase.scale})`;
  orb.style.opacity    = phase.opacity;

  if (phase.scale === 1.4) {
    orb.style.boxShadow = '0 0 60px rgba(179,0,0,0.5), 0 0 120px rgba(179,0,0,0.2)';
  } else {
    orb.style.boxShadow = '0 0 20px rgba(179,0,0,0.2)';
  }

  // ရှိပြီးသား breathTimer ကို သန့်စင်ပေးပြီးမှ သုံးစွဲခြင်း (Overlap မဖြစ်စေရန်)
  if (typeof breathTimer !== 'undefined') clearTimeout(breathTimer);

  breathTimer = setTimeout(() => {
    boxPhaseIndex = (boxPhaseIndex + 1) % BOX_PHASES.length;
    if (boxPhaseIndex === 0) boxCycleCount++;
    
    if (boxCycleCount >= 3) {
      closeVelvetBreath();
    } else {
      runBoxBreath();
    }
  }, phase.duration);
}

function closeVelvetBreath() {
  clearTimeout(breathTimer);
  document.getElementById('velvetBreath').classList.add('hidden');
  const orb = document.getElementById('breathOrb');
  orb.style.transition = '';
  orb.style.transform  = '';
  orb.style.opacity    = '';
  orb.style.boxShadow  = '';
}

// ── BURN ANIMATION (Real Particle System) ───────────────────
function startBurnAnimation() {
  const overlay = document.getElementById('burnOverlay');
  const canvas  = document.getElementById('burnCanvas');
  overlay.classList.remove('hidden');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');

  const particles = [];
  const PARTICLE_COUNT = 300;

  // Spawn particles from center
  const cx = canvas.width  / 2;
  const cy = canvas.height / 2;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const angle   = Math.random() * Math.PI * 2;
    const speed   = 0.5 + Math.random() * 3;
    const size    = 1 + Math.random() * 4;
    const life    = 0.6 + Math.random() * 0.4;
    const drift   = (Math.random() - 0.5) * 0.5;
    particles.push({
      x: cx + (Math.random() - 0.5) * 200,
      y: cy + (Math.random() - 0.5) * 80,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      size,
      life,
      maxLife: life,
      drift,
      hue: 0 + Math.random() * 30,   // red→orange
    });
  }

  // Ash particles
  for (let i = 0; i < 80; i++) {
    particles.push({
      x: cx + (Math.random() - 0.5) * 300,
      y: cy + (Math.random() - 0.5) * 100,
      vx: (Math.random() - 0.5) * 1.5,
      vy: -0.3 - Math.random() * 1,
      size: 0.5 + Math.random() * 1.5,
      life: 0.8 + Math.random() * 0.6,
      maxLife: 1.4,
      drift: (Math.random() - 0.5) * 0.8,
      ash: true,
    });
  }

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    particles.forEach(p => {
      if (p.life <= 0) return;
      alive = true;
      p.life -= 0.012;
      p.x   += p.vx + Math.sin(frame * 0.05 + p.drift) * 0.4;
      p.y   += p.vy;
      p.vy  *= 0.99;

      const alpha = Math.max(0, p.life / p.maxLife);

      if (p.ash) {
        ctx.globalAlpha = alpha * 0.6;
        ctx.fillStyle   = `hsl(0, 0%, ${30 + Math.random() * 30}%)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Glow
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
        grad.addColorStop(0, `hsla(${p.hue}, 100%, 70%, ${alpha})`);
        grad.addColorStop(0.4, `hsla(${p.hue + 15}, 90%, 50%, ${alpha * 0.6})`);
        grad.addColorStop(1, `hsla(${p.hue + 30}, 80%, 30%, 0)`);
        ctx.globalAlpha = 1;
        ctx.fillStyle   = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    frame++;
    if (alive && frame < 300) {
      requestAnimationFrame(animate);
    } else {
      setTimeout(() => {
        overlay.classList.add('hidden');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }, 600);
    }
  }
  animate();
}

// ── MIDNIGHT WHISPER ─────────────────────────────────────────
function showMidnightWhisper(moodId) {
  const mood = MOODS.find(m => m.id === moodId);
  const pool = (mood && !mood.positive) ? STOIC_WHISPERS.negative : STOIC_WHISPERS.positive;
  const quote = pool[Math.floor(Math.random() * pool.length)];
  document.getElementById('whisperText').textContent = quote;
  document.getElementById('midnightWhisper').classList.remove('hidden');
}

// ── ECHOES OF THE PAST ───────────────────────────────────────
function showEchoes() {
  const entries = getEntries();
  const goodOnes = entries.filter(e => {
    const m = MOODS.find(x => x.id === e.mood);
    return m && m.positive;
  });
  const container = document.getElementById('echoesContent');
  if (!goodOnes.length) {
    container.innerHTML = '<p class="no-echoes">Your echoes will appear here when you\'ve written on brighter days.</p>';
    return;
  }
  const sample = goodOnes.slice(0, 3);
  container.innerHTML = sample.map(e => {
    const m = MOODS.find(x => x.id === e.mood);
    const d = new Date(e.date).toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' });
    const preview = e.text.length > 120 ? e.text.slice(0, 120) + '…' : e.text;
    return `
      <div class="echo-card">
        <div class="echo-mood">${m ? m.emoji + ' ' + m.label : '—'}</div>
        <p class="echo-text">"${preview}"</p>
        <p class="echo-date">${d}</p>
      </div>`;
  }).join('');
}

// ── ARCHIVES ─────────────────────────────────────────────────
function setupArchives() {
  document.getElementById('searchInput').addEventListener('input', renderArchives);
}

function renderArchives(filterMood, filterDate) {
  const query = document.getElementById('searchInput')?.value.toLowerCase() || '';
  const moodFilter  = filterMood  || document.getElementById('archiveMoodFilter')?.value  || '';
  const dateFilter  = filterDate  || document.getElementById('archiveDateFilter')?.value  || '';
  let entries = getEntries();

  if (query)      entries = entries.filter(e => e.text.toLowerCase().includes(query));
  if (moodFilter) entries = entries.filter(e => e.mood === moodFilter);
  if (dateFilter) {
    const fd = new Date(dateFilter);
    entries = entries.filter(e => {
      const ed = new Date(e.date);
      return ed.getFullYear() === fd.getFullYear() &&
             ed.getMonth()    === fd.getMonth()    &&
             ed.getDate()     === fd.getDate();
    });
  }

  const grid = document.getElementById('archivesGrid');
  if (!entries.length) {
    grid.innerHTML = '<p class="no-entries">No entries match your search.</p>';
    return;
  }
  grid.innerHTML = entries.map(e => {
    const m = MOODS.find(x => x.id === e.mood);
    const d = new Date(e.date).toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric', year:'numeric' });
    const preview = e.text.length > 140 ? e.text.slice(0, 140) + '…' : e.text;
    const moodColor = m ? m.color : '#666';
    return `
      <div class="archive-card" data-id="${e.id}" style="--mood-color:${moodColor}">
        <div class="archive-card-mood" style="color:${moodColor}">${m ? m.emoji + ' ' + m.label : '—'}</div>
        <p class="archive-card-text">${preview}</p>
        <p class="archive-card-date">${d}</p>
      </div>`;
  }).join('');

  grid.querySelectorAll('.archive-card').forEach(card => {
    card.addEventListener('click', () => openEntryModal(card.dataset.id));
  });
}

// ── MODAL ────────────────────────────────────────────────────
function setupModal() {
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('entryModal').addEventListener('click', e => {
    if (e.target === document.getElementById('entryModal')) closeModal();
  });
  document.getElementById('modalDelete').addEventListener('click', () => {
    if (!openEntryId) return;
    if (confirm('Delete this entry permanently?')) {
      deleteEntry(openEntryId);
      closeModal();
      renderArchives();
      renderCanvasSelect();
    }
  });
}

function openEntryModal(id) {
  const entry = getEntries().find(e => e.id === id);
  if (!entry) return;
  openEntryId = id;
  const m = MOODS.find(x => x.id === entry.mood);
  document.getElementById('modalMood').textContent = m ? m.emoji + ' ' + m.label : '—';
  document.getElementById('modalDate').textContent = new Date(entry.date).toLocaleString('en-US', { dateStyle:'long', timeStyle:'short' });
  document.getElementById('modalText').textContent = entry.text;
  document.getElementById('entryModal').classList.remove('hidden');
}
function closeModal() {
  document.getElementById('entryModal').classList.add('hidden');
  openEntryId = null;
}

// ── CANVAS ───────────────────────────────────────────────────
function setupCanvas() {
  document.getElementById('selectEntry').addEventListener('change', e => {
    const id = e.target.value;
    if (!id) return;
    const entry = getEntries().find(x => x.id === id);
    if (!entry) return;
    const m = MOODS.find(x => x.id === entry.mood);
    const d = new Date(entry.date).toLocaleDateString('en-US', { month:'long', day:'numeric', year:'numeric' });
    document.getElementById('exportQuote').textContent = entry.text.length > 200 ? entry.text.slice(0, 200) + '…' : entry.text;
    document.getElementById('exportMood').textContent  = m ? m.emoji + ' ' + m.label : '—';
    document.getElementById('exportDate').textContent  = d;
  });

  document.getElementById('downloadCard').addEventListener('click', downloadCanvasCard);
}

function renderCanvasSelect() {
  const sel     = document.getElementById('selectEntry');
  const entries = getEntries();
  sel.innerHTML = '<option value="">Select an entry…</option>';
  entries.forEach(e => {
    const d = new Date(e.date).toLocaleDateString('en-US', { month:'short', day:'numeric' });
    const preview = e.text.slice(0, 40);
    const opt = document.createElement('option');
    opt.value = e.id;
    opt.textContent = `${d} — ${preview}…`;
    sel.appendChild(opt);
  });
}

function downloadCanvasCard() {
  const card = document.getElementById('exportCard');
  // Simple screenshot via canvas
  const w = card.offsetWidth;
  const h = card.offsetHeight;
  const canvas = document.createElement('canvas');
  canvas.width  = w * 2;
  canvas.height = h * 2;
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);
  // Gradient bg
  const grad = ctx.createRadialGradient(w*0.3, h*0.2, 10, w*0.3, h*0.2, h*0.8);
  grad.addColorStop(0, 'rgba(102,0,0,0.4)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  // Text
  const quote = document.getElementById('exportQuote').textContent;
  const mood  = document.getElementById('exportMood').textContent;
  const date  = document.getElementById('exportDate').textContent;
  ctx.fillStyle = '#b30000';
  ctx.font = '11px serif';
  ctx.textAlign = 'center';
  ctx.fillText('NOCTURNE', w/2, 60);
  ctx.fillStyle = '#8a7f74';
  ctx.font = 'italic 16px serif';
  const words = quote.split(' ');
  let line = '', lines = [], maxW = w - 80;
  words.forEach(word => {
    const test = line + word + ' ';
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = word + ' '; }
    else line = test;
  });
  lines.push(line);
  lines.forEach((l, i) => ctx.fillText(l.trim(), w/2, h/2 - (lines.length * 12) + i * 26));
  ctx.fillStyle = '#4a4540';
  ctx.font = '11px sans-serif';
  ctx.fillText(mood, w/4, h - 50);
  ctx.fillText(date, (w*3)/4, h - 50);
  const url  = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href     = url;
  link.download = 'nocturne-card.png';
  link.click();
}

// ── DICHOTOMY ─────────────────────────────────────────────────
function setupDichotomy() {
  document.getElementById('analyzeBtn').addEventListener('click', () => {
    const val = document.getElementById('worryInput').value.trim();
    if (!val) return shake(document.getElementById('worryInput'));
    document.getElementById('dichotomyGrid').classList.remove('hidden');
    document.getElementById('withinControl').focus();
  });
}

// ── SETTINGS ─────────────────────────────────────────────────
function setupSettings() {
  document.getElementById('exportData').addEventListener('click', () => {
    const data = JSON.stringify(getEntries(), null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `nocturne-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('importFile').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (!Array.isArray(imported)) throw new Error();
        const existing = getEntries();
        const merged   = [...imported, ...existing].filter(
          (e, i, arr) => arr.findIndex(x => x.id === e.id) === i
        );
        saveEntries(merged);
        alert(`Imported ${imported.length} entries successfully.`);
      } catch { alert('Invalid backup file.'); }
    };
    reader.readAsText(file);
  });

  document.getElementById('clearData').addEventListener('click', () => {
    if (confirm('This will permanently erase all your entries. Are you sure?')) {
      localStorage.removeItem('nocturne_entries');
      alert('All entries erased.');
    }
  });
}

// ── MOOD STATS ───────────────────────────────────────────────
function setupMoodStats() {
  // Filter controls
  const moodSel = document.getElementById('statsMoodFilter');
  const dateSel = document.getElementById('statsDateFilter');
  if (moodSel) moodSel.addEventListener('change', renderStats);
  if (dateSel) dateSel.addEventListener('change', renderStats);

  // Also populate archive filters
  const archMood = document.getElementById('archiveMoodFilter');
  const archDate = document.getElementById('archiveDateFilter');
  if (archMood) archMood.addEventListener('change', () => renderArchives());
  if (archDate) archDate.addEventListener('change', () => renderArchives());




  // Date ရွေးချယ်လိုက်တိုင်း CSS ပုံစံပြောင်းစေရန်
  archDate.addEventListener('change', function () {
    if (this.value) {
      this.style.color = "var(--text-primary)"; // ရက်စွဲရွေးပြီးရင် အရောင်ပြောင်း
    } else {
      this.style.color = "var(--text-secondary)";
    }
  });




}

function renderStats() {
  const entries = getEntries();
  if (!entries.length) {
    const el = document.getElementById('statsEmpty');
    if (el) el.classList.remove('hidden');
    return;
  }
  const el = document.getElementById('statsEmpty');
  if (el) el.classList.add('hidden');

  const moodFilter = document.getElementById('statsMoodFilter')?.value || '';
  const dateFilter = document.getElementById('statsDateFilter')?.value || '';

  let filtered = [...entries];
  if (moodFilter) filtered = filtered.filter(e => e.mood === moodFilter);
  if (dateFilter) {
    const now = new Date();
    const days = parseInt(dateFilter);
    const cutoff = new Date(now - days * 86400000);
    filtered = filtered.filter(e => new Date(e.date) >= cutoff);
  }

  renderMoodDonut(filtered);
  renderWeeklyTrend(filtered);
  renderMoodBreakdown(filtered);
  renderTotalStats(filtered);
}

function renderTotalStats(entries) {
  const el = document.getElementById('statsTotals');
  if (!el) return;
  const total = entries.length;
  const moodCounts = {};
  entries.forEach(e => { moodCounts[e.mood] = (moodCounts[e.mood] || 0) + 1; });
  const topMoodId = Object.entries(moodCounts).sort((a,b) => b[1]-a[1])[0];
  const topMood   = topMoodId ? MOODS.find(m => m.id === topMoodId[0]) : null;
  const positiveCount = entries.filter(e => { const m = MOODS.find(x=>x.id===e.mood); return m && m.positive; }).length;
  const positiveRatio = total ? Math.round(positiveCount / total * 100) : 0;

  el.innerHTML = `
    <div class="stat-card"><div class="stat-num">${total}</div><div class="stat-label">Total Entries</div></div>
    <div class="stat-card"><div class="stat-num">${positiveRatio}%</div><div class="stat-label">Positive Days</div></div>
    <div class="stat-card"><div class="stat-num">${topMood ? topMood.emoji : '—'}</div><div class="stat-label">Most Felt: ${topMood ? topMood.label : '—'}</div></div>
  `;
}

function renderMoodDonut(entries) {
  const canvas = document.getElementById('donutCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width = 200, H = canvas.height = 200;
  ctx.clearRect(0, 0, W, H);

  const counts = {};
  entries.forEach(e => { if (e.mood) counts[e.mood] = (counts[e.mood]||0) + 1; });
  const total = Object.values(counts).reduce((a,b)=>a+b,0);
  if (!total) { ctx.fillStyle='#2a2a2a'; ctx.beginPath(); ctx.arc(100,100,70,0,Math.PI*2); ctx.fill(); return; }

  let startAngle = -Math.PI/2;
  const cx=100, cy=100, outerR=85, innerR=50;

  Object.entries(counts).forEach(([moodId, count]) => {
    const m = MOODS.find(x=>x.id===moodId);
    const slice = (count/total) * Math.PI*2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(startAngle)*outerR, cy + Math.sin(startAngle)*outerR);
    ctx.arc(cx, cy, outerR, startAngle, startAngle+slice);
    ctx.arc(cx, cy, innerR, startAngle+slice, startAngle, true);
    ctx.closePath();
    ctx.fillStyle = m ? m.color : '#444';
    ctx.fill();
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.stroke();
    startAngle += slice;
  });

  // Center
  ctx.beginPath();
  ctx.arc(cx, cy, innerR-2, 0, Math.PI*2);
  ctx.fillStyle = '#0a0a0a';
  ctx.fill();
  ctx.fillStyle = '#e8e0d5';
  ctx.font = 'bold 20px DM Sans';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(total, cx, cy-6);
  ctx.font = '10px DM Sans';
  ctx.fillStyle = '#4a4540';
  ctx.fillText('entries', cx, cy+10);
}

function renderWeeklyTrend(entries) {
  const canvas = document.getElementById('trendCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width  = canvas.parentElement.offsetWidth || 500;
  const H = canvas.height = 180;
  ctx.clearRect(0, 0, W, H);

  // Last 14 days
  const days = 14;
  const now  = new Date();
  const buckets = [];
  for (let i = days-1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dayStr = d.toDateString();
    const dayEntries = entries.filter(e => new Date(e.date).toDateString() === dayStr);
    const score = dayEntries.length === 0 ? null :
      dayEntries.reduce((acc, e) => {
        const m = MOODS.find(x => x.id === e.mood);
        return acc + (m ? (m.positive ? 1 : -1) : 0);
      }, 0) / dayEntries.length;
    buckets.push({ date: d, score, count: dayEntries.length });
  }

  const pad = { top:20, right:20, bottom:36, left:20 };
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top - pad.bottom;
  const slotW  = chartW / (days - 1);

  // Grid lines
  ctx.strokeStyle = '#1e1e1e';
  ctx.lineWidth = 1;
  [0.25, 0.5, 0.75].forEach(p => {
    const y = pad.top + chartH * p;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left+chartW, y); ctx.stroke();
  });

  // Zero line
  const midY = pad.top + chartH / 2;
  ctx.strokeStyle = '#2a2a2a';
  ctx.lineWidth = 1;
  ctx.setLineDash([4,4]);
  ctx.beginPath(); ctx.moveTo(pad.left, midY); ctx.lineTo(pad.left+chartW, midY); ctx.stroke();
  ctx.setLineDash([]);

  // Trend line
  const points = buckets.map((b, i) => ({
    x: pad.left + i * slotW,
    y: b.score === null ? null : midY - (b.score * chartH * 0.4),
  })).filter(p => p.y !== null);

  if (points.length > 1) {
    // Gradient fill
    const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top+chartH);
    grad.addColorStop(0, 'rgba(179,0,0,0.3)');
    grad.addColorStop(1, 'rgba(179,0,0,0)');
    ctx.beginPath();
    ctx.moveTo(points[0].x, midY);
    points.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(points[points.length-1].x, midY);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      const xc = (points[i-1].x + points[i].x) / 2;
      const yc = (points[i-1].y + points[i].y) / 2;
      ctx.quadraticCurveTo(points[i-1].x, points[i-1].y, xc, yc);
    }
    ctx.lineTo(points[points.length-1].x, points[points.length-1].y);
    ctx.strokeStyle = '#b30000';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Dots
    points.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.5, 0, Math.PI*2);
      ctx.fillStyle = '#b30000';
      ctx.fill();
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
  }

  // X axis labels (every other day)
  ctx.fillStyle = '#4a4540';
  ctx.font = '10px DM Sans';
  ctx.textAlign = 'center';
  buckets.forEach((b, i) => {
    if (i % 2 === 0) {
      const x = pad.left + i * slotW;
      ctx.fillText(b.date.toLocaleDateString('en-US', { month:'short', day:'numeric' }), x, H - 8);
    }
  });
}

function renderMoodBreakdown(entries) {
  const el = document.getElementById('moodBreakdown');
  if (!el) return;
  const counts = {};
  entries.forEach(e => { if (e.mood) counts[e.mood] = (counts[e.mood]||0) + 1; });
  const total = Object.values(counts).reduce((a,b)=>a+b,0) || 1;
  const sorted = Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0, 6);

  el.innerHTML = sorted.map(([moodId, count]) => {
    const m = MOODS.find(x => x.id === moodId);
    const pct = Math.round(count/total*100);
    return `
      <div class="breakdown-row">
        <div class="breakdown-label">
          <span>${m ? m.emoji : ''}</span>
          <span class="breakdown-name">${m ? m.label : moodId}</span>
          <span class="breakdown-count">${count}</span>
        </div>
        <div class="breakdown-bar-bg">
          <div class="breakdown-bar-fill" style="width:${pct}%; background:${m ? m.color : '#666'}"></div>
        </div>
        <span class="breakdown-pct">${pct}%</span>
      </div>`;
  }).join('');
}

// ── SHAKE ANIMATION (CSS) ────────────────────────────────────
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%,100% { transform:translateX(0); }
  20%      { transform:translateX(-6px); }
  40%      { transform:translateX(6px); }
  60%      { transform:translateX(-4px); }
  80%      { transform:translateX(4px); }
}`;
document.head.appendChild(shakeStyle);