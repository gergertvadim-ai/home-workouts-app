(function () {
  const STORAGE_KEY = "fitness_tracker_v2_state";

  function getMondayKey(date = new Date()) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const day = d.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
    const diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function loadState() {
    const fallback = {
      gender: null,            // "male" | "female"
      nextWorkoutIdx: 0,       // 0, 1, 2 (circular queue)
      weekKey: getMondayKey(), // Monday 00:00 reset key
      weeklyCompleted: 0,
      lastPhraseIdx: -1,
      history: [],
      measurements: []
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = Object.assign({}, fallback, JSON.parse(raw));
      const currentMonday = getMondayKey();
      if (parsed.weekKey !== currentMonday) {
        parsed.weekKey = currentMonday;
        parsed.weeklyCompleted = 0;
      }
      return parsed;
    } catch (e) {
      return fallback;
    }
  }

  let state = loadState();
  let welcomeTimer = null;

  // Active workout runtime state (in-memory only so abandoned workouts do NOT advance queue)
  let activeSession = null;
  let stepTimerInterval = null;

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function applyTheme() {
    document.body.classList.toggle("theme-female", state.gender === "female");
  }

  function showScreen(id) {
    document.querySelectorAll(".screen").forEach(el => el.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");

    const showTabs = id === "screen-home" || id === "screen-settings";
    document.getElementById("bottom-tabbar").classList.toggle("hidden", !showTabs);

    document.querySelectorAll(".tabbar-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.target === id);
    });
  }

  // --- STEP 1: WELCOME SCREEN ---
  function initWelcome() {
    const phrases = window.WELCOME_PHRASES || ["Привет! Начинаем тренировку."];
    let idx = Math.floor(Math.random() * phrases.length);
    if (phrases.length > 1 && idx === state.lastPhraseIdx) {
      idx = (idx + 1) % phrases.length;
    }
    state.lastPhraseIdx = idx;
    saveState();

    document.getElementById("welcome-phrase-text").textContent = phrases[idx];
    showScreen("screen-welcome");

    clearTimeout(welcomeTimer);
    welcomeTimer = setTimeout(leaveWelcome, 2500);
  }

  window.leaveWelcome = function () {
    clearTimeout(welcomeTimer);
    if (!state.gender) {
      showScreen("screen-gender");
    } else {
      renderHome();
      showScreen("screen-home");
    }
  };

  // --- STEP 2: GENDER SELECTION ---
  window.selectGender = function (gender) {
    state.gender = gender;
    state.nextWorkoutIdx = 0;
    state.weekKey = getMondayKey();
    state.weeklyCompleted = 0;
    saveState();
    applyTheme();
    renderHome();
    showScreen("screen-home");
  };

  window.changeGenderInSettings = function (newGender) {
    if (state.gender === newGender) return;
    const confirmed = window.confirm("Программа сменится, прогресс начнётся заново. Продолжить?");
    if (!confirmed) return;

    state.gender = newGender;
    state.nextWorkoutIdx = 0;
    state.weekKey = getMondayKey();
    state.weeklyCompleted = 0;
    saveState();
    applyTheme();
    renderSettings();
    renderHome();
    showScreen("screen-home");
  };

  // --- STEP 4: HOME SCREEN & CIRCULAR QUEUE ---
  function ensureCurrentWeek() {
    const currentMonday = getMondayKey();
    if (state.weekKey !== currentMonday) {
      state.weekKey = currentMonday;
      state.weeklyCompleted = 0;
      saveState();
    }
  }

  function renderHome() {
    ensureCurrentWeek();
    const program = window.WORKOUT_PROGRAMS[state.gender];
    const workout = program.workouts[state.nextWorkoutIdx % program.workouts.length];

    // Weekly counter (п. 4.8)
    const count = state.weeklyCompleted;
    document.getElementById("week-counter-text").textContent = `На этой неделе: ${count} из 3`;

    const dotsContainer = document.getElementById("week-dots");
    let dotsHtml = "";
    for (let i = 1; i <= 3; i++) {
      const filled = count >= i;
      dotsHtml += `<div class="week-ring ${filled ? "filled" : ""}">${filled ? "✓" : i}</div>`;
    }
    dotsContainer.innerHTML = dotsHtml;

    const badge = document.getElementById("plan-done-badge");
    if (count >= 3) {
      badge.classList.remove("hidden");
      badge.textContent = count === 3 ? "✓ План недели выполнен" : `🔥 План недели выполнен (${count} из 3)`;
    } else {
      badge.classList.add("hidden");
    }

    // Next workout card (п. 4.2)
    document.getElementById("home-workout-number").textContent = `Тренировка ${workout.index} из 3`;
    document.getElementById("home-workout-title").textContent = workout.title;
    document.getElementById("home-workout-duration").textContent = `⏱ ${workout.duration}`;
    document.getElementById("home-workout-gear").textContent = `🎒 ${workout.gearSummary}`;
  }

  // --- STEP 3.6: GEAR PREP SCREEN ---
  window.openGearPrep = function (customWorkoutIdx = null, isPracticeOnly = false) {
    const program = window.WORKOUT_PROGRAMS[state.gender];
    const idx = customWorkoutIdx !== null ? customWorkoutIdx : state.nextWorkoutIdx;
    const workout = program.workouts[idx % program.workouts.length];

    activeSession = {
      workoutIdx: idx % program.workouts.length,
      workout,
      isPracticeOnly,
      stepIdx: 0,
      currentSet: 1,
      isResting: false,
      paused: false,
      remainingSec: 0,
      totalSec: 0,
      startedAt: Date.now()
    };

    document.getElementById("prep-workout-title").textContent = workout.title;
    const gearListEl = document.getElementById("prep-gear-list");
    gearListEl.innerHTML = workout.gearList.map(g => `
      <div class="gear-item">
        <span style="font-size:24px;">${g.icon}</span>
        <span>${g.name}</span>
      </div>
    `).join("");

    showScreen("screen-prep");
  };

  // --- STEP 5: APPLE FITNESS WORKOUT PLAYER ---
  window.beginWorkoutSession = function () {
    if (!activeSession) return;
    activeSession.startedAt = Date.now();
    setupCurrentStep();
    showScreen("screen-player");
  };

  function setupCurrentStep() {
    clearInterval(stepTimerInterval);
    if (!activeSession) return;

    const step = activeSession.workout.steps[activeSession.stepIdx];
    activeSession.isResting = false;
    activeSession.paused = false;

    if (step.mode === "timer") {
      activeSession.remainingSec = step.seconds;
      activeSession.totalSec = step.seconds;
      startStepCountdown();
    } else {
      activeSession.remainingSec = 0;
      activeSession.totalSec = step.sets;
    }
    renderPlayer();
  }

  function startStepCountdown() {
    clearInterval(stepTimerInterval);
    stepTimerInterval = setInterval(() => {
      if (!activeSession || activeSession.paused) return;
      activeSession.remainingSec--;
      renderPlayerRing();
      if (activeSession.remainingSec <= 0) {
        clearInterval(stepTimerInterval);
        if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
        handleStepActionComplete();
      }
    }, 1000);
  }

  function renderPlayerRing() {
    if (!activeSession) return;
    const step = activeSession.workout.steps[activeSession.stepIdx];
    const circle = document.getElementById("player-ring-circle");
    const radius = 98;
    const circumference = 2 * Math.PI * radius;
    circle.style.strokeDasharray = `${circumference}`;

    let fraction = 1;
    let bigText = "";
    let subText = "";

    if (activeSession.isResting) {
      fraction = activeSession.totalSec > 0 ? activeSession.remainingSec / activeSession.totalSec : 0;
      bigText = formatSec(activeSession.remainingSec);
      subText = `Отдых • далее подход ${activeSession.currentSet} из ${step.sets}`;
      circle.style.stroke = "#38bdf8";
    } else if (step.mode === "timer") {
      fraction = activeSession.totalSec > 0 ? activeSession.remainingSec / activeSession.totalSec : 0;
      bigText = formatSec(activeSession.remainingSec);
      subText = step.sets > 1 ? `Раунд ${activeSession.currentSet} из ${step.sets}` : step.repsText;
      circle.style.stroke = "var(--accent)";
    } else {
      fraction = step.sets > 0 ? activeSession.currentSet / step.sets : 1;
      bigText = `${activeSession.currentSet} / ${step.sets}`;
      subText = step.repsText;
      circle.style.stroke = "var(--accent)";
    }

    const offset = circumference * (1 - Math.max(0, Math.min(1, fraction)));
    circle.style.strokeDashoffset = `${offset}`;
    document.getElementById("ring-big-value").textContent = bigText;
    document.getElementById("ring-sub-label").textContent = subText;
  }

  function renderPlayer() {
    if (!activeSession) return;
    const steps = activeSession.workout.steps;
    const step = steps[activeSession.stepIdx];

    document.getElementById("player-phase").textContent =
      `${step.phase} • Упражнение ${activeSession.stepIdx + 1} из ${steps.length}`;
    document.getElementById("player-ex-name").textContent =
      activeSession.isResting ? `Отдых перед: ${step.name}` : step.name;
    document.getElementById("player-ex-gear").textContent = `Снаряжение: ${step.gear}`;

    // Primary action button inside player (for reps-based exercises or finishing rest early)
    const doneSetBtn = document.getElementById("btn-complete-set");
    if (activeSession.isResting) {
      doneSetBtn.textContent = "Пропустить отдых →";
      doneSetBtn.classList.remove("hidden");
    } else if (step.mode === "reps") {
      doneSetBtn.textContent = activeSession.currentSet < step.sets
        ? `✓ Подход ${activeSession.currentSet} выполнен`
        : "✓ Упражнение выполнено";
      doneSetBtn.classList.remove("hidden");
    } else {
      doneSetBtn.classList.add("hidden");
    }

    // Pause button state
    const pauseBtn = document.getElementById("btn-pause");
    if (step.mode === "timer" || activeSession.isResting) {
      pauseBtn.disabled = false;
      pauseBtn.style.opacity = "1";
      pauseBtn.textContent = activeSession.paused ? "▶ Продолжить" : "⏸ Пауза";
    } else {
      pauseBtn.disabled = true;
      pauseBtn.style.opacity = "0.45";
      pauseBtn.textContent = "⏸ Пауза";
    }

    // Next exercise preview
    const nextStep = steps[activeSession.stepIdx + 1];
    document.getElementById("player-next-name").textContent = nextStep
      ? `${nextStep.name} (${nextStep.repsText})`
      : "Финиш тренировки";

    renderPlayerRing();
  }

  window.togglePausePlayer = function () {
    if (!activeSession) return;
    activeSession.paused = !activeSession.paused;
    renderPlayer();
  };

  window.handleStepActionComplete = function () {
    if (!activeSession) return;
    clearInterval(stepTimerInterval);
    const step = activeSession.workout.steps[activeSession.stepIdx];

    if (activeSession.isResting) {
      activeSession.isResting = false;
      activeSession.paused = false;
      if (step.mode === "timer") {
        activeSession.remainingSec = step.seconds;
        activeSession.totalSec = step.seconds;
        startStepCountdown();
      }
      renderPlayer();
      return;
    }

    if (activeSession.currentSet < step.sets) {
      activeSession.currentSet++;
      if (step.rest > 0) {
        activeSession.isResting = true;
        activeSession.paused = false;
        activeSession.remainingSec = step.rest;
        activeSession.totalSec = step.rest;
        startStepCountdown();
      } else if (step.mode === "timer") {
        activeSession.remainingSec = step.seconds;
        activeSession.totalSec = step.seconds;
        startStepCountdown();
      }
      renderPlayer();
    } else {
      advanceToNextExercise();
    }
  };

  window.skipCurrentExercise = function () {
    if (!activeSession) return;
    clearInterval(stepTimerInterval);
    advanceToNextExercise();
  };

  function advanceToNextExercise() {
    if (!activeSession) return;
    if (activeSession.stepIdx + 1 < activeSession.workout.steps.length) {
      activeSession.stepIdx++;
      activeSession.currentSet = 1;
      setupCurrentStep();
    } else {
      completeWorkoutSession();
    }
  }

  window.abortWorkout = function () {
    const ok = window.confirm("Прервать тренировку? Прогресс текущей сессии не засчитается, тренировка останется следующей в очереди.");
    if (!ok) return;
    clearInterval(stepTimerInterval);
    activeSession = null;
    renderHome();
    showScreen("screen-home");
  };

  function completeWorkoutSession() {
    clearInterval(stepTimerInterval);
    if (!activeSession) return;

    ensureCurrentWeek();
    const program = window.WORKOUT_PROGRAMS[state.gender];
    const elapsedMin = Math.max(1, Math.round((Date.now() - activeSession.startedAt) / 60000));
    const exercisesDone = activeSession.workout.steps.length;

    // Advance circular queue & weekly counter ONLY if not from hidden "All workouts" preview (п. 4.4 & 4.7)
    if (!activeSession.isPracticeOnly) {
      state.nextWorkoutIdx = (state.nextWorkoutIdx + 1) % program.workouts.length;
      state.weeklyCompleted += 1;
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString("ru-RU") + " " + now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
    state.history.unshift({
      date: dateStr,
      title: activeSession.workout.title
    });
    saveState();

    const nextWorkout = program.workouts[state.nextWorkoutIdx];
    document.getElementById("summary-time").textContent = `${elapsedMin} мин`;
    document.getElementById("summary-exercises").textContent = `${exercisesDone}`;
    document.getElementById("summary-week").textContent = `${state.weeklyCompleted} из 3`;
    document.getElementById("summary-next").textContent = `Следующая тренировка: ${nextWorkout.index} из 3 (${nextWorkout.title})`;

    activeSession = null;
    showScreen("screen-summary");
  }

  window.closeSummaryToHome = function () {
    renderHome();
    showScreen("screen-home");
  };

  // --- SCHEMATIC ILLUSTRATION MODAL ---
  window.openTechniqueModal = function () {
    if (!activeSession) return;
    const step = activeSession.workout.steps[activeSession.stepIdx];
    document.getElementById("modal-ex-title").textContent = step.name;
    document.getElementById("modal-ex-gear").textContent = `${step.gear} • ${step.repsText}`;
    document.getElementById("modal-ex-tech").textContent = step.tech;
    document.getElementById("modal-svg-stage").innerHTML =
      window.EXERCISE_SVG[step.svg] || window.EXERCISE_SVG.warmup_joints;
    document.getElementById("technique-modal").classList.remove("hidden");
  };

  window.closeTechniqueModal = function () {
    document.getElementById("technique-modal").classList.add("hidden");
  };

  // --- SETTINGS, HIDDEN ALL WORKOUTS & BODY MEASUREMENTS ---
  window.openTab = function (screenId) {
    if (screenId === "screen-home") renderHome();
    if (screenId === "screen-settings") renderSettings();
    showScreen(screenId);
  };

  function renderSettings() {
    document.getElementById("set-gender-male").style.borderColor =
      state.gender === "male" ? "#a3e635" : "var(--border)";
    document.getElementById("set-gender-female").style.borderColor =
      state.gender === "female" ? "#fb7185" : "var(--border)";

    // Hidden list of all workouts (п. 4.7 - does not shift queue)
    const program = window.WORKOUT_PROGRAMS[state.gender];
    const allList = document.getElementById("all-workouts-list");
    allList.innerHTML = program.workouts.map((w, idx) => `
      <div class="card-elevated" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
        <div>
          <div style="font-size:15px;font-weight:700;">${w.title}</div>
          <div style="font-size:12px;color:var(--muted);">${w.duration} • ${w.gearSummary}</div>
        </div>
        <button class="btn-secondary" onclick="openGearPrep(${idx}, true)">Открыть</button>
      </div>
    `).join("");

    renderMeasurements();
  }

  window.toggleAllWorkoutsList = function () {
    document.getElementById("all-workouts-wrapper").classList.toggle("hidden");
  };

  window.saveMeasurement = function () {
    const date = document.getElementById("mDate").value || new Date().toISOString().slice(0, 10);
    const weight = document.getElementById("mWeight").value;
    const shoulders = document.getElementById("mShoulders").value;
    const chest = document.getElementById("mChest").value;
    const waist = document.getElementById("mWaist").value;

    if (!weight && !shoulders && !chest && !waist) {
      alert("Введите хотя бы одно значение.");
      return;
    }

    state.measurements.unshift({ id: Date.now(), date, weight, shoulders, chest, waist });
    saveState();
    renderMeasurements();
    ["mWeight", "mShoulders", "mChest", "mWaist"].forEach(id => {
      document.getElementById(id).value = "";
    });
  };

  window.deleteMeasurement = function (id) {
    state.measurements = state.measurements.filter(m => m.id !== id);
    saveState();
    renderMeasurements();
  };

  function renderMeasurements() {
    const tbody = document.getElementById("measurements-tbody");
    if (!state.measurements.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="color:var(--muted);text-align:center;">Замеров пока нет</td></tr>`;
      return;
    }
    tbody.innerHTML = state.measurements.map(m => `
      <tr>
        <td>${m.date}</td>
        <td>${m.weight ? m.weight + " кг" : "—"}</td>
        <td>${m.shoulders ? m.shoulders + " см" : "—"}</td>
        <td>${m.chest ? m.chest + " см" : "—"}</td>
        <td>${m.waist ? m.waist + " см" : "—"}</td>
        <td><button class="btn-ghost" style="color:var(--danger);padding:0 6px;" onclick="deleteMeasurement(${m.id})">✕</button></td>
      </tr>
    `).join("");
  }

  function formatSec(sec) {
    const s = Math.max(0, sec);
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  // Boot
  document.getElementById("mDate").value = new Date().toISOString().slice(0, 10);
  applyTheme();
  initWelcome();
})();
