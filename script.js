const lessonOrder = ["html", "css", "javascript", "tags"];

const i18n = {
  en: {
    homeSubtitle: "Learn coding step-by-step with tiny lessons, simple quizzes, and rewards.",
    start: "Start Learning",
    continue: "Continue",
    toggleLang: "Hindi",
    toggleTheme: "Theme",
    points: "Points",
    level: "Level",
    streak: "Streak",
    day: "day",
    days: "days",
    reset: "Reset Progress",
    menu: { html: "HTML", css: "CSS", javascript: "JavaScript", tags: "Tags", dashboard: "Dashboard" },
    locked: "Locked",
    progressTitle: "Course Progress",
    lesson: {
      html: {
        title: "HTML Basics",
        text: "HTML builds the structure of a webpage using elements like headings, paragraphs, and links.",
        code: "<h1>Hello</h1>\n<p>This is a paragraph.</p>",
        quiz: [
          { q: "What does HTML mainly do?", opts: ["Styles colors", "Creates webpage structure", "Runs database", "Runs server"], ans: 1 },
          { q: "Which tag is used for a paragraph?", opts: ["<h1>", "<a>", "<p>", "<img>"], ans: 2 },
          { q: "Which is a heading tag?", opts: ["<title>", "<h2>", "<span>", "<b>"], ans: 1 }
        ]
      },
      css: {
        title: "CSS Basics",
        text: "CSS styles your HTML. You can change colors, spacing, fonts, and layout.",
        code: "h1 { color: blue; }\np { margin: 10px; }",
        quiz: [
          { q: "Which language styles webpages?", opts: ["HTML", "C", "CSS", "SQL"], ans: 2 },
          { q: "Which property changes text color?", opts: ["font-size", "color", "padding", "display"], ans: 1 },
          { q: "What does margin control?", opts: ["Outer spacing", "Text weight", "Image source", "Links"], ans: 0 }
        ]
      },
      javascript: {
        title: "JavaScript Basics",
        text: "JavaScript adds behavior and interactivity, like button clicks and dynamic updates.",
        code: "document.getElementById('btn').addEventListener('click', () => {\n  alert('Clicked!');\n});",
        quiz: [
          { q: "JavaScript is mostly used to...", opts: ["Style pages", "Add interactivity", "Store files", "Run CSS"], ans: 1 },
          { q: "Which method finds an element by id?", opts: ["queryTag", "getElementById", "getClass", "findNode"], ans: 1 },
          { q: "Which event for a button press?", opts: ["hover", "click", "load", "scroll"], ans: 1 }
        ]
      },
      tags: {
        title: "Common HTML Tags",
        text: "Tags are keywords wrapped in angle brackets. Example: <h1>, <p>, <a>, <img>.",
        code: "<a href='https://example.com'>Visit</a>\n<img src='photo.jpg' alt='Photo'>",
        quiz: [
          { q: "Which tag creates a link?", opts: ["<p>", "<a>", "<div>", "<img>"], ans: 1 },
          { q: "Which tag shows an image?", opts: ["<img>", "<ul>", "<br>", "<li>"], ans: 0 },
          { q: "What does <br> do?", opts: ["Adds a line break", "Creates heading", "Makes button", "Adds image"], ans: 0 }
        ]
      }
    },
    quizBtn: "Submit Quiz",
    pass: "Great! You scored",
    fail: "You scored",
    unlockMsg: "Next lesson unlocked.",
    retryMsg: "Score 60% or more to unlock the next lesson.",
    alreadyDone: "Lesson already completed. You can review anytime.",
    dashboardTitle: "Your Dashboard",
    totalPoints: "Total Points",
    completedLessons: "Completed Lessons",
    progress: "Progress",
    doneList: "Completed lesson IDs",
    none: "None yet",
    badges: "Achievements",
    noBadges: "No badges yet",
    selectAll: "Please answer all questions.",
    themeLight: "Light",
    themeDark: "Dark",
    streakUp: "Daily streak updated"
  },
  hi: {
    homeSubtitle: "छोटे lessons, आसान quiz और rewards के साथ coding सीखें।",
    start: "सीखना शुरू करें",
    continue: "जारी रखें",
    toggleLang: "English",
    toggleTheme: "थीम",
    points: "पॉइंट्स",
    level: "लेवल",
    streak: "स्ट्रीक",
    day: "दिन",
    days: "दिन",
    reset: "प्रोग्रेस रीसेट",
    menu: { html: "HTML", css: "CSS", javascript: "JavaScript", tags: "Tags", dashboard: "डैशबोर्ड" },
    locked: "लॉक्ड",
    progressTitle: "कोर्स प्रोग्रेस",
    lesson: {
      html: {
        title: "HTML बेसिक्स",
        text: "HTML वेबपेज की संरचना बनाता है, जैसे heading, paragraph और link।",
        code: "<h1>Namaste</h1>\n<p>Yeh ek paragraph hai.</p>",
        quiz: [
          { q: "HTML का मुख्य काम क्या है?", opts: ["रंग बदलना", "संरचना बनाना", "डेटाबेस चलाना", "सर्वर चलाना"], ans: 1 },
          { q: "Paragraph के लिए कौन-सा tag?", opts: ["<h1>", "<a>", "<p>", "<img>"], ans: 2 },
          { q: "Heading tag कौन-सा है?", opts: ["<title>", "<h2>", "<span>", "<b>"], ans: 1 }
        ]
      },
      css: {
        title: "CSS बेसिक्स",
        text: "CSS, HTML को स्टाइल करता है। इससे color, spacing, font और layout बदलते हैं।",
        code: "h1 { color: blue; }\np { margin: 10px; }",
        quiz: [
          { q: "वेबपेज स्टाइल करने की भाषा?", opts: ["HTML", "C", "CSS", "SQL"], ans: 2 },
          { q: "Text color बदलने की property?", opts: ["font-size", "color", "padding", "display"], ans: 1 },
          { q: "Margin क्या control करता है?", opts: ["बाहरी दूरी", "Text weight", "Image source", "Links"], ans: 0 }
        ]
      },
      javascript: {
        title: "JavaScript बेसिक्स",
        text: "JavaScript से interactivity आती है, जैसे click events और dynamic content।",
        code: "document.getElementById('btn').addEventListener('click', () => {\n  alert('Clicked!');\n});",
        quiz: [
          { q: "JavaScript का मुख्य उपयोग?", opts: ["Styling", "Interactivity", "Files store", "CSS run"], ans: 1 },
          { q: "id से element पाने का method?", opts: ["queryTag", "getElementById", "getClass", "findNode"], ans: 1 },
          { q: "Button press event?", opts: ["hover", "click", "load", "scroll"], ans: 1 }
        ]
      },
      tags: {
        title: "Common HTML Tags",
        text: "Tags angle brackets में होते हैं, जैसे <h1>, <p>, <a>, <img>।",
        code: "<a href='https://example.com'>Visit</a>\n<img src='photo.jpg' alt='Photo'>",
        quiz: [
          { q: "Link के लिए कौन-सा tag?", opts: ["<p>", "<a>", "<div>", "<img>"], ans: 1 },
          { q: "Image दिखाने का tag?", opts: ["<img>", "<ul>", "<br>", "<li>"], ans: 0 },
          { q: "<br> क्या करता है?", opts: ["Line break", "Heading", "Button", "Image"], ans: 0 }
        ]
      }
    },
    quizBtn: "क्विज़ सबमिट करें",
    pass: "बहुत बढ़िया! आपका स्कोर",
    fail: "आपका स्कोर",
    unlockMsg: "अगला lesson unlock हो गया।",
    retryMsg: "अगला lesson unlock करने के लिए 60% या ज्यादा स्कोर करें।",
    alreadyDone: "Lesson पहले से पूरा है। आप फिर से पढ़ सकते हैं।",
    dashboardTitle: "आपका डैशबोर्ड",
    totalPoints: "कुल पॉइंट्स",
    completedLessons: "पूर्ण lessons",
    progress: "प्रोग्रेस",
    doneList: "पूरा किए गए lesson IDs",
    none: "अभी कोई नहीं",
    badges: "अचीवमेंट्स",
    noBadges: "अभी कोई badge नहीं",
    selectAll: "कृपया सभी प्रश्नों के उत्तर चुनें।",
    themeLight: "लाइट",
    themeDark: "डार्क",
    streakUp: "डेली स्ट्रीक अपडेट हुई"
  }
};

const STORAGE_KEY = "kittu_code_kingdom_data_v2";
const defaultState = {
  lang: "en",
  theme: "light",
  points: 0,
  completed: [],
  unlocked: ["html"],
  badges: [],
  streak: 0,
  lastStudyDate: ""
};

let state = loadState();
let activeSection = "html";

const homeView = document.getElementById("homeView");
const appView = document.getElementById("appView");
const startBtn = document.getElementById("startBtn");
const continueBtn = document.getElementById("continueBtn");
const homeSubtitle = document.getElementById("homeSubtitle");
const pointsChip = document.getElementById("pointsChip");
const levelChip = document.getElementById("levelChip");
const streakChip = document.getElementById("streakChip");
const langBtn = document.getElementById("langBtn");
const themeBtn = document.getElementById("themeBtn");
const menu = document.getElementById("menu");
const content = document.getElementById("content");
const progressTitle = document.getElementById("progressTitle");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return {
      ...defaultState,
      ...parsed,
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      unlocked: Array.isArray(parsed.unlocked) && parsed.unlocked.length ? parsed.unlocked : ["html"],
      badges: Array.isArray(parsed.badges) ? parsed.badges : []
    };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getText() { return i18n[state.lang] || i18n.en; }
function calcLevel(points) { return Math.floor(points / 100) + 1; }
function isUnlocked(id) { return id === "dashboard" || state.unlocked.includes(id); }

function toYmd(dateObj) {
  return dateObj.toISOString().slice(0, 10);
}

function dayDiff(aYmd, bYmd) {
  const a = new Date(aYmd + "T00:00:00");
  const b = new Date(bYmd + "T00:00:00");
  return Math.round((b - a) / 86400000);
}

function updateStreak() {
  const today = toYmd(new Date());
  if (!state.lastStudyDate) {
    state.streak = 1;
    state.lastStudyDate = today;
    return;
  }
  const diff = dayDiff(state.lastStudyDate, today);
  if (diff === 1) state.streak += 1;
  if (diff > 1) state.streak = 1;
  state.lastStudyDate = today;
}

function updateBadges() {
  const badges = new Set(state.badges);
  if (state.points >= 100) badges.add("Rising Coder");
  if (state.points >= 250) badges.add("Code Explorer");
  if (state.completed.length === lessonOrder.length) badges.add("Kingdom Finisher");
  if (state.streak >= 3) badges.add("3-Day Streak");
  if (state.streak >= 7) badges.add("7-Day Streak");
  state.badges = [...badges];
}

function applyTheme() {
  document.body.classList.toggle("dark", state.theme === "dark");
}

function renderTop() {
  const t = getText();
  pointsChip.textContent = `${t.points}: ${state.points}`;
  levelChip.textContent = `${t.level}: ${calcLevel(state.points)}`;
  streakChip.textContent = `${t.streak}: ${state.streak} ${state.streak === 1 ? t.day : t.days}`;
  langBtn.textContent = t.toggleLang;
  themeBtn.textContent = `${t.toggleTheme}: ${state.theme === "light" ? t.themeLight : t.themeDark}`;
  homeSubtitle.textContent = t.homeSubtitle;
  startBtn.textContent = t.start;
  continueBtn.textContent = t.continue;
  continueBtn.classList.toggle("hidden", state.points === 0 && state.completed.length === 0);
}

function renderProgress() {
  const t = getText();
  const done = state.completed.length;
  const total = lessonOrder.length;
  const pct = Math.round((done / total) * 100);
  progressTitle.textContent = t.progressTitle;
  progressText.textContent = `${pct}% (${done}/${total})`;
  progressFill.style.width = `${pct}%`;
}

function renderMenu() {
  const t = getText();
  const sections = ["html", "css", "javascript", "tags", "dashboard"];
  menu.innerHTML = sections.map(id => {
    const locked = !isUnlocked(id);
    return `<button class="menu-btn ${activeSection === id ? "active" : ""}" data-section="${id}" ${locked ? "disabled" : ""}>${t.menu[id]} ${locked ? `(${t.locked})` : ""}</button>`;
  }).join("");

  menu.querySelectorAll(".menu-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeSection = btn.dataset.section;
      render();
    });
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderLesson(id) {
  const t = getText();
  const data = t.lesson[id];
  const alreadyDone = state.completed.includes(id);
  const next = lessonOrder[lessonOrder.indexOf(id) + 1];

  const quizHtml = data.quiz.map((qItem, qIndex) => `
    <div class="quiz-block" data-qindex="${qIndex}">
      <p class="quiz-question">${qIndex + 1}. ${escapeHtml(qItem.q)}</p>
      <div class="options">
        ${qItem.opts.map((opt, idx) => `<label class="option"><input type="radio" name="quiz-${qIndex}" value="${idx}" /> ${escapeHtml(opt)}</label>`).join("")}
      </div>
    </div>
  `).join("");

  content.innerHTML = `
    <h2 class="lesson-title">${data.title}</h2>
    <p class="lesson-text">${data.text}</p>
    <pre><code>${escapeHtml(data.code)}</code></pre>
    <div>${quizHtml}</div>
    <button class="btn btn-primary" id="quizSubmit">${t.quizBtn}</button>
    <p id="quizResult" class="result"></p>
    ${alreadyDone ? `<p class="result success">${t.alreadyDone}</p>` : ""}
  `;

  const submitBtn = document.getElementById("quizSubmit");
  const result = document.getElementById("quizResult");

  submitBtn.addEventListener("click", () => {
    let correct = 0;
    for (let i = 0; i < data.quiz.length; i += 1) {
      const selected = content.querySelector(`input[name='quiz-${i}']:checked`);
      if (!selected) {
        result.textContent = t.selectAll;
        result.className = "result warning";
        return;
      }
      if (Number(selected.value) === data.quiz[i].ans) correct += 1;
    }

    const score = Math.round((correct / data.quiz.length) * 100);

    if (score >= 60) {
      const gained = alreadyDone ? 8 : 30;
      state.points += gained;
      if (!alreadyDone) state.completed.push(id);
      if (next && !state.unlocked.includes(next)) state.unlocked.push(next);
      updateStreak();
      updateBadges();
      saveState();
      result.textContent = `${t.pass} ${score}%. +${gained} ${t.points}. ${next ? t.unlockMsg : ""} ${t.streakUp}.`;
      result.className = "result success";
    } else {
      result.textContent = `${t.fail} ${score}%. ${t.retryMsg}`;
      result.className = "result warning";
    }

    renderTop();
    renderProgress();
    renderMenu();
  });
}

function renderDashboard() {
  const t = getText();
  const total = lessonOrder.length;
  const done = state.completed.length;
  const progress = Math.round((done / total) * 100);

  const badgeHtml = state.badges.length
    ? state.badges.map(b => `<span class="badge">${escapeHtml(b)}</span>`).join("")
    : `<span class="badge">${t.noBadges}</span>`;

  content.innerHTML = `
    <h2 class="lesson-title">${t.dashboardTitle}</h2>
    <div class="dashboard-grid">
      <div class="stat"><h4>${t.totalPoints}</h4><p>${state.points}</p></div>
      <div class="stat"><h4>${t.level}</h4><p>${calcLevel(state.points)}</p></div>
      <div class="stat"><h4>${t.completedLessons}</h4><p>${done}/${total}</p></div>
      <div class="stat"><h4>${t.progress}</h4><p>${progress}%</p></div>
    </div>
    <p class="lesson-text"><strong>${t.doneList}:</strong> ${done ? state.completed.join(", ") : t.none}</p>
    <p class="lesson-text"><strong>${t.badges}:</strong></p>
    <div class="badges">${badgeHtml}</div>
    <br>
    <button id="resetBtn" class="btn btn-light">${t.reset}</button>
  `;

  document.getElementById("resetBtn").addEventListener("click", () => {
    state = { ...defaultState, lang: state.lang, theme: state.theme };
    activeSection = "html";
    saveState();
    render();
  });
}

function renderContent() {
  if (activeSection === "dashboard") renderDashboard();
  else renderLesson(activeSection);
}

function render() {
  applyTheme();
  renderTop();
  renderProgress();
  renderMenu();
  renderContent();
}

startBtn.addEventListener("click", () => {
  homeView.classList.add("hidden");
  appView.classList.remove("hidden");
  render();
});

continueBtn.addEventListener("click", () => {
  homeView.classList.add("hidden");
  appView.classList.remove("hidden");
  activeSection = "dashboard";
  render();
});

langBtn.addEventListener("click", () => {
  state.lang = state.lang === "en" ? "hi" : "en";
  saveState();
  render();
});

themeBtn.addEventListener("click", () => {
  state.theme = state.theme === "light" ? "dark" : "light";
  saveState();
  render();
});

applyTheme();
renderTop();