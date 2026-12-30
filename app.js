const STORAGE_KEY = "assembleia_state_v1";

const defaultState = {
  xp: 0,
  streak: 0,
  hearts: 5,
  lastActiveDate: null,
  completedLessons: [],
  notes: []
};

let state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || { ...defaultState };
let currentLesson = null;
let currentStep = -1; // -1 = reading card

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

  if (tab === "trilha") renderPath();
  if (tab === "notas") renderNotes();
}

function renderPath() {
  const pathEl = document.getElementById("lesson-path");
  pathEl.innerHTML = "";
  const lessons = APP_DATA.units[0].lessons;

  lessons.forEach((lesson, index) => {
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
    <div id="options-list">${optionsHTML}</div>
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

function renderDailyVerse() {
  const idx = new Date().getDate() % APP_DATA.dailyVerses.length;
  const v = APP_DATA.dailyVerses[idx];
  document.getElementById("daily-ref").textContent = v.ref;
  document.getElementById("daily-summary").textContent = v.summary;
}

function saveDailyVerseToNotes() {
  const ref = document.getElementById("daily-ref").textContent;
  const summary = document.getElementById("daily-summary").textContent;
  state.notes.unshift({
    title: `Leitura: ${ref}`,
    body: summary,
    date: new Date().toLocaleDateString("pt-MZ")
  });
  saveState();
  switchTab("notas");
}

function addNote() {
  const titleEl = document.getElementById("note-title");
  const bodyEl = document.getElementById("note-body");
  if (!bodyEl.value.trim()) return;

  state.notes.unshift({
    title: titleEl.value.trim() || "Nota Espiritual",
    body: bodyEl.value.trim(),
    date: new Date().toLocaleDateString("pt-MZ")
  });
  titleEl.value = "";
  bodyEl.value = "";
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
      (n) => `
      <div class="note-item">
        <strong>${n.title}</strong>
        <p style="font-size: 0.8rem; color: var(--muted);">${n.date}</p>
        <p style="margin-top: 6px; font-size: 0.92rem;">${n.body}</p>
      </div>
    `
    )
    .join("");
}

function copyShareLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    document.getElementById("share-feedback").textContent = "Link copiado!";
  });
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js").catch(() => {});
}

updateStatsUI();
renderPath();
renderDailyVerse();
renderNotes();
