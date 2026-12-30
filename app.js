const STORAGE_KEY = "assembleia_state_v3";

const defaultState = {
  xp: 0,
  streak: 0,
  hearts: 5,
  lastActiveDate: null,
  completedLessons: [],
  notes: [],
  solved4x4: false
};

let state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || { ...defaultState };
let currentLesson = null;
let currentStep = -1;
let editingNoteIndex = null;
let deferredPrompt = null;

// Estado do jogo 4x4
let remainingTiles = [];
let selectedTiles = [];
let solvedCategories = [];

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateStatsUI();
}

function updateStatsUI() {
  document.getElementById("stat-xp").textContent = `⭐ ${state.xp}`;
  document.getElementById("stat-streak").textContent = `🔥 ${state.streak}`;
  document.getElementById("stat-hearts").textContent = `❤️ ${state.hearts}`;
  document.getElementById("profile-xp").textContent = state.xp;
  document.getElementById("profile-streak").textContent = state.streak;
  document.getElementById("profile-completed").textContent = state.completedLessons.length;
}

function registerActivity() {
  const today = new Date().toISOString().split("T")[0];
  if (state.lastActiveDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
    state.streak = state.lastActiveDate === yesterday ? state.streak + 1 : 1;
    state.lastActiveDate = today;
  }
}

function switchTab(tab) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById(`view-${tab}`).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tab);
  });
  if (tab === "trilha") renderUnits();
  if (tab === "notas") renderNotes();
}

// ---------- TRILHA & UNIDADES ----------
function renderUnits() {
  const container = document.getElementById("units-container");
  container.innerHTML = "";

  APP_DATA.units.forEach((unit) => {
    const unitBlock = document.createElement("div");
    unitBlock.innerHTML = `<div class="unit-header"><h2>${unit.title}</h2></div>`;

    const pathEl = document.createElement("div");
    pathEl.className = "path";

    unit.lessons.forEach((lesson, index) => {
      const isDone = state.completedLessons.includes(lesson.id);
      const wrapper = document.createElement("div");
      wrapper.style.display = "flex";
      wrapper.style.flexDirection = "column";
      wrapper.style.alignItems = "center";

      const btn = document.createElement("button");
      btn.className = `node-btn ${isDone ? "done" : ""}`;
      btn.textContent = isDone ? "✓" : index + 1;
      btn.onclick = () => startLesson(lesson);

      const label = document.createElement("div");
      label.className = "node-label";
      label.textContent = lesson.title;

      wrapper.appendChild(btn);
      wrapper.appendChild(label);
      pathEl.appendChild(wrapper);
    });

    unitBlock.appendChild(pathEl);
    container.appendChild(unitBlock);
  });
}

function startLesson(lesson) {
  currentLesson = lesson;
  currentStep = -1;
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById("view-lesson").classList.add("active");
  renderLessonStep();
}

function renderLessonStep() {
  const container = document.getElementById("lesson-container");
  if (currentStep === -1) {
    container.innerHTML = `
      <h3>${currentLesson.title}</h3>
      <p style="color: var(--primary); font-weight: 700; margin-top: 6px;">${currentLesson.ref}</p>
      <p style="margin-top: 10px; line-height: 1.5;">${currentLesson.reading}</p>
      <button class="btn" onclick="nextLessonStep()">Começar Quiz</button>
    `;
    return;
  }

  if (currentStep >= currentLesson.questions.length) {
    if (!state.completedLessons.includes(currentLesson.id)) {
      state.completedLessons.push(currentLesson.id);
      state.xp += currentLesson.xp;
    }
    registerActivity();
    saveState();
    container.innerHTML = `
      <h3>Lição Concluída! 🎉</h3>
      <p style="margin-top: 8px;">Você ganhou <strong>+${currentLesson.xp} XP</strong> e manteve sua ofensiva.</p>
      <button class="btn" onclick="switchTab('trilha')">Voltar à Trilha</button>
    `;
    return;
  }

  const q = currentLesson.questions[currentStep];
  const optionsHTML = q.options
    .map(
      (opt, idx) =>
        `<button class="option-btn" onclick="checkAnswer(${idx}, ${q.answer}, this)">${opt}</button>`
    )
    .join("");

  container.innerHTML = `
    <p style="font-size: 0.85rem; color: var(--muted);">Pergunta ${currentStep + 1} de ${currentLesson.questions.length}</p>
    <h3 style="margin-top: 8px;">${q.prompt}</h3>
    <div>${optionsHTML}</div>
    <p id="quiz-feedback" class="feedback"></p>
    <button id="next-btn" class="btn" style="display:none;" onclick="nextLessonStep()">Continuar</button>
  `;
}

function checkAnswer(selected, correct, btnEl) {
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach((b) => (b.disabled = true));
  const feedback = document.getElementById("quiz-feedback");
  if (selected === correct) {
    btnEl.classList.add("correct");
    feedback.style.color = "var(--primary)";
    feedback.textContent = "Muito bem! Resposta correta.";
  } else {
    btnEl.classList.add("wrong");
    buttons[correct].classList.add("correct");
    feedback.style.color = "var(--danger)";
    feedback.textContent = "Não foi desta vez. A resposta certa foi destacada.";
    if (state.hearts > 0) state.hearts -= 1;
    saveState();
  }
  document.getElementById("next-btn").style.display = "block";
}

function nextLessonStep() {
  currentStep += 1;
  renderLessonStep();
}

// ---------- JOGO 4 POR 4 ----------
function openConnectionsGame() {
  solvedCategories = [];
  selectedTiles = [];
  remainingTiles = APP_DATA.connectionsGame.groups
    .flatMap((g) => g.items)
    .sort(() => Math.random() - 0.5);

  document.getElementById("game-4x4-feedback").textContent = "";
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById("view-4x4").classList.add("active");
  render4x4();
}

function render4x4() {
  const solvedEl = document.getElementById("solved-groups");
  solvedEl.innerHTML = solvedCategories
    .map(
      (g) => `
      <div class="solved-group" style="background:${g.color}">
        <strong>${g.category}</strong><br>${g.items.join(", ")}
      </div>`
    )
    .join("");

  const gridEl = document.getElementById("grid-4x4");
  gridEl.innerHTML = "";
  remainingTiles.forEach((item) => {
    const btn = document.createElement("button");
    btn.className = `tile-4x4 ${selectedTiles.includes(item) ? "selected" : ""}`;
    btn.textContent = item;
    btn.onclick = () => toggle4x4Tile(item);
    gridEl.appendChild(btn);
  });
}

function toggle4x4Tile(item) {
  if (selectedTiles.includes(item)) {
    selectedTiles = selectedTiles.filter((t) => t !== item);
  } else if (selectedTiles.length < 4) {
    selectedTiles.push(item);
  }
  render4x4();
}

function check4x4Selection() {
  const feedback = document.getElementById("game-4x4-feedback");
  if (selectedTiles.length !== 4) {
    feedback.style.color = "var(--danger)";
    feedback.textContent = "Selecione exatamente 4 termos.";
    return;
  }

  const match = APP_DATA.connectionsGame.groups.find(
    (g) =>
      !solvedCategories.includes(g) &&
      selectedTiles.every((t) => g.items.includes(t))
  );

  if (match) {
    solvedCategories.push(match);
    remainingTiles = remainingTiles.filter((t) => !match.items.includes(t));
    selectedTiles = [];
    feedback.style.color = "var(--primary)";
    feedback.textContent = `Excelente! Encontraste "${match.category}".`;

    if (solvedCategories.length === APP_DATA.connectionsGame.groups.length && !state.solved4x4) {
      state.solved4x4 = true;
      state.xp += APP_DATA.connectionsGame.xp;
      registerActivity();
      saveState();
      feedback.textContent = `Parabéns! Completaste o 4 por 4 (+${APP_DATA.connectionsGame.xp} XP)!`;
    }
  } else {
    feedback.style.color = "var(--danger)";
    feedback.textContent = "Esses 4 termos não formam um grupo. Tenta novamente!";
    selectedTiles = [];
  }
  render4x4();
}


  // ---------- BÍBLIA API (Bolls.life - sem CORS) ----------
function initBibleSelector() {
  const select = document.getElementById("bible-book");
  select.innerHTML = APP_DATA.bibleBooks
    .map((b, i) => `<option value="${i}">${b.name}</option>`)
    .join("");
}

async function renderDailyVerse() {
  const ref = APP_DATA.dailyRefs[new Date().getDate() % APP_DATA.dailyRefs.length];
  document.getElementById("daily-ref").textContent = ref.label;
  document.getElementById("daily-summary").textContent = "A carregar versículo...";

  try {
    const res = await fetch(`https://bolls.life/get-text/ARA/${ref.bookId}/${ref.chapter}/`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const verses = await res.json();
    const target = verses.find((v) => v.verse === ref.verse) || verses[0];
    document.getElementById("daily-summary").textContent = target.text.replace(/<[^>]*>/g, "").trim();
  } catch (err) {
    console.error("Erro Versículo do Dia:", err);
    document.getElementById("daily-summary").textContent =
      "Não foi possível carregar o versículo agora. Tenta novamente em instantes.";
  }
}

async function loadBibleChapter() {
  const bookIndex = parseInt(document.getElementById("bible-book").value, 10);
  const chapter = Math.max(1, parseInt(document.getElementById("bible-chapter").value, 10) || 1);
  const book = APP_DATA.bibleBooks[bookIndex];
  const statusEl = document.getElementById("chapter-status");
  const textEl = document.getElementById("chapter-text");

  statusEl.textContent = `A carregar ${book.name} ${chapter}...`;
  textEl.textContent = "";

  try {
    const res = await fetch(`https://bolls.life/get-text/ARA/${book.id}/${chapter}/`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const verses = await res.json();
    statusEl.textContent = `${book.name} ${chapter}`;
    textEl.textContent = verses
      .map((v) => `${v.verse}. ${v.text.replace(/<[^>]*>/g, "").trim()}`)
      .join("\n");
  } catch (err) {
    console.error("Erro Capítulo:", err);
    statusEl.textContent = `Erro ao carregar (${err.message}).`;
  }
}

// ---------- NOTAS (COM EDITAR & APAGAR) ----------
function saveDailyVerseToNotes() {
  const ref = document.getElementById("daily-ref").textContent;
  const summary = document.getElementById("daily-summary").textContent;
  state.notes.unshift({
    title: `Versículo: ${ref}`,
    body: summary,
    date: new Date().toLocaleDateString("pt-MZ")
  });
  saveState();
  switchTab("notas");
}

function addOrUpdateNote() {
  const titleEl = document.getElementById("note-title");
  const bodyEl = document.getElementById("note-body");
  if (!bodyEl.value.trim()) return;

  const noteObj = {
    title: titleEl.value.trim() || "Nota Espiritual",
    body: bodyEl.value.trim(),
    date: new Date().toLocaleDateString("pt-MZ")
  };

  if (editingNoteIndex !== null) {
    state.notes[editingNoteIndex] = noteObj;
    editingNoteIndex = null;
    document.getElementById("save-note-btn").textContent = "Salvar Nota";
  } else {
    state.notes.unshift(noteObj);
  }

  titleEl.value = "";
  bodyEl.value = "";
  saveState();
  renderNotes();
}

function editNote(index) {
  const n = state.notes[index];
  document.getElementById("note-title").value = n.title;
  document.getElementById("note-body").value = n.body;
  editingNoteIndex = index;
  document.getElementById("save-note-btn").textContent = "Atualizar Nota";
}

function deleteNote(index) {
  state.notes.splice(index, 1);
  saveState();
  renderNotes();
}

function renderNotes() {
  const list = document.getElementById("notes-list");
  if (state.notes.length === 0) {
    list.innerHTML = `<p style="color: var(--muted); font-size: 0.9rem; margin-top: 8px;">Nenhuma nota ainda.</p>`;
    return;
  }
  list.innerHTML = state.notes
    .map(
      (n, idx) => `
      <div class="note-item">
        <strong>${n.title}</strong>
        <p style="font-size: 0.8rem; color: var(--muted);">${n.date}</p>
        <p style="margin-top: 6px; font-size: 0.92rem;">${n.body}</p>
        <div class="note-actions">
          <button class="small-btn" onclick="editNote(${idx})">Editar</button>
          <button class="small-btn danger" onclick="deleteNote(${idx})">Apagar</button>
        </div>
      </div>
    `
    )
    .join("");
}

// ---------- COMPARTILHAR & INSTALAR ----------
function copyShareLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    document.getElementById("share-feedback").textContent = "Link copiado!";
  });
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const installBtn = document.getElementById("install-pwa-btn");
  installBtn.style.display = "block";
  installBtn.onclick = async () => {
    deferredPrompt.prompt();
    deferredPrompt = null;
    installBtn.style.display = "none";
  };
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js").catch(() => {});
}

updateStatsUI();
renderUnits();
initBibleSelector();
renderDailyVerse();
renderNotes();
